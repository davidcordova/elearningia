import React, { useState, useEffect } from 'react';
import { 
  FileCheck, 
  Upload, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  Sparkles, 
  TrendingUp, 
  Award, 
  FileText,
  Paperclip,
  Check,
  Send,
  Eye
} from 'lucide-react';
import { api } from '../services/api';
import PrivacyBadge from '../components/PrivacyBadge';
import confetti from 'canvas-confetti';

export default function PracticesAndDeliveries({ currentUser }) {
  const [activeTab, setActiveTab] = useState('reto_final'); // 'practices' | 'reto_final'
  const [practicesList, setPracticesList] = useState([]);
  const [loading, setLoading] = useState(true);

  // Selected practice for modal
  const [selectedPractice, setSelectedPractice] = useState(null);
  const [practiceSubmissionText, setPracticeSubmissionText] = useState('');
  const [attachedFile, setAttachedFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  // Reto Final Form fields (From Page 4 of PDF)
  const [retoPosition, setRetoPosition] = useState(currentUser?.job_title || 'Asistente Administrativo Senior');
  const [retoTask, setRetoTask] = useState('Elaboración de Minutas Ejecutivas y Matriz de Compromisos');
  const [retoTimeBefore, setRetoTimeBefore] = useState(180); // minutos
  const [retoPromptUsed, setRetoPromptUsed] = useState(
`Actúa como: Coordinador de Operaciones y Seguimiento.
Contexto: [Notas brutas de reunión de coordinación semanal].
Tarea: Extrae 3 acuerdos principales y genera Matriz de Compromisos [Tarea | Responsable | Fecha Límite | Estado].
Restricciones: Si falta responsable o fecha, coloca estrictamente "Por Confirmar".
Formato: Resumen ejecutivo de 3 líneas + Tabla Markdown.`);
  const [retoHumanCheckpoints, setRetoHumanCheckpoints] = useState('1. Verificación de acuerdos monetarios con gerencia. 2. Confirmación de nombres reales. 3. Anonimización de datos de clientes.');
  const [retoTimeAfter, setRetoTimeAfter] = useState(40); // minutos
  const [isSubmittingReto, setIsSubmittingReto] = useState(false);
  const [retoSuccessMsg, setRetoSuccessMsg] = useState('');

  useEffect(() => {
    loadPractices();
  }, [currentUser]);

  const loadPractices = async () => {
    try {
      setLoading(true);
      const data = await api.getPractices();
      setPracticesList(data);

      // If user has a submission for Reto Final, populate
      const finalChal = data.find(p => p.is_final_challenge);
      if (finalChal && finalChal.submission_id) {
        const sub = await api.getSubmission(finalChal.submission_id);
        if (sub) {
          if (sub.participant_position) setRetoPosition(sub.participant_position);
          if (sub.selected_task) setRetoTask(sub.selected_task);
          if (sub.time_before_mins) setRetoTimeBefore(sub.time_before_mins);
          if (sub.time_after_mins) setRetoTimeAfter(sub.time_after_mins);
          if (sub.prompt_used) setRetoPromptUsed(sub.prompt_used);
          if (sub.human_checkpoints) setRetoHumanCheckpoints(sub.human_checkpoints);
        }
      }
    } catch (err) {
      console.error('Error loading practices:', err);
    } finally {
      setLoading(false);
    }
  };

  // Real-time Net Savings % Calculation
  const netSavingsPct = (retoTimeBefore > 0 && retoTimeAfter >= 0)
    ? Math.max(0, (((retoTimeBefore - retoTimeAfter) / retoTimeBefore) * 100)).toFixed(1)
    : 0;

  const hoursSavedWeekly = ((retoTimeBefore - retoTimeAfter) / 60).toFixed(2);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      setUploading(true);
      const uploaded = await api.uploadFile(file);
      setAttachedFile(uploaded);
    } catch (err) {
      alert('Error al subir archivo: ' + err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmitPractice = async (e) => {
    e.preventDefault();
    if (!selectedPractice) return;

    try {
      await api.submitPractice({
        practice_task_id: selectedPractice.id,
        submission_text: practiceSubmissionText,
        file_attachment_path: attachedFile?.file_path || '',
        file_attachment_name: attachedFile?.file_name || ''
      });

      confetti({ particleCount: 60, spread: 60 });
      alert('¡Práctica enviada correctamente al tutor!');
      setSelectedPractice(null);
      setPracticeSubmissionText('');
      setAttachedFile(null);
      loadPractices();
    } catch (err) {
      alert('Error al enviar práctica: ' + err.message);
    }
  };

  const handleSubmitRetoFinal = async (e) => {
    e.preventDefault();
    const finalChal = practicesList.find(p => p.is_final_challenge);
    if (!finalChal) return;

    try {
      setIsSubmittingReto(true);
      await api.submitPractice({
        practice_task_id: finalChal.id,
        participant_position: retoPosition,
        selected_task: retoTask,
        time_before_mins: parseInt(retoTimeBefore),
        time_after_mins: parseInt(retoTimeAfter),
        prompt_used: retoPromptUsed,
        human_checkpoints: retoHumanCheckpoints,
        submission_text: `Reto Final aplicado en el puesto: ${retoTask} con ahorro medido de ${netSavingsPct}%.`
      });

      confetti({ particleCount: 100, spread: 80, origin: { y: 0.6 } });
      setRetoSuccessMsg('¡Ficha del Reto Final guardada y enviada a revisión del tutor con éxito!');
      setTimeout(() => setRetoSuccessMsg(''), 5000);
      loadPractices();
    } catch (err) {
      alert('Error al guardar Ficha del Reto Final: ' + err.message);
    } finally {
      setIsSubmittingReto(false);
    }
  };

  const finalTask = practicesList.find(p => p.is_final_challenge);
  const standardPractices = practicesList.filter(p => !p.is_final_challenge);

  return (
    <div className="container animate-fade-in" style={{ padding: '30px 0 80px 0' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '24px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
            <FileCheck size={24} color="#dc2626" />
            <h1 style={{ fontSize: '1.7rem', color: '#0f172a' }}>Cuaderno de Prácticas y Entregables</h1>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Casos de uso administrativos (P01-P06) y Ficha de Evaluación del Reto Final en el Puesto de Trabajo.
          </p>
        </div>

        {/* Tab switchers */}
        <div style={{ display: 'flex', gap: '6px', background: '#ffffff', padding: '4px', borderRadius: '10px', border: '1px solid var(--border-subtle)' }}>
          <button
            onClick={() => setActiveTab('reto_final')}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              fontWeight: '600',
              fontSize: '0.85rem',
              background: activeTab === 'reto_final' ? '#dc2626' : 'transparent',
              color: activeTab === 'reto_final' ? '#fff' : 'var(--text-muted)',
              cursor: 'pointer'
            }}
          >
            ★ Reto Final en el Puesto (Medición ROI)
          </button>
          <button
            onClick={() => setActiveTab('practices')}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              fontWeight: '600',
              fontSize: '0.85rem',
              background: activeTab === 'practices' ? '#dc2626' : 'transparent',
              color: activeTab === 'practices' ? '#fff' : 'var(--text-muted)',
              cursor: 'pointer'
            }}
          >
            Cuaderno de Prácticas (P01 - P06)
          </button>
        </div>
      </div>

      {/* Tab 1: Ficha del Reto Final en el Puesto */}
      {activeTab === 'reto_final' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Instruction Box */}
          <div className="glass-card" style={{
            padding: '22px 28px',
            borderLeft: '5px solid #dc2626'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <Award size={20} color="#dc2626" />
              <h2 style={{ fontSize: '1.25rem', color: '#0f172a' }}>
                Ficha de Evaluación del Reto Final en el Puesto
              </h2>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.5' }}>
              Aplica las competencias del programa a un caso de uso real de tu trabajo diario. Documenta el prompt maestro estructurado, los puntos de control humano aplicados y la medición cuantitativa de minutos ahorrados por semana.
            </p>
          </div>

          {/* Success message banner */}
          {retoSuccessMsg && (
            <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', color: '#166534', padding: '12px 18px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <CheckCircle size={18} color="#16a34a" />
              <span>{retoSuccessMsg}</span>
            </div>
          )}

          {/* Form & Real-Time Calculation Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: '24px' }}>
            
            {/* Left: Input Form */}
            <form onSubmit={handleSubmitRetoFinal} className="glass-card" style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '1.05rem', marginBottom: '16px', color: '#0f172a' }}>
                Datos de la Ficha de Trabajo (Marketing Alterno Perú)
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                
                {/* Puesto */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 'bold', color: '#0f172a', marginBottom: '4px' }}>
                    Puesto del Participante:
                  </label>
                  <input
                    type="text"
                    required
                    value={retoPosition}
                    onChange={(e) => setRetoPosition(e.target.value)}
                    placeholder="Ej. Secretaria Ejecutiva de Gerencia..."
                    style={{
                      width: '100%',
                      background: '#ffffff',
                      border: '1px solid #cbd5e1',
                      borderRadius: '8px',
                      padding: '8px 12px',
                      color: '#0f172a',
                      fontSize: '0.88rem'
                    }}
                  />
                </div>

                {/* Tarea Real Seleccionada */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 'bold', color: '#0f172a', marginBottom: '4px' }}>
                    Tarea Real Seleccionada:
                  </label>
                  <input
                    type="text"
                    required
                    value={retoTask}
                    onChange={(e) => setRetoTask(e.target.value)}
                    placeholder="Ej. Redacción de Minutas Semanales..."
                    style={{
                      width: '100%',
                      background: '#ffffff',
                      border: '1px solid #cbd5e1',
                      borderRadius: '8px',
                      padding: '8px 12px',
                      color: '#0f172a',
                      fontSize: '0.88rem'
                    }}
                  />
                </div>

                {/* Tiempos Antes vs Después */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 'bold', color: '#b91c1c', marginBottom: '4px' }}>
                      Tiempo ANTES (min/sem):
                    </label>
                    <input
                      type="number"
                      required
                      min="1"
                      value={retoTimeBefore}
                      onChange={(e) => setRetoTimeBefore(Math.max(1, parseInt(e.target.value) || 0))}
                      style={{
                        width: '100%',
                        background: '#fef2f2',
                        border: '1px solid #fca5a5',
                        borderRadius: '8px',
                        padding: '8px 12px',
                        color: '#991b1b',
                        fontSize: '1rem',
                        fontWeight: 'bold'
                      }}
                    />
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>Proceso manual</span>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 'bold', color: '#16a34a', marginBottom: '4px' }}>
                      Tiempo DESPUÉS (min/sem):
                    </label>
                    <input
                      type="number"
                      required
                      min="0"
                      value={retoTimeAfter}
                      onChange={(e) => setRetoTimeAfter(Math.max(0, parseInt(e.target.value) || 0))}
                      style={{
                        width: '100%',
                        background: '#f0fdf4',
                        border: '1px solid #86efac',
                        borderRadius: '8px',
                        padding: '8px 12px',
                        color: '#166534',
                        fontSize: '1rem',
                        fontWeight: 'bold'
                      }}
                    />
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>IA + Control Humano</span>
                  </div>
                </div>

                {/* Herramienta y Prompt Maestro */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 'bold', color: '#0f172a', marginBottom: '4px' }}>
                    Prompt Maestro Aplicado (Rol, Contexto, Tarea, Restricciones y Formato):
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={retoPromptUsed}
                    onChange={(e) => setRetoPromptUsed(e.target.value)}
                    style={{
                      width: '100%',
                      background: '#f8fafc',
                      border: '1px solid #cbd5e1',
                      borderRadius: '8px',
                      padding: '10px 12px',
                      color: '#0f172a',
                      fontFamily: 'monospace',
                      fontSize: '0.82rem',
                      resize: 'vertical'
                    }}
                  />
                </div>

                {/* Puntos de Revisión Humana */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 'bold', color: '#0f172a', marginBottom: '4px' }}>
                    Puntos de Revisión Humana Aplicados (Regla 4R):
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={retoHumanCheckpoints}
                    onChange={(e) => setRetoHumanCheckpoints(e.target.value)}
                    placeholder="1. Verificación de fechas. 2. Confirmación de montos..."
                    style={{
                      width: '100%',
                      background: '#ffffff',
                      border: '1px solid #cbd5e1',
                      borderRadius: '8px',
                      padding: '8px 12px',
                      color: '#0f172a',
                      fontSize: '0.85rem',
                      resize: 'vertical'
                    }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmittingReto}
                  className="btn-primary"
                  style={{ width: '100%', justifyContent: 'center', padding: '10px' }}
                >
                  <Send size={16} />
                  {isSubmittingReto ? 'Guardando Entrega...' : 'Enviar Ficha del Reto Final al Tutor'}
                </button>

              </div>
            </form>

            {/* Right: Real-time ROI Metrics & Evaluation Status */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              
              {/* Live Metric Gauge Card */}
              <div className="glass-card" style={{ padding: '24px', textAlign: 'center', borderTop: '4px solid #dc2626' }}>
                <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', color: '#64748b', letterSpacing: '0.05em', marginBottom: '8px', fontWeight: 'bold' }}>
                  Ahorro Neto Medido en tu Puesto
                </div>

                <div style={{ margin: '10px 0' }}>
                  <div style={{ fontSize: '3.4rem', fontWeight: '900', color: '#dc2626', lineHeight: 1 }}>
                    {netSavingsPct}%
                  </div>
                  <div style={{ fontSize: '0.9rem', color: '#334155', marginTop: '6px' }}>
                    Reducción de Tiempo Semanal Demostrada
                  </div>
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '12px',
                  marginTop: '16px',
                  paddingTop: '16px',
                  borderTop: '1px solid #f1f5f9'
                }}>
                  <div style={{ background: '#f8fafc', padding: '12px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                    <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Horas Liberadas / Sem:</div>
                    <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#0f172a' }}>
                      {hoursSavedWeekly} hrs
                    </div>
                  </div>
                  <div style={{ background: '#f8fafc', padding: '12px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                    <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Proyección Anual:</div>
                    <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#16a34a' }}>
                      {(hoursSavedWeekly * 52).toFixed(0)} hrs/año
                    </div>
                  </div>
                </div>
              </div>

              {/* Status / Evaluation Feedback */}
              <div className="glass-card" style={{ padding: '22px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                  <h4 style={{ fontSize: '0.95rem', color: '#0f172a' }}>Estado de Calificación</h4>
                  <span style={{
                    padding: '3px 9px',
                    borderRadius: '20px',
                    fontSize: '0.72rem',
                    fontWeight: 'bold',
                    background: finalTask?.submission_status === 'graded' ? '#ecfdf5' : '#fffbeb',
                    color: finalTask?.submission_status === 'graded' ? '#166534' : '#92400e'
                  }}>
                    {finalTask?.submission_status === 'graded' ? 'APROBADO' : 'EN REVISIÓN'}
                  </span>
                </div>

                {finalTask?.final_grade !== undefined && finalTask?.final_grade !== null ? (
                  <div>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginBottom: '6px' }}>
                      <span style={{ fontSize: '1.6rem', fontWeight: '800', color: '#16a34a' }}>
                        {finalTask.final_grade} / 20.0
                      </span>
                      <span style={{ fontSize: '0.8rem', color: '#64748b' }}>Sobresaliente</span>
                    </div>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>
                      Evaluado por el tutor mediante la Rúbrica Oficial de 4 Criterios (Seguridad 100%, Estructura 100%, Verificación Humana 100%, Impacto 100%).
                    </p>
                  </div>
                ) : (
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-dim)' }}>
                    Tu tutor revisará tu entrega utilizando la rúbrica oficial de 4 criterios de Marketing Alterno Perú.
                  </p>
                )}
              </div>

            </div>

          </div>

        </div>
      )}

      {/* Tab 2: Cuaderno de Prácticas P01 a P06 */}
      {activeTab === 'practices' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          <div className="glass-card" style={{ padding: '18px 24px' }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '4px', color: '#0f172a' }}>
              Cuaderno de Prácticas y Casos de Uso Administrativos
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
              6 ejercicios aplicados basados en la estructura oficial del curso. Realiza cada práctica y envíala al tutor.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '18px' }}>
            {standardPractices.map((p) => {
              const isGraded = p.submission_status === 'graded';
              const isSubmitted = p.submission_status === 'submitted';

              return (
                <div key={p.id} className="glass-card" style={{ padding: '22px', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                    <span style={{
                      background: '#fee2e2',
                      color: '#b91c1c',
                      padding: '2px 8px',
                      borderRadius: '6px',
                      fontSize: '0.75rem',
                      fontWeight: 'bold'
                    }}>
                      PRÁCTICA {p.task_code}
                    </span>

                    <span style={{
                      padding: '2px 8px',
                      borderRadius: '12px',
                      fontSize: '0.7rem',
                      fontWeight: '600',
                      background: isGraded ? '#ecfdf5' : isSubmitted ? '#f0f9ff' : '#f8fafc',
                      color: isGraded ? '#166534' : isSubmitted ? '#0369a1' : '#64748b'
                    }}>
                      {isGraded ? `Aprobada (${p.final_grade}/20)` : isSubmitted ? 'Entregada' : 'Pendiente'}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.05rem', marginBottom: '6px', color: '#0f172a' }}>
                    {p.title}
                  </h3>

                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '14px', lineHeight: '1.5', flex: 1 }}>
                    {p.exercise_detail}
                  </p>

                  <div style={{
                    background: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    padding: '8px 12px',
                    fontSize: '0.78rem',
                    marginBottom: '14px'
                  }}>
                    <strong style={{ color: '#b45309' }}>Control de Validación:</strong>
                    <div style={{ color: '#334155', marginTop: '2px' }}>{p.validation_control}</div>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedPractice(p);
                      setPracticeSubmissionText('');
                    }}
                    className="btn-primary"
                    style={{ width: '100%', justifyContent: 'center', fontSize: '0.82rem', padding: '8px' }}
                  >
                    <Upload size={14} />
                    {isSubmitted ? 'Ver / Reenviar Entrega' : 'Entregar Actividad'}
                  </button>
                </div>
              );
            })}
          </div>

        </div>
      )}

      {/* Submission Modal for Single Practice */}
      {selectedPractice && (
        <div style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(15, 23, 42, 0.6)',
          backdropFilter: 'blur(6px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 100,
          padding: '20px'
        }}>
          <div style={{
            background: '#ffffff',
            border: '1px solid #e2e8f0',
            borderRadius: '16px',
            maxWidth: '650px',
            width: '100%',
            padding: '28px',
            boxShadow: '0 25px 50px rgba(0,0,0,0.15)'
          }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '4px', color: '#0f172a' }}>
              Entrega de {selectedPractice.task_code}: {selectedPractice.title}
            </h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-dim)', marginBottom: '18px' }}>
              Control requerido: {selectedPractice.validation_control}
            </p>

            <form onSubmit={handleSubmitPractice}>
              <div style={{ marginBottom: '14px' }}>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 'bold', marginBottom: '4px' }}>
                  Texto de la Entrega / Prompt y Resultado Obtenido:
                </label>
                <textarea
                  rows={6}
                  required
                  value={practiceSubmissionText}
                  onChange={(e) => setPracticeSubmissionText(e.target.value)}
                  placeholder="Pega aquí tu prompt estructurado, insumo anonimizado y resultado..."
                  style={{
                    width: '100%',
                    background: '#ffffff',
                    border: '1px solid #cbd5e1',
                    borderRadius: '8px',
                    padding: '10px 12px',
                    color: '#0f172a',
                    fontSize: '0.88rem'
                  }}
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 'bold', marginBottom: '4px' }}>
                  Adjuntar Archivo de Soporte (Excel, Word, PDF):
                </label>
                <input
                  type="file"
                  onChange={handleFileUpload}
                  style={{ color: '#334155', fontSize: '0.85rem' }}
                />
                {uploading && <span style={{ color: '#dc2626', fontSize: '0.8rem', marginLeft: '10px' }}>Subiendo archivo...</span>}
                {attachedFile && (
                  <div style={{ color: '#16a34a', fontSize: '0.8rem', marginTop: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Paperclip size={14} /> Archivo adjuntado: {attachedFile.file_name}
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => setSelectedPractice(null)}
                  className="btn-secondary"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="btn-primary"
                >
                  Enviar al Tutor
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
