import React, { useState } from 'react';
import { X, CheckCircle, Award, AlertTriangle, Shield, Terminal, Search, TrendingUp, Save } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function RubricEvaluationModal({ submission, onClose, onEvaluated }) {
  const [scores, setScores] = useState({
    security: submission?.evaluation?.score_security || 100,
    prompt: submission?.evaluation?.score_prompt_structure || 100,
    verification: submission?.evaluation?.score_human_verification || 100,
    impact: submission?.evaluation?.score_impact_measurement || 100
  });

  const [feedback, setFeedback] = useState({
    general: submission?.evaluation?.feedback_general || '',
    security: submission?.evaluation?.feedback_security || '',
    prompt: submission?.evaluation?.feedback_prompt || '',
    verification: submission?.evaluation?.feedback_verification || '',
    impact: submission?.evaluation?.feedback_impact || ''
  });

  const [decision, setDecision] = useState(submission?.evaluation?.status || 'approved');
  const [saving, setSaving] = useState(false);

  // Rubric Criteria definitions (From Page 5 of PDF)
  const criteria = [
    {
      id: 'security',
      title: '1. Criterio de Seguridad y Privacidad',
      icon: Shield,
      options: [
        { value: 25, label: 'En Desarrollo (25%)', desc: 'Pega información sin anonimizar o ignora el semáforo.' },
        { value: 50, label: 'Competente (50%)', desc: 'Anonimiza parcialmente pero olvida algunos datos internos.' },
        { value: 100, label: 'Excelente (100%)', desc: 'Aplica rigurosamente el Semáforo de Privacidad y anonimiza al 100%.' }
      ]
    },
    {
      id: 'prompt',
      title: '2. Estructura del Prompt Profesional',
      icon: Terminal,
      options: [
        { value: 25, label: 'En Desarrollo (25%)', desc: 'Prompt vago de una sola línea sin contexto.' },
        { value: 50, label: 'Competente (50%)', desc: 'Prompt con rol y tarea, pero sin restricciones ni formato.' },
        { value: 100, label: 'Excelente (100%)', desc: 'Prompt completo, reutilizable, con restricciones y plantilla clara.' }
      ]
    },
    {
      id: 'verification',
      title: '3. Verificación y Control Humano',
      icon: Search,
      options: [
        { value: 25, label: 'En Desarrollo (25%)', desc: 'Acepta el resultado de la IA sin revisar ni comprobar.' },
        { value: 50, label: 'Competente (50%)', desc: 'Revisa ortografía pero no audita cálculos ni hechos.' },
        { value: 100, label: 'Excelente (100%)', desc: 'Audita cifras en Excel, confirma fechas y verifica tono institucional.' }
      ]
    },
    {
      id: 'impact',
      title: '4. Impacto y Medición en el Puesto',
      icon: TrendingUp,
      options: [
        { value: 25, label: 'En Desarrollo (25%)', desc: 'No presenta medición antes/después o el caso es teórico.' },
        { value: 50, label: 'Competente (50%)', desc: 'Aplica el caso al puesto pero con medición estimada poco clara.' },
        { value: 100, label: 'Excelente (100%)', desc: 'Caso de uso real en el puesto con tiempo medido antes/después y ahorro demostrado.' }
      ]
    }
  ];

  // Calculate overall grade (0 - 20)
  const averagePct = (scores.security + scores.prompt + scores.verification + scores.impact) / 4;
  const calculatedGrade = ((averagePct / 100) * 20).toFixed(1);

  const handleScoreChange = (criterionId, val) => {
    setScores(prev => ({ ...prev, [criterionId]: val }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const payload = {
        submission_id: submission.id,
        score_security: scores.security,
        score_prompt_structure: scores.prompt,
        score_human_verification: scores.verification,
        score_impact_measurement: scores.impact,
        feedback_general: feedback.general || 'Evaluación registrada con éxito conforme a la rúbrica oficial.',
        feedback_security: feedback.security,
        feedback_prompt: feedback.prompt,
        feedback_verification: feedback.verification,
        feedback_impact: feedback.impact,
        status: decision
      };

      if (onEvaluated) {
        await onEvaluated(payload);
      }

      if (decision === 'approved' && parseFloat(calculatedGrade) >= 14) {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      }

      onClose();
    } catch (err) {
      alert('Error al guardar la evaluación: ' + err.message);
    } finally {
      setSaving(false);
    }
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
      zIndex: 100,
      padding: '20px',
      overflowY: 'auto'
    }}>
      <div style={{
        background: '#ffffff',
        border: '1px solid #e2e8f0',
        borderRadius: '20px',
        maxWidth: '850px',
        width: '100%',
        maxHeight: '90vh',
        overflowY: 'auto',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15)',
        padding: '30px'
      }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid #e2e8f0', paddingBottom: '16px', marginBottom: '20px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <Award style={{ color: '#dc2626' }} size={24} />
              <h2 style={{ fontSize: '1.35rem', color: '#0f172a' }}>Panel de Calificación del Tutor</h2>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
              Estudiante: <strong style={{ color: '#0f172a' }}>{submission.student_name || 'Estudiante'}</strong> • 
              Tarea: <span style={{ color: '#dc2626', fontWeight: '600' }}>{submission.task_code}: {submission.task_title}</span>
            </p>
          </div>
          <button 
            onClick={onClose}
            style={{ background: '#f1f5f9', borderRadius: '50%', padding: '8px', color: '#64748b', cursor: 'pointer' }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Submission Details Summary Box */}
        <div style={{
          background: '#f8fafc',
          border: '1px solid #e2e8f0',
          borderRadius: '12px',
          padding: '16px',
          marginBottom: '20px'
        }}>
          <h4 style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 'bold' }}>
            Contenido Entregado por el Participante:
          </h4>
          {submission.is_final_challenge ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px', fontSize: '0.88rem' }}>
              <div><strong>Puesto:</strong> {submission.participant_position || 'No especificado'}</div>
              <div><strong>Tarea:</strong> {submission.selected_task || 'No especificada'}</div>
              <div><strong>Tiempo Antes:</strong> {submission.time_before_mins} min/sem</div>
              <div><strong>Tiempo Después:</strong> {submission.time_after_mins} min/sem</div>
              <div style={{ color: '#16a34a', fontWeight: 'bold' }}>Ahorro Neto: {submission.net_savings_pct}%</div>
            </div>
          ) : (
            <p style={{ fontSize: '0.9rem', color: '#334155', whiteSpace: 'pre-wrap' }}>
              {submission.submission_text || 'Sin texto adjunto'}
            </p>
          )}

          {submission.prompt_used && (
            <div style={{ marginTop: '10px', background: '#0f172a', padding: '10px 14px', borderRadius: '8px', fontSize: '0.82rem', color: '#38bdf8' }}>
              <strong>Prompt Aplicado:</strong>
              <div style={{ marginTop: '2px', fontStyle: 'italic' }}>"{submission.prompt_used}"</div>
            </div>
          )}
        </div>

        {/* Official 4 Criteria Matrix */}
        <div style={{ marginBottom: '20px' }}>
          <h3 style={{ fontSize: '1.05rem', marginBottom: '14px', color: '#0f172a', fontWeight: 'bold' }}>
            Rúbrica de Evaluación Oficial (Marketing Alterno Perú)
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {criteria.map((c) => {
              const Icon = c.icon;
              return (
                <div 
                  key={c.id}
                  style={{
                    background: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    borderRadius: '12px',
                    padding: '14px 16px'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                    <Icon size={16} style={{ color: '#dc2626' }} />
                    <h4 style={{ fontSize: '0.92rem', color: '#0f172a' }}>{c.title}</h4>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '10px' }}>
                    {c.options.map((opt) => {
                      const isSelected = scores[c.id] === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => handleScoreChange(c.id, opt.value)}
                          style={{
                            textAlign: 'left',
                            padding: '10px 12px',
                            borderRadius: '8px',
                            background: isSelected ? '#fee2e2' : '#ffffff',
                            border: isSelected ? '2px solid #dc2626' : '1px solid #e2e8f0',
                            color: isSelected ? '#991b1b' : '#475569',
                            cursor: 'pointer',
                            transition: 'all 0.15s ease'
                          }}
                        >
                          <div style={{ fontWeight: 'bold', fontSize: '0.82rem', color: isSelected ? '#b91c1c' : '#0f172a', marginBottom: '4px' }}>
                            {opt.label}
                          </div>
                          <div style={{ fontSize: '0.75rem', lineHeight: '1.3' }}>
                            {opt.desc}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Final Grade Calculation & Decision */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
          background: '#fef2f2',
          border: '1px solid #fecaca',
          borderRadius: '14px',
          padding: '16px 20px',
          marginBottom: '20px'
        }}>
          <div>
            <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Nota Final Calculada (Escala Vigesimal):</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
              <span style={{ fontSize: '2rem', fontWeight: '800', color: parseFloat(calculatedGrade) >= 14 ? '#16a34a' : '#dc2626' }}>
                {calculatedGrade}
              </span>
              <span style={{ color: '#64748b', fontSize: '1rem' }}>/ 20.0</span>
              <span style={{
                marginLeft: '8px',
                padding: '2px 8px',
                borderRadius: '12px',
                fontSize: '0.72rem',
                fontWeight: 'bold',
                background: parseFloat(calculatedGrade) >= 14 ? '#ecfdf5' : '#fef2f2',
                color: parseFloat(calculatedGrade) >= 14 ? '#166534' : '#991b1b'
              }}>
                {parseFloat(calculatedGrade) >= 14 ? 'APROBADO' : 'OBSERVADO'}
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              type="button"
              onClick={() => setDecision('approved')}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                fontWeight: '600',
                fontSize: '0.85rem',
                background: decision === 'approved' ? '#16a34a' : '#ffffff',
                color: decision === 'approved' ? '#fff' : '#334155',
                border: decision === 'approved' ? 'none' : '1px solid #cbd5e1',
                cursor: 'pointer'
              }}
            >
              Aprobar Entrega
            </button>
            <button
              type="button"
              onClick={() => setDecision('revision_required')}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                fontWeight: '600',
                fontSize: '0.85rem',
                background: decision === 'revision_required' ? '#dc2626' : '#ffffff',
                color: decision === 'revision_required' ? '#fff' : '#334155',
                border: decision === 'revision_required' ? 'none' : '1px solid #cbd5e1',
                cursor: 'pointer'
              }}
            >
              Solicitar Corrección
            </button>
          </div>
        </div>

        {/* General Feedback */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '6px', color: '#0f172a' }}>
            Comentarios y Retroalimentación Pedagógica del Tutor:
          </label>
          <textarea
            rows={3}
            value={feedback.general}
            onChange={(e) => setFeedback(prev => ({ ...prev, general: e.target.value }))}
            placeholder="Escribe comentarios formativos para el alumno sobre su aplicación en la oficina..."
            style={{
              width: '100%',
              background: '#ffffff',
              border: '1px solid #cbd5e1',
              borderRadius: '8px',
              padding: '10px 12px',
              color: '#0f172a',
              fontSize: '0.85rem',
              resize: 'vertical'
            }}
          />
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
          <button
            type="button"
            onClick={onClose}
            className="btn-secondary"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={saving}
            className="btn-primary"
            style={{ minWidth: '180px', justifyContent: 'center' }}
          >
            <Save size={16} />
            {saving ? 'Guardando...' : 'Emitir Calificación Oficial'}
          </button>
        </div>
      </div>
    </div>
  );
}
