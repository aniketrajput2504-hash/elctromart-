"""Zero-shot electronic component & sensor detector backed by Hugging Face CLIP."""

from __future__ import annotations

import logging
from dataclasses import asdict
from typing import Any

import torch
import torch.nn.functional as F
from PIL import Image
from transformers import CLIPModel, CLIPProcessor

from catalog import COMPONENT_CATALOG, NON_ELECTRONIC_PROMPTS, ComponentSpec

logger = logging.getLogger(__name__)

MODEL_ID = "openai/clip-vit-base-patch32"

DOMAIN_ELECTRONIC_PROMPTS = (
    "a close-up photo of an electronic component, sensor module, microcontroller, or circuit board",
    "electronic hardware part such as a sensor, resistor, capacitor, IC chip, or Arduino board",
)
DOMAIN_NON_ELECTRONIC_PROMPTS = (
    "a photo of an everyday non-electronic object, person, animal, food, nature, or furniture",
    *NON_ELECTRONIC_PROMPTS,
)


def _select_device() -> torch.device:
    if torch.cuda.is_available():
        return torch.device("cuda")
    if getattr(torch.backends, "mps", None) and torch.backends.mps.is_available():
        return torch.device("mps")
    return torch.device("cpu")


class ElectronicComponentDetector:
    """Identifies electronic components/sensors from images and rejects non-electronic uploads."""

    def __init__(self, model_id: str = MODEL_ID) -> None:
        self.model_id = model_id
        self.device = _select_device()
        logger.info("Loading Hugging Face model %s on %s...", model_id, self.device)
        try:
            self.processor = CLIPProcessor.from_pretrained(model_id, local_files_only=True)
            self.model = CLIPModel.from_pretrained(
                model_id, local_files_only=True, use_safetensors=False
            ).to(self.device)
        except OSError:
            self.processor = CLIPProcessor.from_pretrained(model_id)
            self.model = CLIPModel.from_pretrained(model_id).to(self.device)
        self.model.eval()

        self.logit_scale = self.model.logit_scale.exp().item()
        self.catalog: list[ComponentSpec] = list(COMPONENT_CATALOG)
        self.catalog_embeddings = self._build_catalog_embeddings(self.catalog)
        self.electronic_gate_emb = self._encode_mean_text(DOMAIN_ELECTRONIC_PROMPTS)
        self.non_electronic_embs = self._encode_texts(DOMAIN_NON_ELECTRONIC_PROMPTS)
        logger.info("Detector ready with %d catalog components.", len(self.catalog))

    @torch.inference_mode()
    def _encode_texts(self, texts: tuple[str, ...] | list[str]) -> torch.Tensor:
        inputs = self.processor(text=list(texts), return_tensors="pt", padding=True, truncation=True)
        inputs = {k: v.to(self.device) for k, v in inputs.items()}
        features = self.model.get_text_features(**inputs)
        if not isinstance(features, torch.Tensor):
            features = features.pooler_output
        return F.normalize(features, dim=-1)

    def _encode_mean_text(self, texts: tuple[str, ...] | list[str]) -> torch.Tensor:
        embs = self._encode_texts(texts)
        return F.normalize(embs.mean(dim=0, keepdim=True), dim=-1)

    def _build_catalog_embeddings(self, specs: list[ComponentSpec]) -> torch.Tensor:
        # Average prompt ensemble per component for stronger zero-shot accuracy.
        rows = [self._encode_mean_text(spec.prompts) for spec in specs]
        return torch.cat(rows, dim=0)

    @torch.inference_mode()
    def _encode_image(self, image: Image.Image) -> torch.Tensor:
        rgb_image = image.convert("RGB")
        inputs = self.processor(images=rgb_image, return_tensors="pt")
        pixel_values = inputs["pixel_values"].to(self.device)
        features = self.model.get_image_features(pixel_values=pixel_values)
        if not isinstance(features, torch.Tensor):
            features = features.pooler_output
        return F.normalize(features, dim=-1)

    def _check_is_electronic(self, img_emb: torch.Tensor, best_comp_sim: float) -> tuple[bool, float]:
        """Compare electronic domain similarity against non-electronic distractors."""
        gate_sim = float((img_emb @ self.electronic_gate_emb.T).squeeze().item())
        max_non_elec_sim = float((img_emb @ self.non_electronic_embs.T).max().item())

        electronic_signal = max(gate_sim, best_comp_sim)
        # Softmax over [electronic_signal, max_non_elec_sim] scaled by CLIP's logit scale.
        pair_logits = torch.tensor([electronic_signal, max_non_elec_sim]) * min(self.logit_scale, 40.0)
        electronic_prob = float(F.softmax(pair_logits, dim=0)[0].item())

        is_electronic = electronic_prob >= 0.50 and electronic_signal >= 0.21
        return is_electronic, round(electronic_prob, 4)

    def _build_custom_specs(self, custom_labels: list[str]) -> tuple[list[ComponentSpec], torch.Tensor | None]:
        cleaned = [label.strip() for label in custom_labels if label.strip()]
        if not cleaned:
            return [], None
        specs = [
            ComponentSpec(
                id=f"custom_{i}",
                name=label,
                category="Custom Component",
                prompts=(
                    f"a photo of an electronic component or sensor called {label}",
                    f"{label} electronic module or part",
                ),
                description="User-provided custom electronic component label.",
                pins_or_specs="Custom entry",
            )
            for i, label in enumerate(cleaned)
        ]
        return specs, self._build_catalog_embeddings(specs)

    def predict(
        self,
        image: Image.Image,
        top_k: int = 5,
        custom_labels: list[str] | None = None,
    ) -> dict[str, Any]:
        """Classify an uploaded image against electronic components & sensors."""
        img_emb = self._encode_image(image)

        specs = list(self.catalog)
        text_embs = self.catalog_embeddings

        if custom_labels:
            custom_specs, custom_embs = self._build_custom_specs(custom_labels)
            if custom_specs and custom_embs is not None:
                specs.extend(custom_specs)
                text_embs = torch.cat([text_embs, custom_embs], dim=0)

        # Raw cosine similarities + calibrated probabilities across catalog + non-electronic distractors.
        comp_sims = (img_emb @ text_embs.T).squeeze(0)
        non_elec_sims = (img_emb @ self.non_electronic_embs.T).squeeze(0)

        best_comp_sim = float(comp_sims.max().item())
        is_electronic, electronic_confidence = self._check_is_electronic(img_emb, best_comp_sim)

        all_logits = torch.cat([comp_sims, non_elec_sims], dim=0) * self.logit_scale
        all_probs = F.softmax(all_logits, dim=0)
        comp_probs = all_probs[: len(specs)]

        k = min(top_k, len(specs))
        top_probs, top_indices = torch.topk(comp_probs, k=k)

        predictions = []
        for prob, idx in zip(top_probs.tolist(), top_indices.tolist()):
            spec = specs[idx]
            predictions.append(
                {
                    "id": spec.id,
                    "name": spec.name,
                    "category": spec.category,
                    "confidence": round(float(prob), 4),
                    "similarity": round(float(comp_sims[idx].item()), 4),
                    "description": spec.description,
                    "pins_or_specs": spec.pins_or_specs,
                }
            )

        return {
            "model_id": self.model_id,
            "device": str(self.device),
            "is_electronic": is_electronic,
            "electronic_confidence": electronic_confidence,
            "message": (
                f"Detected: {predictions[0]['name']}"
                if is_electronic and predictions
                else "No electronic component or sensor detected. Please upload a clear photo of an electronic part."
            ),
            "predictions": predictions if is_electronic else [],
            "raw_top_match": predictions[0] if not is_electronic and predictions else None,
        }

    def get_catalog_summary(self) -> list[dict[str, Any]]:
        return [
            {
                k: v
                for k, v in asdict(spec).items()
                if k != "prompts"
            }
            for spec in self.catalog
        ]
