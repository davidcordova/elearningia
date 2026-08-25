import React from 'react';
import { ShieldCheck, ShieldAlert, ShieldX } from 'lucide-react';

export default function PrivacyBadge({ level = 'green', showText = true, size = 'md' }) {
  const configs = {
    green: {
      label: 'Nivel Verde',
      sublabel: 'Información Pública / Uso Libre',
      className: 'badge-green',
      icon: ShieldCheck,
      desc: 'Comunicados generales, plantillas públicas, formatos estándar de redacción. Uso libre en asistentes de IA.'
    },
    yellow: {
      label: 'Nivel Amarillo',
      sublabel: 'Información Interna (Requiere Anonimización)',
      className: 'badge-yellow',
      icon: ShieldAlert,
      desc: 'Minutas de trabajo, borradores, datos operativos. Permitido previa eliminación de nombres reales, montos y códigos.'
    },
    red: {
      label: 'Nivel Rojo',
      sublabel: 'Confidencial / Prohibido en IA Externa',
      className: 'badge-red',
      icon: ShieldX,
      desc: 'Planillas de sueldos, contraseñas, credenciales, datos bancarios, contratos sin firmar, DNIs. ESTRICTAMENTE PROHIBIDO.'
    }
  };

  const current = configs[level] || configs.green;
  const Icon = current.icon;

  return (
    <span 
      className={`${current.className} inline-flex items-center gap-1.5 cursor-help`}
      title={`${current.label}: ${current.desc}`}
      style={{
        fontSize: size === 'sm' ? '0.7rem' : size === 'lg' ? '0.85rem' : '0.75rem',
        padding: size === 'sm' ? '2px 8px' : size === 'lg' ? '6px 14px' : '4px 10px'
      }}
    >
      <Icon size={size === 'sm' ? 12 : size === 'lg' ? 16 : 14} />
      {showText && <span>{current.label}</span>}
    </span>
  );
}
