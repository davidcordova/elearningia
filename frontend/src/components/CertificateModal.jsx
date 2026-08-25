import React from 'react';
import { X, Award, Printer, QrCode } from 'lucide-react';

export default function CertificateModal({ certificate, onClose }) {
  if (!certificate) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      backgroundColor: 'rgba(15, 23, 42, 0.6)',
      backdropFilter: 'blur(6px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 110,
      padding: '20px',
      overflowY: 'auto'
    }}>
      <div style={{
        maxWidth: '900px',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px'
      }}>
        {/* Controls bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#dc2626' }}>
            <Award size={22} />
            <span style={{ fontWeight: 'bold', fontSize: '1rem', color: '#0f172a' }}>Certificado Digital Verificado</span>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              onClick={handlePrint}
              className="btn-primary"
              style={{ padding: '8px 16px', fontSize: '0.85rem' }}
            >
              <Printer size={16} /> Imprimir / Guardar PDF
            </button>
            <button
              onClick={onClose}
              style={{ background: '#ffffff', color: '#0f172a', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '8px 12px', cursor: 'pointer' }}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* The Printable Certificate Canvas */}
        <div 
          id="certificate-print-area"
          style={{
            background: '#ffffff',
            border: '10px double #dc2626',
            borderRadius: '16px',
            padding: '40px 50px',
            position: 'relative',
            boxShadow: '0 25px 60px rgba(0, 0, 0, 0.15), inset 0 0 30px rgba(220, 38, 38, 0.03)',
            textAlign: 'center',
            color: '#0f172a',
            overflow: 'hidden'
          }}
        >
          {/* Subtle Watermark */}
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%) rotate(-15deg)',
            fontSize: '12rem',
            fontWeight: '900',
            color: 'rgba(220, 38, 38, 0.02)',
            userSelect: 'none',
            pointerEvents: 'none'
          }}>
            MAP 2026
          </div>

          {/* Top Brand */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '2px solid #fee2e2', paddingBottom: '14px' }}>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: '1.2rem', fontWeight: '800', letterSpacing: '0.05em', color: '#b91c1c' }}>
                MARKETING ALTERNO PERÚ
              </div>
              <div style={{ fontSize: '0.78rem', color: '#64748b', letterSpacing: '0.08em', fontWeight: '600' }}>
                PROGRAMA DE ADOPCIÓN DE INTELIGENCIA ARTIFICIAL
              </div>
            </div>
            <div style={{
              background: '#fee2e2',
              border: '1px solid #fca5a5',
              borderRadius: '8px',
              padding: '4px 12px',
              fontSize: '0.75rem',
              color: '#991b1b',
              fontWeight: 'bold'
            }}>
              CÓDIGO: {certificate.certificate_code}
            </div>
          </div>

          {/* Title */}
          <div style={{ marginBottom: '18px' }}>
            <p style={{ textTransform: 'uppercase', letterSpacing: '0.2em', fontSize: '0.85rem', color: '#64748b', marginBottom: '4px', fontWeight: '600' }}>
              Otorga el presente
            </p>
            <h1 style={{
              fontSize: '2.2rem',
              color: '#0f172a',
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              marginBottom: '8px'
            }}>
              Certificado de Aprobación
            </h1>
            <div style={{ width: '80px', height: '3px', background: '#dc2626', margin: '0 auto' }}></div>
          </div>

          {/* Student Name */}
          <div style={{ margin: '22px 0' }}>
            <p style={{ fontSize: '0.95rem', color: '#64748b', fontStyle: 'italic' }}>A favor de:</p>
            <h2 style={{
              fontSize: '2.4rem',
              fontWeight: '800',
              color: '#dc2626',
              margin: '6px 0',
              fontFamily: 'Outfit, sans-serif'
            }}>
              {certificate.student_name}
            </h2>
            <p style={{ fontSize: '0.95rem', color: '#334155' }}>
              Por haber completado y demostrado satisfactoriamente las competencias prácticas del programa:
            </p>
          </div>

          {/* Course Details Box */}
          <div style={{
            background: '#f8fafc',
            border: '1px solid #e2e8f0',
            borderRadius: '12px',
            padding: '16px 24px',
            margin: '0 auto 22px auto',
            maxWidth: '650px'
          }}>
            <h3 style={{ fontSize: '1.25rem', color: '#0f172a', marginBottom: '4px', fontWeight: 'bold' }}>
              {certificate.course_title || 'IA PARA LA GESTIÓN ADMINISTRATIVA'}
            </h3>
            <p style={{ fontSize: '0.82rem', color: '#64748b' }}>
              Programa Práctico de Adopción y Eficiencia Operativa • Duración: 20 Horas Académicas (70% Práctico / 30% Teórico)
            </p>
            
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '30px',
              marginTop: '10px',
              paddingTop: '10px',
              borderTop: '1px dashed #cbd5e1',
              fontSize: '0.85rem'
            }}>
              <div>
                <span style={{ color: '#64748b' }}>Calificación Final: </span>
                <strong style={{ color: '#16a34a', fontSize: '1rem' }}>{certificate.final_average_grade} / 20 (Sobresaliente)</strong>
              </div>
              {certificate.total_saved_hours_weekly > 0 && (
                <div>
                  <span style={{ color: '#64748b' }}>Impacto Medido: </span>
                  <strong style={{ color: '#dc2626', fontSize: '1rem' }}>{certificate.total_saved_hours_weekly} hrs/semana ahorradas</strong>
                </div>
              )}
            </div>
          </div>

          {/* Signatures & QR */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 120px 1fr',
            alignItems: 'center',
            marginTop: '25px',
            paddingTop: '18px',
            borderTop: '1px solid #e2e8f0'
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'Brush Script MT, cursive', fontSize: '1.6rem', color: '#475569', marginBottom: '4px' }}>
                Carlos E. Vega
              </div>
              <div style={{ width: '160px', height: '1px', background: '#94a3b8', margin: '0 auto 6px auto' }}></div>
              <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: '#0f172a' }}>Lic. Carlos Eduardo Vega</div>
              <div style={{ fontSize: '0.7rem', color: '#64748b' }}>Instructor Especialista en IA Corporativa</div>
            </div>

            <div style={{ textAlign: 'center' }}>
              <div style={{
                background: '#ffffff',
                border: '1px solid #e2e8f0',
                padding: '6px',
                borderRadius: '8px',
                display: 'inline-block',
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
              }}>
                <QrCode size={64} style={{ color: '#0f172a' }} />
              </div>
              <div style={{ fontSize: '0.65rem', color: '#64748b', marginTop: '4px' }}>
                Verificación Oficial
              </div>
            </div>

            <div style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'Brush Script MT, cursive', fontSize: '1.6rem', color: '#475569', marginBottom: '4px' }}>
                Dirección Académica
              </div>
              <div style={{ width: '160px', height: '1px', background: '#94a3b8', margin: '0 auto 6px auto' }}></div>
              <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: '#0f172a' }}>Marketing Alterno Perú</div>
              <div style={{ fontSize: '0.7rem', color: '#64748b' }}>Emisión: {certificate.issue_date}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
