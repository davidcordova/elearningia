import React from 'react';
import { Sparkles, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid #e2e8f0',
      background: '#ffffff',
      padding: '40px 0 24px 0',
      marginTop: '60px'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '30px',
          marginBottom: '30px'
        }}>
          {/* Col 1: Brand info */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <div style={{ background: '#dc2626', padding: '6px', borderRadius: '8px' }}>
                <Sparkles size={16} color="#fff" />
              </div>
              <span style={{ fontWeight: '800', fontSize: '1.05rem', color: '#0f172a' }}>
                Marketing Alterno Perú
              </span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
              Programa de Adopción y Eficiencia Operativa de IA para Secretarios, Asistentes y Personal Administrativo. Edición 2026.
            </p>
          </div>

          {/* Col 2: Metodología */}
          <div>
            <h4 style={{ fontSize: '0.9rem', color: '#0f172a', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Metodología Operativa
            </h4>
            <ul style={{ listStyle: 'none', fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li>• Regla de las 4R (Reconocer, Redactar, Revisar, Repetir)</li>
              <li>• Semáforo de Privacidad (Verde, Amarillo, Rojo)</li>
              <li>• Fórmula del Prompt Administrativo (6 Elementos)</li>
              <li>• Rúbrica Oficial de 4 Criterios Evaluativos</li>
            </ul>
          </div>

          {/* Col 3: Estándares */}
          <div>
            <h4 style={{ fontSize: '0.9rem', color: '#0f172a', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Estándares Corporativos
            </h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
              Certificación respaldada con código QR único, control estricto de confidencialidad y medición cuantitativa de horas ahorradas en el puesto.
            </p>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid #f1f5f9',
          paddingTop: '20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          fontSize: '0.78rem',
          color: 'var(--text-dim)'
        }}>
          <div>
            © 2026 Marketing Alterno Perú. Todos los derechos reservados.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span>Plataforma E-Learning construida con PHP, React & MariaDB</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
