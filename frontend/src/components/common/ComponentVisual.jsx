import {
  Cpu,
  Radio,
  Zap,
  CircuitBoard,
  Monitor,
  Cog,
  Wrench,
  Layers,
} from 'lucide-react';

const CATEGORY_STYLE = {
  Microcontrollers: { bg: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)', color: '#93c5fd', Icon: Cpu },
  Sensors: { bg: 'linear-gradient(135deg, #0f172a 0%, #0e7490 100%)', color: '#67e8f9', Icon: Radio },
  Power: { bg: 'linear-gradient(135deg, #1e1b4b 0%, #b45309 100%)', color: '#fcd34d', Icon: Zap },
  Passive: { bg: 'linear-gradient(135deg, #1e293b 0%, #047857 100%)', color: '#6ee7b7', Icon: CircuitBoard },
  Semiconductors: { bg: 'linear-gradient(135deg, #18181b 0%, #4338ca 100%)', color: '#a5b4fc', Icon: Cpu },
  Displays: { bg: 'linear-gradient(135deg, #0f172a 0%, #0369a1 100%)', color: '#7dd3fc', Icon: Monitor },
  Modules: { bg: 'linear-gradient(135deg, #1e293b 0%, #6d28d9 100%)', color: '#c4b5fd', Icon: Cog },
  Tools: { bg: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)', color: '#cbd5e1', Icon: Wrench },
};

export default function ComponentVisual({ category = '', name = '', image = '', className = '' }) {
  if (image) {
    return (
      <div className={`thumb ${className}`}>
        <img src={image} alt={name} />
      </div>
    );
  }

  const style = CATEGORY_STYLE[category] || {
    bg: 'linear-gradient(135deg, #0f172a 0%, #334155 100%)',
    color: '#cbd5e1',
    Icon: Layers,
  };
  const { Icon } = style;

  return (
    <div className={`thumb ${className}`} style={{ background: style.bg }}>
      <div style={{ display: 'grid', placeItems: 'center', gap: '0.35rem', color: style.color, padding: '1rem', textAlign: 'center' }}>
        <Icon size={40} strokeWidth={1.75} />
        <span style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', opacity: 0.9 }}>
          {category || 'Component'}
        </span>
      </div>
    </div>
  );
}
