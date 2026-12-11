"""Local FastAPI web server for ElectroMart Electronic Component & Sensor Identifier."""

from __future__ import annotations

import io
import logging
from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI, File, Form, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from PIL import Image, UnidentifiedImageError

from detector import ElectronicComponentDetector

logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(message)s")

BASE_DIR = Path(__file__).resolve().parent
STATIC_DIR = BASE_DIR / "static"

detector: ElectronicComponentDetector | None = None


@asynccontextmanager
async def lifespan(_: FastAPI):
    global detector
    detector = ElectronicComponentDetector()
    yield


app = FastAPI(
    title="ElectroMart AI Component Identifier",
    description="Identify electronic components and sensors locally using Hugging Face CLIP weights.",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:4173",
        "http://127.0.0.1:4173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.mount("/static", StaticFiles(directory=str(STATIC_DIR)), name="static")


@app.get("/")
async def index() -> FileResponse:
    return FileResponse(STATIC_DIR / "index.html")


@app.get("/api/health")
async def health() -> dict[str, object]:
    if detector is None:
        return {"status": "loading"}
    return {
        "status": "ready",
        "model_id": detector.model_id,
        "device": str(detector.device),
        "catalog_count": len(detector.catalog),
    }


@app.get("/api/catalog")
async def get_catalog() -> JSONResponse:
    if detector is None:
        raise HTTPException(status_code=503, detail="Model is still loading.")
    return JSONResponse({"components": detector.get_catalog_summary()})


@app.post("/api/identify")
async def identify_component(
    file: UploadFile = File(...),
    custom_labels: str = Form(default=""),
    top_k: int = Form(default=5),
) -> JSONResponse:
    if detector is None:
        raise HTTPException(status_code=503, detail="Model is still loading.")

    content = await file.read()
    if not content:
        raise HTTPException(status_code=400, detail="Uploaded file is empty.")

    try:
        image = Image.open(io.BytesIO(content))
        image.load()
    except (UnidentifiedImageError, OSError) as exc:
        raise HTTPException(status_code=400, detail="Invalid image file. Upload PNG, JPG, or WEBP.") from exc

    parsed_custom = [item.strip() for item in custom_labels.split(",") if item.strip()]
    result = detector.predict(image=image, top_k=max(1, min(top_k, 10)), custom_labels=parsed_custom)
    return JSONResponse(result)
