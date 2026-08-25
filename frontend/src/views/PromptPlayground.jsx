import React, { useState, useEffect } from 'react';
import { 
  Terminal, 
  Sparkles, 
  ShieldCheck, 
  ShieldAlert, 
  ShieldX, 
  Copy, 
  Check, 
  Play, 
  RotateCcw, 
  Layers, 
  HelpCircle,
  FileSpreadsheet,
  Mail,
  ClipboardList,
  FileText,
  BarChart3,
  CheckSquare
} from 'lucide-react';
import { api } from '../services/api';
import PrivacyBadge from '../components/PrivacyBadge';

export default function PromptPlayground({ initialPrompt = '' }) {
  const [promptsList, setPromptsList] = useState([]);
  const [selectedPromptCode, setSelectedPromptCode] = useState('');

  // 6 Formula fields
  const [role, setRole] = useState('Asistente Administrativo Senior');
  const [context, setContext] = useState('');
  const [task, setTask] = useState('');
  const [format, setFormat] = useState('Asunto + Saludo + 2 Párrafos + Petición de acción + Despedida');
  const [tone, setTone] = useState('Diplomático pero Firme');
  const [restrictions, setRestrictions] = useState('Máximo 150 palabras. No inventes fechas exactas; usa variables como [FECHA_PAGO].');

  const [inputNotes, setInputNotes] = useState('');
  const [aiOutput, setAiOutput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  // Human checkpoints
  const [checkpoints, setCheckpoints] = useState({
    dates: false,
    tone: false,
    hallucination: false,
    anonymized: false
  });

  useEffect(() => {
    loadMasterPrompts();
  }, []);

  const loadMasterPrompts = async () => {
    try {
      const data = await api.getPrompts();
      setPromptsList(data);
      if (data && data.length > 0) {
        applyPrompt(data[0]);
      }
    } catch (err) {
      console.error('Error loading master prompts:', err);
    }
  };

  const applyPrompt = (p) => {
    setSelectedPromptCode(p.code);
    setRole(p.target_role);
    setContext(p.context_desc);
    setTask(p.task_desc);
    setFormat(p.format_structure);
    setRestrictions(p.restrictions);
    setInputNotes(p.example_input || '');
    setAiOutput(p.example_output || '');
    setCheckpoints({ dates: true, tone: true, hallucination: true, anonymized: true });
  };

  // Real-time Privacy Scanner
  const fullTextToScan = `${context} ${task} ${restrictions} ${inputNotes}`;
  
  const detectPrivacyLevel = (text) => {
    const hasDni = /\b\d{8}\b/.test(text);
    const hasRuc = /\b(10|20)\d{9}\b/.test(text);
    const hasPassword = /(password|contraseña|clave|token|pin)\s*[:=]\s*\S+/i.test(text);
    const hasCard = /\b\d{4}[ -]?\d{4}[ -]?\d{4}[ -]?\d{4}\b/.test(text);

    if (hasPassword || hasCard || hasDni || hasRuc) {
      return {
        level: 'red',
        warning: '🔴 ALERTA ROJA: Se detectaron datos confidenciales (DNI, RUC, contraseñas o tarjetas). Está ESTRICTAMENTE PROHIBIDO enviar esto a una IA. Reemplázalos por [VARIABLES].'
      };
    }

    const hasSpecificNames = /(juan|maria|carlos|pedro|gonzalo|luis|ana)\s+[a-z]+/i.test(text);
    const hasAmounts = /s\/\.?\s*\d+|usd\s*\d+|\$\s*\d+/i.test(text);

    if (hasSpecificNames || hasAmounts) {
      return {
        level: 'yellow',
        warning: '🟡 ATENCIÓN AMARILLA: Se detectaron nombres o montos internos específicos. Recuerda anonimizar usando [CLIENTE_A], [$MONTO_X] antes de procesar.'
      };
    }

    return {
      level: 'green',
      warning: '🟢 NIVEL VERDE: El texto cumple con las normas de anonimización y seguridad corporativa.'
    };
  };

  const privacyCheck = detectPrivacyLevel(fullTextToScan);

  // Generate assembled prompt string
  const assembledPrompt = `Actúa como: ${role}
Contexto: ${context}
${inputNotes ? `Insumo / Datos de entrada:\n"""\n${inputNotes}\n"""\n` : ''}
Tarea: ${task}
Tono: ${tone}
Formato Requerido: ${format}
Restricciones y Reglas: ${restrictions}`;

  const handleSimulateAi = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const matched = promptsList.find(p => p.code === selectedPromptCode);
      if (matched && matched.example_output) {
        setAiOutput(matched.example_output);
      } else {
        setAiOutput(`### Borrador Generado por IA
**Para:** [DESTINATARIO]
**Asunto:** Atención a solicitud operativa - ${task.substring(0, 40)}

Estimado(a):

Le saludo cordialmente. En atención a lo coordinado sobre ${context.substring(0, 50)}..., ponemos a su disposición el siguiente detalle:

- Acción 1: Conforme a lo solicitado.
- Acción 2: Validación de requerimiento con fecha límite [FECHA_PAGO].

Quedamos atentos a sus comentarios.

Atentamente,
${role}`);
      }
      setIsGenerating(false);
      setCheckpoints({ dates: false, tone: false, hallucination: false, anonymized: true });
    }, 600);
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(assembledPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '30px 0 80px 0' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '24px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
            <Terminal size={24} color="#dc2626" />
            <h1 style={{ fontSize: '1.7rem', color: '#0f172a' }}>Laboratorio de Prompting Administrativo</h1>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Constructor asistido según la fórmula oficial de 6 elementos con auditor de privacidad en tiempo real.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <PrivacyBadge level={privacyCheck.level} size="lg" />
        </div>
      </div>

      {/* Master Prompts Selector Pills */}
      <div className="glass-card" style={{ padding: '18px 24px', marginBottom: '24px' }}>
        <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', color: 'var(--text-dim)', marginBottom: '10px', fontWeight: 'bold', letterSpacing: '0.05em' }}>
          Biblioteca de Prompts Maestros (Haz clic para cargar plantilla oficial):
        </div>
        
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {promptsList.map((p) => {
            const isSelected = selectedPromptCode === p.code;
            return (
              <button
                key={p.code}
                type="button"
                onClick={() => applyPrompt(p)}
                style={{
                  padding: '7px 14px',
                  borderRadius: '8px',
                  fontSize: '0.82rem',
                  fontWeight: '600',
                  background: isSelected ? '#dc2626' : '#ffffff',
                  border: isSelected ? '1px solid #b91c1c' : '1px solid #e2e8f0',
                  color: isSelected ? '#ffffff' : '#334155',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  boxShadow: isSelected ? '0 2px 8px rgba(220,38,38,0.25)' : 'none',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
              >
                <Sparkles size={14} color={isSelected ? '#ffffff' : '#dc2626'} />
                <span>{p.code}: {p.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Privacy Alert Notification Banner */}
      <div style={{
        background: privacyCheck.level === 'red' ? '#fef2f2' : privacyCheck.level === 'yellow' ? '#fffbeb' : '#f0fdf4',
        border: `1px solid ${privacyCheck.level === 'red' ? '#fecaca' : privacyCheck.level === 'yellow' ? '#fde68a' : '#bbf7d0'}`,
        borderRadius: '12px',
        padding: '12px 18px',
        marginBottom: '24px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        fontSize: '0.88rem',
        color: privacyCheck.level === 'red' ? '#991b1b' : privacyCheck.level === 'yellow' ? '#92400e' : '#166534',
        fontWeight: '500'
      }}>
        {privacyCheck.level === 'red' ? <ShieldX size={20} /> : privacyCheck.level === 'yellow' ? <ShieldAlert size={20} /> : <ShieldCheck size={20} />}
        <span>{privacyCheck.warning}</span>
      </div>

      {/* 2-Column Main Workspace */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))', gap: '24px' }}>
        
        {/* Left Column: 6-Element Formula Builder Form */}
        <div className="glass-card" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '1.1rem', color: '#0f172a' }}>
              Constructor de la Fórmula (6 Componentes)
            </h3>
            <span style={{ fontSize: '0.72rem', color: '#b91c1c', background: '#fee2e2', padding: '2px 8px', borderRadius: '4px', fontWeight: 'bold' }}>
              Metodología 4R
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            
            {/* 1. Rol */}
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 'bold', color: '#dc2626', marginBottom: '4px' }}>
                1. [ROL / IDENTIDAD DE LA IA]:
              </label>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="Ej. Asistente Administrativo Senior..."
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

            {/* 2. Contexto */}
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 'bold', color: '#dc2626', marginBottom: '4px' }}>
                2. [ANTECEDENTES / CONTEXTO]:
              </label>
              <textarea
                rows={2}
                value={context}
                onChange={(e) => setContext(e.target.value)}
                placeholder="Situación específica previa..."
                style={{
                  width: '100%',
                  background: '#ffffff',
                  border: '1px solid #cbd5e1',
                  borderRadius: '8px',
                  padding: '8px 12px',
                  color: '#0f172a',
                  fontSize: '0.88rem',
                  resize: 'vertical'
                }}
              />
            </div>

            {/* Insumo o Datos de entrada */}
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 'bold', color: '#d97706', marginBottom: '4px' }}>
                + [INSUMO DE ENTRADA / NOTAS / TABLA]:
              </label>
              <textarea
                rows={3}
                value={inputNotes}
                onChange={(e) => setInputNotes(e.target.value)}
                placeholder="Pega aquí las notas anonimizadas..."
                style={{
                  width: '100%',
                  background: '#f8fafc',
                  border: '1px solid #cbd5e1',
                  borderRadius: '8px',
                  padding: '8px 12px',
                  color: '#0f172a',
                  fontSize: '0.85rem',
                  resize: 'vertical',
                  fontFamily: 'monospace'
                }}
              />
            </div>

            {/* 3. Tarea */}
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 'bold', color: '#dc2626', marginBottom: '4px' }}>
                3. [TAREA PRINCIPAL / ACCIÓN]:
              </label>
              <input
                type="text"
                value={task}
                onChange={(e) => setTask(e.target.value)}
                placeholder="Verbo de acción: Redacta, Resume en tabla..."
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

            {/* 4. Tono & 5. Formato */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 'bold', color: '#dc2626', marginBottom: '4px' }}>
                  4. [TONO]:
                </label>
                <select
                  value={tone}
                  onChange={(e) => setTone(e.target.value)}
                  style={{
                    width: '100%',
                    background: '#ffffff',
                    border: '1px solid #cbd5e1',
                    borderRadius: '8px',
                    padding: '8px 12px',
                    color: '#0f172a',
                    fontSize: '0.85rem'
                  }}
                >
                  <option value="Diplomático pero Firme">Diplomático pero Firme</option>
                  <option value="Formal Corporativo">Formal Corporativo</option>
                  <option value="Asertivo y Directo">Asertivo y Directo</option>
                  <option value="Cordial y Empático">Cordial y Empático</option>
                  <option value="Técnico y Analítico">Técnico y Analítico</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 'bold', color: '#dc2626', marginBottom: '4px' }}>
                  5. [FORMATO]:
                </label>
                <input
                  type="text"
                  value={format}
                  onChange={(e) => setFormat(e.target.value)}
                  placeholder="Tabla, 2 Párrafos..."
                  style={{
                    width: '100%',
                    background: '#ffffff',
                    border: '1px solid #cbd5e1',
                    borderRadius: '8px',
                    padding: '8px 12px',
                    color: '#0f172a',
                    fontSize: '0.85rem'
                  }}
                />
              </div>
            </div>

            {/* 6. Restricciones */}
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 'bold', color: '#dc2626', marginBottom: '4px' }}>
                6. [RESTRICCIONES]:
              </label>
              <textarea
                rows={2}
                value={restrictions}
                onChange={(e) => setRestrictions(e.target.value)}
                placeholder="Máximo 150 palabras, no inventar fechas..."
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

            {/* Buttons */}
            <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
              <button
                type="button"
                onClick={handleSimulateAi}
                disabled={isGenerating || privacyCheck.level === 'red'}
                className="btn-primary"
                style={{ flex: 1, justifyContent: 'center' }}
              >
                <Play size={16} /> {isGenerating ? 'Generando Borrador...' : 'Procesar con IA'}
              </button>

              <button
                type="button"
                onClick={handleCopyPrompt}
                className="btn-secondary"
                title="Copiar Prompt Completo"
              >
                {copied ? <Check size={16} color="#16a34a" /> : <Copy size={16} />}
                <span>{copied ? 'Copiado' : 'Copiar'}</span>
              </button>
            </div>

          </div>
        </div>

        {/* Right Column: AI Output & Checklist */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* AI Output Terminal Box */}
          <div className="glass-card" style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Sparkles size={18} color="#dc2626" />
                <h3 style={{ fontSize: '1.05rem', color: '#0f172a' }}>Primer Borrador Generado por IA</h3>
              </div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>
                Paso 3 de 4R: Revisar
              </span>
            </div>

            <div style={{
              background: '#0f172a',
              borderRadius: '10px',
              padding: '16px',
              color: '#38bdf8',
              fontSize: '0.88rem',
              lineHeight: '1.6',
              flex: 1,
              overflowY: 'auto',
              minHeight: '260px',
              whiteSpace: 'pre-wrap',
              fontFamily: 'Consolas, monospace'
            }}>
              {isGenerating ? (
                <div style={{ color: '#fca5a5', fontStyle: 'italic', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Sparkles size={16} /> Procesando solicitud estructurada...
                </div>
              ) : aiOutput ? (
                aiOutput
              ) : (
                <div style={{ color: '#64748b', fontStyle: 'italic' }}>
                  Completa la fórmula a la izquierda o selecciona una plantilla y haz clic en "Procesar con IA".
                </div>
              )}
            </div>
          </div>

          {/* Checklist de Revisión Humana */}
          <div className="glass-card" style={{ padding: '20px', borderLeft: '4px solid #16a34a' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
              <CheckSquare size={18} color="#16a34a" />
              <h4 style={{ fontSize: '0.92rem', color: '#0f172a' }}>
                Checklist de Control Humano Obligatorio (Regla 4R)
              </h4>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.82rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#334155', cursor: 'pointer' }}>
                <input 
                  type="checkbox" 
                  checked={checkpoints.anonymized} 
                  onChange={(e) => setCheckpoints(prev => ({ ...prev, anonymized: e.target.checked }))}
                  style={{ accentColor: '#dc2626' }}
                />
                <span><strong>Privacidad:</strong> Sin fuga de datos sensibles (Nivel Verde/Amarillo).</span>
              </label>

              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#334155', cursor: 'pointer' }}>
                <input 
                  type="checkbox" 
                  checked={checkpoints.dates} 
                  onChange={(e) => setCheckpoints(prev => ({ ...prev, dates: e.target.checked }))}
                  style={{ accentColor: '#dc2626' }}
                />
                <span><strong>Fechas y Montos:</strong> Las variables entre corchetes están listas para sustituir.</span>
              </label>

              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#334155', cursor: 'pointer' }}>
                <input 
                  type="checkbox" 
                  checked={checkpoints.hallucination} 
                  onChange={(e) => setCheckpoints(prev => ({ ...prev, hallucination: e.target.checked }))}
                  style={{ accentColor: '#dc2626' }}
                />
                <span><strong>Sin Alucinaciones:</strong> La IA no inventó compromisos ni datos no pactados.</span>
              </label>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
