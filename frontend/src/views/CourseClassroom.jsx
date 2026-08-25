import React, { useState, useEffect, useCallback } from 'react';
import { 
  Sparkles, 
  BookOpen, 
  CheckCircle, 
  Clock, 
  Terminal, 
  FileCheck, 
  Award, 
  Users, 
  Layers, 
  FileText, 
  Download, 
  Copy, 
  Check, 
  Play, 
  Send, 
  ExternalLink, 
  ShieldCheck, 
  Calculator, 
  GraduationCap, 
  Home, 
  Box, 
  ChevronLeft, 
  ChevronRight, 
  Maximize2,
  Minimize2,
  FileSpreadsheet,
  Mail,
  ClipboardList,
  X,
  Keyboard
} from 'lucide-react';
import { courseModulesData } from '../data/courseModulesData';
import { api } from '../services/api';
import PrivacyBadge from '../components/PrivacyBadge';
import RubricEvaluationModal from '../components/RubricEvaluationModal';
import CertificateModal from '../components/CertificateModal';
import confetti from 'canvas-confetti';

export default function CourseClassroom({ 
  currentUser, 
  onSwitchUser, 
  onOpenAuthModal, 
  onOpenAccountModal,
  onNavigateHome,
  onLogout,
  usersList = []
}) {
  // Navigation State
  const [activeSection, setActiveSection] = useState('home'); // 'home' | 'mod1'...'mod6' | 'playground' | 'practices' | 'resources' | 'certificate' | 'tutor'
  
  // Progress State
  const [completedModules, setCompletedModules] = useState(new Set([1]));
  const [currentSlideIndex, setCurrentSlideIndex] = useState({
    1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0
  });

  // Fullscreen Slide Mode
  const [isFullscreenSlide, setIsFullscreenSlide] = useState(false);

  // Copied indicator
  const [copiedMap, setCopiedMap] = useState({});
  const [exerciseAnswers, setExerciseAnswers] = useState({});

  // Playground & Reto Final state
  const [masterPrompts, setMasterPrompts] = useState([]);
  const [selectedPromptCode, setSelectedPromptCode] = useState('PROMPT_01');
  const [roleInput, setRoleInput] = useState('Asistente Administrativo Senior');
  const [contextInput, setContextInput] = useState('');
  const [taskInput, setTaskInput] = useState('');
  const [formatInput, setFormatInput] = useState('Asunto + Saludo + 2 Párrafos + Despedida');
  const [toneInput, setToneInput] = useState('Diplomático pero Firme');
  const [restrictionsInput, setRestrictionsInput] = useState('Máximo 150 palabras. No inventes fechas exactas; usa variables como [FECHA_PAGO].');
  const [notesInput, setNotesInput] = useState('');
  const [aiOutput, setAiOutput] = useState('');
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);

  // Reto Final ROI Fields
  const [retoPosition, setRetoPosition] = useState(currentUser?.job_title || 'Secretaria Ejecutiva de Gerencia');
  const [retoTask, setRetoTask] = useState('Elaboración de Minutas Ejecutivas y Matriz de Compromisos');
  const [retoTimeBefore, setRetoTimeBefore] = useState(180);
  const [retoTimeAfter, setRetoTimeAfter] = useState(40);
  const [retoPromptUsed, setRetoPromptUsed] = useState(
`Actúa como: Coordinador de Operaciones.
Contexto: [Notas brutas de reunión gerencial].
Tarea: Extrae resumen de 3 líneas y Matriz de Compromisos [Tarea | Responsable | Fecha Límite | Estado].
Restricciones: Si falta responsable o fecha, coloca estrictamente "Por Confirmar".`
  );
  const [retoHumanCheckpoints, setRetoHumanCheckpoints] = useState('1. Verificación de acuerdos monetarios con gerencia. 2. Confirmación de nombres reales. 3. Anonimización de datos.');
  const [retoSuccessMsg, setRetoSuccessMsg] = useState('');

  // Tutor Data
  const [tutorStats, setTutorStats] = useState(null);
  const [tutorPending, setTutorPending] = useState([]);
  const [evaluatingSubmission, setEvaluatingSubmission] = useState(null);

  useEffect(() => {
    loadCourseData();
  }, [currentUser]);

  // Current Active Module
  const currentModule = courseModulesData.find(m => m.code === activeSection);
  const currentModuleNumber = currentModule?.module_number || 1;

  // Keyboard navigation handler
  const handleKeyDown = useCallback((e) => {
    // Only handle if in a module view or fullscreen
    if (!currentModule && !isFullscreenSlide) return;

    if (e.key === 'ArrowRight' || e.key === 'PageDown') {
      e.preventDefault();
      handleSlideChange(currentModuleNumber, 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      handleSlideChange(currentModuleNumber, -1);
    } else if (e.key === 'Escape' && isFullscreenSlide) {
      setIsFullscreenSlide(false);
    } else if ((e.key === 'f' || e.key === 'F') && !['INPUT', 'TEXTAREA'].includes(e.target.tagName)) {
      setIsFullscreenSlide(prev => !prev);
    }
  }, [currentModule, currentModuleNumber, isFullscreenSlide]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const loadCourseData = async () => {
    try {
      const [promptsData, practicesData] = await Promise.all([
        api.getPrompts().catch(() => []),
        api.getPractices().catch(() => [])
      ]);
      setMasterPrompts(promptsData);
      if (promptsData && promptsData.length > 0) {
        applyPromptTemplate(promptsData[0]);
      }

      if (currentUser?.role === 'tutor' || currentUser?.role === 'admin') {
        const [statsData, pendingData] = await Promise.all([
          api.getAnalytics().catch(() => null),
          api.getPendingSubmissions().catch(() => [])
        ]);
        setTutorStats(statsData);
        setTutorPending(pendingData);
      }
    } catch (err) {
      console.error('Error loading course data:', err);
    }
  };

  const applyPromptTemplate = (p) => {
    setSelectedPromptCode(p.code);
    setRoleInput(p.target_role);
    setContextInput(p.context_desc);
    setTaskInput(p.task_desc);
    setFormatInput(p.format_structure);
    setRestrictionsInput(p.restrictions);
    setNotesInput(p.example_input || '');
    setAiOutput(p.example_output || '');
  };

  const handleCopyText = (key, text) => {
    navigator.clipboard.writeText(text);
    setCopiedMap(prev => ({ ...prev, [key]: true }));
    setTimeout(() => {
      setCopiedMap(prev => ({ ...prev, [key]: false }));
    }, 2000);
  };

  const handleSlideChange = (moduleNumber, direction) => {
    const mod = courseModulesData.find(m => m.module_number === moduleNumber);
    if (!mod) return;
    const total = mod.slides.length;
    setCurrentSlideIndex(prev => {
      const current = prev[moduleNumber] || 0;
      let next = current + direction;
      if (next < 0) next = total - 1;
      if (next >= total) next = 0;
      return { ...prev, [moduleNumber]: next };
    });
  };

  const handleCompleteModule = async (moduleNumber) => {
    setCompletedModules(prev => new Set([...prev, moduleNumber]));
    confetti({ particleCount: 70, spread: 60 });
    alert(`✅ ¡Módulo ${moduleNumber} completado con éxito!`);
  };

  // Real-time Privacy Scanner in Playground
  const fullTextToScan = `${contextInput} ${taskInput} ${restrictionsInput} ${notesInput}`;
  const detectPrivacy = (text) => {
    if (/\b\d{8}\b|\b(10|20)\d{9}\b|(password|contraseña|clave)\s*[:=]\s*\S+/i.test(text)) {
      return { level: 'red', msg: '🔴 ALERTA ROJA: Se detectaron DNIs, RUCs o claves. Reemplázalos por [VARIABLES].' };
    }
    if (/(juan|maria|carlos|pedro)\s+[a-z]+/i.test(text) || /s\/\.?\s*\d+|\$\s*\d+/i.test(text)) {
      return { level: 'yellow', msg: '🟡 ATENCIÓN AMARILLA: Se detectaron nombres o montos. Recuerda anonimizar con [CLIENTE_A].' };
    }
    return { level: 'green', msg: '🟢 NIVEL VERDE: Texto seguro y libre de fugas de datos confidenciales.' };
  };
  const privacyStatus = detectPrivacy(fullTextToScan);

  const handleSimulateAiPlayground = () => {
    setIsGeneratingAi(true);
    setTimeout(() => {
      const matched = masterPrompts.find(p => p.code === selectedPromptCode);
      if (matched && matched.example_output) {
        setAiOutput(matched.example_output);
      } else {
        setAiOutput(`### Borrador Generado por IA\n**Para:** [DESTINATARIO]\n**Asunto:** Respuesta Operativa - ${taskInput}\n\nEstimado(a):\n\nEn atención a ${contextInput}, confirmamos la recepción y programamos la entrega con fecha límite [FECHA_PAGO].\n\nAtentamente,\n${roleInput}`);
      }
      setIsGeneratingAi(false);
    }, 500);
  };

  const handleSubmitReto = async (e) => {
    e.preventDefault();
    try {
      await api.submitPractice({
        practice_task_id: 7, // RETO_FINAL
        participant_position: retoPosition,
        selected_task: retoTask,
        time_before_mins: parseInt(retoTimeBefore),
        time_after_mins: parseInt(retoTimeAfter),
        prompt_used: retoPromptUsed,
        human_checkpoints: retoHumanCheckpoints,
        submission_text: `Reto Final aplicado en el puesto: ${retoTask} con ahorro medido de ${(((retoTimeBefore - retoTimeAfter) / retoTimeBefore) * 100).toFixed(1)}%.`
      });

      confetti({ particleCount: 100, spread: 80, origin: { y: 0.6 } });
      setRetoSuccessMsg('¡Ficha del Reto Final enviada con éxito al tutor para evaluación vigesimal!');
      setTimeout(() => setRetoSuccessMsg(''), 5000);
    } catch (err) {
      alert('Error enviando Reto Final: ' + err.message);
    }
  };

  const progressPercentage = Math.round((completedModules.size / 6) * 100);
  const netSavingsPct = retoTimeBefore > 0 ? (((retoTimeBefore - retoTimeAfter) / retoTimeBefore) * 100).toFixed(1) : 0;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#f8fafc' }}>
      
      {/* ==================== 1. FIXED TOP LMS HEADER ==================== */}
      <header style={{
        background: '#ffffff',
        borderBottom: '1px solid #e2e8f0',
        padding: '0 24px',
        height: '68px',
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '0 2px 8px rgba(0,0,0,0.03)'
      }}>
        {/* Brand */}
        <div 
          onClick={() => setActiveSection('home')}
          style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}
        >
          <div style={{
            background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)',
            color: '#fff',
            padding: '8px 10px',
            borderRadius: '10px',
            boxShadow: '0 2px 8px rgba(220,38,38,0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Sparkles size={18} />
          </div>
          <div>
            <div style={{ fontWeight: '800', fontSize: '1.05rem', color: '#0f172a', letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span>IA PARA LA GESTIÓN ADMINISTRATIVA</span>
              <span style={{ fontSize: '0.68rem', background: '#fee2e2', color: '#b91c1c', padding: '2px 6px', borderRadius: '4px', fontWeight: 'bold' }}>
                2026
              </span>
            </div>
            <div style={{ fontSize: '0.72rem', color: '#64748b' }}>
              Marketing Alterno Perú • 20 Horas Académicas
            </div>
          </div>
        </div>

        {/* Global Progress Bar in Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{ textAlign: 'right', display: 'none', md: 'block' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: '#0f172a' }}>
              {progressPercentage}% Completado
            </span>
            <div style={{ width: '160px', height: '6px', background: '#e2e8f0', borderRadius: '10px', overflow: 'hidden', marginTop: '3px' }}>
              <div style={{ width: `${progressPercentage}%`, height: '100%', background: '#dc2626', transition: 'width 0.4s ease' }}></div>
            </div>
          </div>

          {/* Quick Register Student Button */}
          <button
            onClick={() => onOpenAuthModal('register')}
            className="btn-emerald"
            style={{ padding: '6px 12px', fontSize: '0.78rem' }}
          >
            <Users size={14} /> + Matricular Alumno
          </button>

          {/* Mi Cuenta Button */}
          <button
            onClick={onOpenAccountModal}
            className="btn-secondary"
            style={{ padding: '6px 12px', fontSize: '0.78rem' }}
          >
            👤 Mi Cuenta
          </button>

          {/* Portada / Landing Page */}
          <button
            onClick={onNavigateHome}
            className="btn-secondary"
            style={{ padding: '6px 12px', fontSize: '0.78rem' }}
            title="Ir a la portada informativa"
          >
            🏠 Portada
          </button>

          {/* User Profile Pill / Logout */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <button
              onClick={onOpenAccountModal}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: '#f8fafc',
                border: '1px solid #cbd5e1',
                padding: '4px 10px',
                borderRadius: '24px',
                cursor: 'pointer'
              }}
            >
              <img 
                src={currentUser?.avatar || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150'} 
                alt={currentUser?.name}
                style={{ width: '26px', height: '26px', borderRadius: '50%', objectFit: 'cover' }}
              />
              <span style={{ fontSize: '0.78rem', fontWeight: 'bold', color: '#0f172a' }}>
                {currentUser?.name?.split(' ')[0]} ({currentUser?.role === 'student' ? 'Estudiante' : currentUser?.role === 'tutor' ? 'Tutor' : 'Admin'})
              </span>
            </button>

            <button
              onClick={onLogout}
              style={{
                background: '#fef2f2',
                border: '1px solid #fecaca',
                color: '#dc2626',
                padding: '4px 8px',
                borderRadius: '6px',
                fontSize: '0.75rem',
                fontWeight: 'bold',
                cursor: 'pointer'
              }}
              title="Cerrar Sesión"
            >
              Salir
            </button>
          </div>
        </div>
      </header>

      {/* ==================== 2. MAIN LMS CONTAINER ==================== */}
      <div style={{ display: 'flex', marginTop: '68px', minHeight: 'calc(100vh - 68px)' }}>
        
        {/* ==================== 2A. LEFT FIXED SIDEBAR ==================== */}
        <aside style={{
          width: '300px',
          background: '#ffffff',
          borderRight: '1px solid #e2e8f0',
          padding: '20px 14px',
          height: 'calc(100vh - 68px)',
          position: 'fixed',
          top: '68px',
          left: 0,
          overflowY: 'auto'
        }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 'bold', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.06em', padding: '0 8px', marginBottom: '10px' }}>
            📚 CONTENIDO DEL CURSO
          </div>

          {/* 1. Inicio */}
          <div 
            onClick={() => setActiveSection('home')}
            style={{
              padding: '10px 12px',
              margin: '3px 0',
              borderRadius: '8px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              background: activeSection === 'home' ? '#fee2e2' : 'transparent',
              color: activeSection === 'home' ? '#991b1b' : '#334155',
              fontWeight: activeSection === 'home' ? 'bold' : '500',
              fontSize: '0.86rem',
              transition: 'all 0.15s ease'
            }}
          >
            <div style={{
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              background: activeSection === 'home' ? '#dc2626' : '#f1f5f9',
              color: activeSection === 'home' ? '#fff' : '#64748b',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.85rem'
            }}>
              🏠
            </div>
            <span>Inicio del Curso</span>
          </div>

          {/* 6 Modules in Sidebar */}
          {courseModulesData.map((m) => {
            const isActive = activeSection === m.code;
            const isCompleted = completedModules.has(m.module_number);

            return (
              <div
                key={m.id}
                onClick={() => setActiveSection(m.code)}
                style={{
                  padding: '10px 12px',
                  margin: '3px 0',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  background: isActive ? '#fee2e2' : 'transparent',
                  color: isActive ? '#991b1b' : '#334155',
                  fontWeight: isActive ? 'bold' : '500',
                  fontSize: '0.85rem',
                  borderLeft: isCompleted ? '3px solid #16a34a' : 'none',
                  transition: 'all 0.15s ease'
                }}
              >
                <div style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  background: isCompleted ? '#16a34a' : isActive ? '#dc2626' : '#f1f5f9',
                  color: isCompleted || isActive ? '#ffffff' : '#64748b',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.78rem',
                  fontWeight: 'bold',
                  flexShrink: 0
                }}>
                  {isCompleted ? '✓' : m.module_number}
                </div>
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {m.short_title}
                </span>
              </div>
            );
          })}

          <div style={{ fontSize: '0.72rem', fontWeight: 'bold', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.06em', padding: '12px 8px 6px 8px', borderTop: '1px solid #f1f5f9', marginTop: '10px' }}>
            ⚡ HERRAMIENTAS & EVALUACIÓN
          </div>

          {/* Laboratorio de Prompts */}
          <div
            onClick={() => setActiveSection('playground')}
            style={{
              padding: '10px 12px',
              margin: '3px 0',
              borderRadius: '8px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              background: activeSection === 'playground' ? '#fee2e2' : 'transparent',
              color: activeSection === 'playground' ? '#991b1b' : '#334155',
              fontWeight: activeSection === 'playground' ? 'bold' : '500',
              fontSize: '0.85rem'
            }}
          >
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              🧪
            </div>
            <span>Laboratorio de Prompts</span>
          </div>

          {/* Cuaderno de Prácticas */}
          <div
            onClick={() => setActiveSection('practices')}
            style={{
              padding: '10px 12px',
              margin: '3px 0',
              borderRadius: '8px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              background: activeSection === 'practices' ? '#fee2e2' : 'transparent',
              color: activeSection === 'practices' ? '#991b1b' : '#334155',
              fontWeight: activeSection === 'practices' ? 'bold' : '500',
              fontSize: '0.85rem'
            }}
          >
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              📝
            </div>
            <span>Prácticas & Reto Final</span>
          </div>

          {/* Recursos Extra */}
          <div
            onClick={() => setActiveSection('resources')}
            style={{
              padding: '10px 12px',
              margin: '3px 0',
              borderRadius: '8px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              background: activeSection === 'resources' ? '#fee2e2' : 'transparent',
              color: activeSection === 'resources' ? '#991b1b' : '#334155',
              fontWeight: activeSection === 'resources' ? 'bold' : '500',
              fontSize: '0.85rem'
            }}
          >
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              📦
            </div>
            <span>Recursos Adicionales</span>
          </div>

          {/* Certificado */}
          <div
            onClick={() => setActiveSection('certificate')}
            style={{
              padding: '10px 12px',
              margin: '3px 0',
              borderRadius: '8px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              background: activeSection === 'certificate' ? '#fee2e2' : 'transparent',
              color: activeSection === 'certificate' ? '#991b1b' : '#334155',
              fontWeight: activeSection === 'certificate' ? 'bold' : '500',
              fontSize: '0.85rem'
            }}
          >
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              🎓
            </div>
            <span>Certificado Digital</span>
          </div>

          {/* Panel del Tutor */}
          <div
            onClick={() => setActiveSection('tutor')}
            style={{
              padding: '10px 12px',
              margin: '3px 0',
              borderRadius: '8px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              background: activeSection === 'tutor' ? '#fee2e2' : 'transparent',
              color: activeSection === 'tutor' ? '#991b1b' : '#334155',
              fontWeight: activeSection === 'tutor' ? 'bold' : '500',
              fontSize: '0.85rem'
            }}
          >
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              👨‍🏫
            </div>
            <span>Panel del Tutor</span>
          </div>

        </aside>

        {/* ==================== 2B. MAIN CONTENT WORKSPACE ==================== */}
        <main style={{ marginLeft: '300px', flex: 1, padding: '30px 40px', maxWidth: '1100px' }}>
          
          {/* ==================== SECTION: HOME (INICIO) ==================== */}
          {activeSection === 'home' && (
            <div className="animate-fade-in">
              {/* Hero Banner */}
              <div style={{
                background: 'linear-gradient(135deg, #ffffff 0%, #fef2f2 100%)',
                border: '1px solid #fecaca',
                borderRadius: '16px',
                padding: '40px',
                textAlign: 'center',
                marginBottom: '24px',
                boxShadow: '0 4px 20px -2px rgba(220,38,38,0.06)'
              }}>
                <div style={{ display: 'inline-flex', gap: '8px', marginBottom: '14px' }}>
                  <span className="badge-green">Edición 2026</span>
                  <span style={{ background: '#fee2e2', color: '#b91c1c', padding: '3px 10px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 'bold' }}>
                    Duración: 20 Horas (70% Práctico)
                  </span>
                </div>

                <h1 style={{ fontSize: '2.4rem', color: '#0f172a', marginBottom: '12px', lineHeight: 1.2 }}>
                  Inteligencia Artificial para la <span className="gradient-text">Gestión Administrativa</span>
                </h1>

                <p style={{ fontSize: '1.05rem', color: '#475569', maxWidth: '700px', margin: '0 auto 24px auto', lineHeight: 1.6 }}>
                  Domina las herramientas de IA para transformar tu productividad diaria en la oficina. De cero a experto en 6 módulos prácticos con certificación oficial.
                </p>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
                  <button 
                    onClick={() => setActiveSection('mod1')}
                    className="btn-primary"
                    style={{ padding: '12px 28px', fontSize: '0.95rem' }}
                  >
                    🚀 Comenzar con Módulo 1 →
                  </button>
                  <button 
                    onClick={() => setActiveSection('playground')}
                    className="btn-secondary"
                    style={{ padding: '12px 20px', fontSize: '0.95rem' }}
                  >
                    🧪 Probar Laboratorio de Prompts
                  </button>
                </div>
              </div>

              {/* Stats KPI Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '14px', marginBottom: '24px' }}>
                <div className="glass-card" style={{ padding: '18px', textAlign: 'center' }}>
                  <div style={{ fontSize: '1.8rem', fontWeight: '800', color: '#dc2626' }}>6</div>
                  <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Módulos Prácticos</div>
                </div>
                <div className="glass-card" style={{ padding: '18px', textAlign: 'center' }}>
                  <div style={{ fontSize: '1.8rem', fontWeight: '800', color: '#0284c7' }}>20h</div>
                  <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Duración Oficial</div>
                </div>
                <div className="glass-card" style={{ padding: '18px', textAlign: 'center' }}>
                  <div style={{ fontSize: '1.8rem', fontWeight: '800', color: '#16a34a' }}>+100</div>
                  <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Prompts de Oficina</div>
                </div>
                <div className="glass-card" style={{ padding: '18px', textAlign: 'center' }}>
                  <div style={{ fontSize: '1.8rem', fontWeight: '800', color: '#d97706' }}>🎓</div>
                  <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Certificado QR</div>
                </div>
              </div>

              {/* Curriculum Summary Table */}
              <div className="glass-card" style={{ padding: '24px', marginBottom: '24px' }}>
                <h2 style={{ fontSize: '1.25rem', color: '#0f172a', marginBottom: '14px' }}>
                  🎯 Estructura y Contenido del Curso
                </h2>

                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
                    <thead>
                      <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0', textAlign: 'left' }}>
                        <th style={{ padding: '10px 14px' }}>Módulo</th>
                        <th style={{ padding: '10px 14px' }}>Enfoque y Contenido Clave</th>
                        <th style={{ padding: '10px 14px' }}>Duración</th>
                        <th style={{ padding: '10px 14px', textAlign: 'right' }}>Acción</th>
                      </tr>
                    </thead>
                    <tbody>
                      {courseModulesData.map((m) => (
                        <tr key={m.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                          <td style={{ padding: '12px 14px' }}>
                            <strong style={{ color: '#0f172a' }}>{m.badge}</strong>
                          </td>
                          <td style={{ padding: '12px 14px', color: '#475569' }}>
                            <strong>{m.title}</strong>
                            <div style={{ fontSize: '0.78rem', color: '#64748b' }}>{m.focus}</div>
                          </td>
                          <td style={{ padding: '12px 14px', color: '#dc2626', fontWeight: '600' }}>
                            {m.hours.split(' ')[0]} {m.hours.split(' ')[1]}
                          </td>
                          <td style={{ padding: '12px 14px', textAlign: 'right' }}>
                            <button
                              onClick={() => setActiveSection(m.code)}
                              className="btn-secondary"
                              style={{ padding: '4px 10px', fontSize: '0.78rem' }}
                            >
                              Estudiar →
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Protocolos Card */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '18px' }}>
                <div className="glass-card" style={{ padding: '20px', borderLeft: '4px solid #16a34a' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <ShieldCheck size={20} color="#16a34a" />
                    <h3 style={{ fontSize: '1.05rem', color: '#0f172a' }}>Semáforo de Privacidad</h3>
                  </div>
                  <p style={{ fontSize: '0.84rem', color: '#475569', lineHeight: 1.5 }}>
                    🟢 <strong>Verde:</strong> Info pública (Uso libre).<br />
                    🟡 <strong>Amarillo:</strong> Info interna (Anonimizar con variables [ ]).<br />
                    🔴 <strong>Rojo:</strong> Confidencial (Planillas, claves, DNIs) → Prohibido.
                  </p>
                </div>

                <div className="glass-card" style={{ padding: '20px', borderLeft: '4px solid #dc2626' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <Layers size={20} color="#dc2626" />
                    <h3 style={{ fontSize: '1.05rem', color: '#0f172a' }}>Regla de las 4R</h3>
                  </div>
                  <p style={{ fontSize: '0.84rem', color: '#475569', lineHeight: 1.5 }}>
                    <strong>1. Reconocer:</strong> Identificar la tarea y nivel de seguridad.<br />
                    <strong>2. Redactar:</strong> Aplicar la fórmula de 6 elementos.<br />
                    <strong>3. Revisar:</strong> Control humano obligatorio de fechas y cifras.<br />
                    <strong>4. Repetir:</strong> Guardar el prompt exitoso en tu biblioteca.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ==================== SECTION: MODULES 1 TO 6 ==================== */}
          {courseModulesData.map((m) => {
            if (activeSection !== m.code) return null;

            const slideIndex = currentSlideIndex[m.module_number] || 0;
            const currentSlide = m.slides[slideIndex] || m.slides[0];
            const isCompleted = completedModules.has(m.module_number);

            return (
              <div key={m.id} className="animate-fade-in">
                
                {/* Module Header Card */}
                <div className="glass-card" style={{ padding: '24px 28px', marginBottom: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{
                        background: '#fee2e2',
                        color: '#b91c1c',
                        padding: '3px 10px',
                        borderRadius: '6px',
                        fontSize: '0.78rem',
                        fontWeight: 'bold'
                      }}>
                        {m.badge}
                      </span>
                      <span style={{ fontSize: '0.85rem', color: '#64748b' }}>
                        Duración: {m.hours}
                      </span>
                    </div>

                    {isCompleted ? (
                      <span className="badge-green">✓ Módulo Completado</span>
                    ) : (
                      <span style={{ fontSize: '0.8rem', color: '#64748b' }}>En progreso</span>
                    )}
                  </div>

                  <h1 style={{ fontSize: '1.7rem', color: '#0f172a', margin: '8px 0 4px 0' }}>
                    {m.title}
                  </h1>
                  <p style={{ color: '#475569', fontSize: '0.92rem' }}>
                    {m.summary}
                  </p>
                </div>

                {/* ==================== PROFESSIONAL 2-COLUMN SLIDE DECK WITH REFERENCE IMAGE ==================== */}
                <div style={{
                  background: '#1e293b',
                  borderRadius: '16px',
                  padding: '28px 32px',
                  color: '#ffffff',
                  minHeight: '460px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  marginBottom: '24px',
                  boxShadow: '0 10px 30px rgba(15,23,42,0.2)',
                  position: 'relative'
                }}>
                  {/* Top Bar inside Slide Container */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '12px', marginBottom: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ background: '#dc2626', color: '#fff', padding: '2px 8px', borderRadius: '4px', fontSize: '0.72rem', fontWeight: 'bold' }}>
                        {m.badge}
                      </span>
                      <span style={{ color: '#94a3b8', fontSize: '0.78rem' }}>
                        Diapositiva {slideIndex + 1} de {m.slides.length} • (Navega con flechas del teclado ← →)
                      </span>
                    </div>

                    {/* Fullscreen Button */}
                    <button
                      onClick={() => setIsFullscreenSlide(true)}
                      style={{
                        background: 'rgba(255,255,255,0.1)',
                        color: '#fff',
                        border: '1px solid rgba(255,255,255,0.2)',
                        padding: '5px 12px',
                        borderRadius: '6px',
                        fontSize: '0.75rem',
                        fontWeight: '600',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        cursor: 'pointer',
                        transition: 'background 0.2s'
                      }}
                      title="Presentar en Pantalla Completa (Tecla F)"
                    >
                      <Maximize2 size={13} />
                      <span>Pantalla Completa [F]</span>
                    </button>
                  </div>

                  {/* 2-Column Content Area */}
                  <div style={{ display: 'grid', gridTemplateColumns: currentSlide.image ? '1.15fr 0.85fr' : '1fr', gap: '24px', alignItems: 'center', flex: 1 }}>
                    
                    {/* Left: Text & Content */}
                    <div>
                      <h2 style={{ fontSize: '1.65rem', color: '#60a5fa', marginBottom: '6px', fontWeight: 'bold', lineHeight: 1.2 }}>
                        {currentSlide.title}
                      </h2>
                      {currentSlide.subtitle && (
                        <p style={{ fontSize: '0.95rem', color: '#cbd5e1', marginBottom: '14px', fontStyle: 'italic' }}>
                          {currentSlide.subtitle}
                        </p>
                      )}

                      <div 
                        style={{ fontSize: '0.95rem', lineHeight: '1.6', color: '#e2e8f0' }}
                        dangerouslySetInnerHTML={{ __html: currentSlide.content }}
                      />
                    </div>

                    {/* Right: High-Resolution Reference Image Card */}
                    {currentSlide.image && (
                      <div style={{
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid rgba(255,255,255,0.15)',
                        borderRadius: '12px',
                        overflow: 'hidden',
                        boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
                        display: 'flex',
                        flexDirection: 'column'
                      }}>
                        <img 
                          src={currentSlide.image} 
                          alt={currentSlide.title}
                          style={{ width: '100%', height: '220px', objectFit: 'cover' }}
                        />
                        {currentSlide.image_caption && (
                          <div style={{ padding: '8px 12px', fontSize: '0.75rem', color: '#94a3b8', background: 'rgba(0,0,0,0.4)', textAlign: 'center' }}>
                            📸 {currentSlide.image_caption}
                          </div>
                        )}
                      </div>
                    )}

                  </div>

                  {/* Slide Navigation Bar */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px', paddingTop: '14px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                    <button
                      onClick={() => handleSlideChange(m.module_number, -1)}
                      style={{
                        background: '#334155',
                        color: '#fff',
                        padding: '8px 18px',
                        borderRadius: '8px',
                        border: 'none',
                        fontWeight: '600',
                        fontSize: '0.85rem',
                        cursor: 'pointer'
                      }}
                    >
                      ← Anterior (←)
                    </button>

                    {/* Dots */}
                    <div style={{ display: 'flex', gap: '6px' }}>
                      {m.slides.map((_, idx) => (
                        <div
                          key={idx}
                          onClick={() => setCurrentSlideIndex(prev => ({ ...prev, [m.module_number]: idx }))}
                          style={{
                            width: idx === slideIndex ? '22px' : '8px',
                            height: '8px',
                            borderRadius: '4px',
                            background: idx === slideIndex ? '#dc2626' : '#475569',
                            cursor: 'pointer',
                            transition: 'all 0.2s'
                          }}
                        />
                      ))}
                    </div>

                    <button
                      onClick={() => handleSlideChange(m.module_number, 1)}
                      style={{
                        background: '#dc2626',
                        color: '#fff',
                        padding: '8px 18px',
                        borderRadius: '8px',
                        border: 'none',
                        fontWeight: '600',
                        fontSize: '0.85rem',
                        cursor: 'pointer'
                      }}
                    >
                      Siguiente (→)
                    </button>
                  </div>
                </div>

                {/* ==================== PRACTICAL EXERCISE ==================== */}
                {m.exercise && (
                  <div className="glass-card" style={{ padding: '24px', marginBottom: '24px', borderLeft: '4px solid #d97706' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                      <h3 style={{ fontSize: '1.1rem', color: '#0f172a' }}>{m.exercise.title}</h3>
                    </div>
                    
                    <p style={{ fontSize: '0.9rem', color: '#475569', marginBottom: '14px' }}>
                      {m.exercise.description}
                    </p>

                    {/* Bad Prompt Box */}
                    <div style={{
                      background: '#0f172a',
                      color: '#e2e8f0',
                      padding: '14px 18px',
                      borderRadius: '8px',
                      fontFamily: 'monospace',
                      fontSize: '0.88rem',
                      marginBottom: '14px',
                      position: 'relative'
                    }}>
                      <button
                        onClick={() => handleCopyText(`ex_${m.id}`, m.exercise.bad_prompt)}
                        style={{
                          position: 'absolute',
                          top: '10px',
                          right: '10px',
                          background: '#dc2626',
                          color: '#fff',
                          border: 'none',
                          padding: '4px 10px',
                          borderRadius: '4px',
                          fontSize: '0.75rem',
                          cursor: 'pointer'
                        }}
                      >
                        {copiedMap[`ex_${m.id}`] ? '✓ Copiado' : 'Copiar'}
                      </button>
                      <code>{m.exercise.bad_prompt}</code>
                    </div>

                    {m.exercise.hint && (
                      <div style={{ fontSize: '0.82rem', color: '#92400e', background: '#fffbeb', padding: '8px 12px', borderRadius: '6px', marginBottom: '12px' }}>
                        💡 <strong>Pista de Seguridad / Estructura:</strong> {m.exercise.hint}
                      </div>
                    )}

                    <textarea
                      rows={3}
                      value={exerciseAnswers[m.id] || ''}
                      onChange={(e) => setExerciseAnswers(prev => ({ ...prev, [m.id]: e.target.value }))}
                      placeholder="Escribe aquí tu prompt estructurado o insumo anonimizado..."
                      style={{
                        width: '100%',
                        background: '#ffffff',
                        border: '1px solid #cbd5e1',
                        borderRadius: '8px',
                        padding: '10px',
                        fontSize: '0.88rem',
                        color: '#0f172a',
                        marginBottom: '10px'
                      }}
                    />

                    <div style={{ display: 'flex', gap: '10px' }}>
                      <button
                        onClick={() => {
                          alert('¡Excelente ejercicio! Has enviado tu propuesta. Continúa con los materiales y marca el módulo como completado.');
                        }}
                        className="btn-emerald"
                        style={{ fontSize: '0.85rem' }}
                      >
                        <Send size={14} /> Enviar Respuesta
                      </button>

                      <button
                        onClick={() => setActiveSection('playground')}
                        className="btn-secondary"
                        style={{ fontSize: '0.85rem' }}
                      >
                        <Terminal size={14} color="#dc2626" /> Probar en Laboratorio de Prompts
                      </button>
                    </div>
                  </div>
                )}

                {/* ==================== SUPPORT MATERIALS ==================== */}
                {m.materials && (
                  <div className="glass-card" style={{ padding: '24px', marginBottom: '24px' }}>
                    <h3 style={{ fontSize: '1.1rem', color: '#0f172a', marginBottom: '14px' }}>
                      📚 Material de Apoyo y Descargables
                    </h3>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
                      {m.materials.map((mat, idx) => (
                        <div
                          key={idx}
                          onClick={() => alert(`Accediendo a: ${mat.title}`)}
                          style={{
                            background: '#f8fafc',
                            border: '1px solid #e2e8f0',
                            borderRadius: '10px',
                            padding: '14px',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease'
                          }}
                        >
                          <div style={{ fontSize: '1.8rem', marginBottom: '6px' }}>{mat.icon}</div>
                          <h4 style={{ fontSize: '0.92rem', color: '#0f172a', marginBottom: '2px' }}>{mat.title}</h4>
                          <p style={{ fontSize: '0.78rem', color: '#64748b' }}>{mat.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Mark as Completed Button */}
                <div style={{ textAlign: 'center', margin: '30px 0' }}>
                  <button
                    onClick={() => handleCompleteModule(m.module_number)}
                    className="btn-primary"
                    style={{ padding: '12px 32px', fontSize: '1rem' }}
                  >
                    ✓ Marcar Módulo {m.module_number} como Completado
                  </button>
                </div>

              </div>
            );
          })}

          {/* ==================== SECTION: PLAYGROUND (LABORATORIO) ==================== */}
          {activeSection === 'playground' && (
            <div className="animate-fade-in">
              <div className="glass-card" style={{ padding: '24px', marginBottom: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                  <div>
                    <h1 style={{ fontSize: '1.6rem', color: '#0f172a' }}>🧪 Laboratorio de Prompting Administrativo</h1>
                    <p style={{ color: '#64748b', fontSize: '0.88rem' }}>
                      Constructor guiado de la fórmula de 6 elementos con auditoría de privacidad en tiempo real.
                    </p>
                  </div>
                  <PrivacyBadge level={privacyStatus.level} />
                </div>
              </div>

              {/* Master Prompts Selector */}
              <div className="glass-card" style={{ padding: '16px 20px', marginBottom: '20px' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#64748b', textTransform: 'uppercase', marginBottom: '8px' }}>
                  Cargar Plantilla de Prompt Maestro:
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {masterPrompts.map((p) => (
                    <button
                      key={p.code}
                      onClick={() => applyPromptTemplate(p)}
                      style={{
                        padding: '6px 12px',
                        borderRadius: '6px',
                        fontSize: '0.8rem',
                        fontWeight: '600',
                        background: selectedPromptCode === p.code ? '#dc2626' : '#ffffff',
                        border: selectedPromptCode === p.code ? '1px solid #b91c1c' : '1px solid #e2e8f0',
                        color: selectedPromptCode === p.code ? '#fff' : '#334155',
                        cursor: 'pointer'
                      }}
                    >
                      {p.code}: {p.title}
                    </button>
                  ))}
                </div>
              </div>

              {/* Privacy Warning */}
              <div style={{
                background: privacyStatus.level === 'red' ? '#fef2f2' : privacyStatus.level === 'yellow' ? '#fffbeb' : '#f0fdf4',
                border: `1px solid ${privacyStatus.level === 'red' ? '#fecaca' : privacyStatus.level === 'yellow' ? '#fde68a' : '#bbf7d0'}`,
                color: privacyStatus.level === 'red' ? '#991b1b' : privacyStatus.level === 'yellow' ? '#92400e' : '#166534',
                padding: '10px 14px',
                borderRadius: '8px',
                fontSize: '0.85rem',
                marginBottom: '20px',
                fontWeight: '500'
              }}>
                {privacyStatus.msg}
              </div>

              {/* 2-Column Playground */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: '20px' }}>
                
                {/* Form */}
                <div className="glass-card" style={{ padding: '20px' }}>
                  <h3 style={{ fontSize: '1.05rem', color: '#0f172a', marginBottom: '12px' }}>Fórmula de 6 Elementos</h3>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 'bold', color: '#dc2626' }}>1. [ROL]:</label>
                      <input type="text" value={roleInput} onChange={e => setRoleInput(e.target.value)} style={{ width: '100%', padding: '6px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 'bold', color: '#dc2626' }}>2. [CONTEXTO]:</label>
                      <textarea rows={2} value={contextInput} onChange={e => setContextInput(e.target.value)} style={{ width: '100%', padding: '6px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 'bold', color: '#d97706' }}>+ [INSUMO DE ENTRADA / NOTAS]:</label>
                      <textarea rows={2} value={notesInput} onChange={e => setNotesInput(e.target.value)} style={{ width: '100%', padding: '6px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.85rem', fontFamily: 'monospace' }} />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 'bold', color: '#dc2626' }}>3. [TAREA]:</label>
                      <input type="text" value={taskInput} onChange={e => setTaskInput(e.target.value)} style={{ width: '100%', padding: '6px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 'bold', color: '#dc2626' }}>4. [TONO]:</label>
                        <input type="text" value={toneInput} onChange={e => setToneInput(e.target.value)} style={{ width: '100%', padding: '6px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 'bold', color: '#dc2626' }}>5. [FORMATO]:</label>
                        <input type="text" value={formatInput} onChange={e => setFormatInput(e.target.value)} style={{ width: '100%', padding: '6px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} />
                      </div>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 'bold', color: '#dc2626' }}>6. [RESTRICCIONES]:</label>
                      <textarea rows={2} value={restrictionsInput} onChange={e => setRestrictionsInput(e.target.value)} style={{ width: '100%', padding: '6px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} />
                    </div>

                    <button
                      onClick={handleSimulateAiPlayground}
                      disabled={isGeneratingAi || privacyStatus.level === 'red'}
                      className="btn-primary"
                      style={{ marginTop: '8px', justifyContent: 'center' }}
                    >
                      <Play size={16} /> {isGeneratingAi ? 'Generando...' : 'Procesar con IA'}
                    </button>
                  </div>
                </div>

                {/* Output Terminal */}
                <div className="glass-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column' }}>
                  <h3 style={{ fontSize: '1.05rem', color: '#0f172a', marginBottom: '12px' }}>Primer Borrador Generado por IA</h3>
                  
                  <div style={{
                    background: '#0f172a',
                    borderRadius: '8px',
                    padding: '16px',
                    color: '#38bdf8',
                    fontFamily: 'Consolas, monospace',
                    fontSize: '0.85rem',
                    lineHeight: '1.6',
                    flex: 1,
                    whiteSpace: 'pre-wrap',
                    minHeight: '260px'
                  }}>
                    {isGeneratingAi ? 'Procesando prompt estructurado...' : aiOutput || 'Completa la fórmula a la izquierda y presiona "Procesar con IA".'}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* ==================== SECTION: PRACTICES & RETO FINAL ==================== */}
          {activeSection === 'practices' && (
            <div className="animate-fade-in">
              <div className="glass-card" style={{ padding: '24px', marginBottom: '20px', borderLeft: '4px solid #dc2626' }}>
                <h1 style={{ fontSize: '1.6rem', color: '#0f172a' }}>🎯 Ficha de Evaluación del Reto Final en el Puesto</h1>
                <p style={{ color: '#475569', fontSize: '0.88rem' }}>
                  Aplica las competencias del programa midiendo cuantitativamente los minutos ahorrados semanalmente antes y después de la IA.
                </p>
              </div>

              {retoSuccessMsg && (
                <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', color: '#166534', padding: '10px 14px', borderRadius: '8px', marginBottom: '16px', fontWeight: 'bold' }}>
                  {retoSuccessMsg}
                </div>
              )}

              <form onSubmit={handleSubmitReto} className="glass-card" style={{ padding: '24px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 'bold', color: '#0f172a', marginBottom: '3px' }}>
                        Puesto del Participante:
                      </label>
                      <input type="text" required value={retoPosition} onChange={e => setRetoPosition(e.target.value)} style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 'bold', color: '#0f172a', marginBottom: '3px' }}>
                        Tarea Real Seleccionada:
                      </label>
                      <input type="text" required value={retoTask} onChange={e => setRetoTask(e.target.value)} style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 'bold', color: '#b91c1c', marginBottom: '3px' }}>
                          Tiempo ANTES (min/sem):
                        </label>
                        <input type="number" min="1" required value={retoTimeBefore} onChange={e => setRetoTimeBefore(Math.max(1, parseInt(e.target.value) || 0))} style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #fca5a5', background: '#fef2f2', fontSize: '0.95rem', fontWeight: 'bold', color: '#991b1b' }} />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 'bold', color: '#166534', marginBottom: '3px' }}>
                          Tiempo DESPUÉS (min/sem):
                        </label>
                        <input type="number" min="0" required value={retoTimeAfter} onChange={e => setRetoTimeAfter(Math.max(0, parseInt(e.target.value) || 0))} style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #86efac', background: '#f0fdf4', fontSize: '0.95rem', fontWeight: 'bold', color: '#166534' }} />
                      </div>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 'bold', color: '#0f172a', marginBottom: '3px' }}>
                        Prompt Maestro Aplicado:
                      </label>
                      <textarea rows={3} required value={retoPromptUsed} onChange={e => setRetoPromptUsed(e.target.value)} style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1', fontFamily: 'monospace', fontSize: '0.8rem' }} />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 'bold', color: '#0f172a', marginBottom: '3px' }}>
                        Puntos de Revisión Humana (Regla 4R):
                      </label>
                      <textarea rows={2} required value={retoHumanCheckpoints} onChange={e => setRetoHumanCheckpoints(e.target.value)} style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} />
                    </div>

                    <button type="submit" className="btn-primary" style={{ justifyContent: 'center', marginTop: '6px' }}>
                      <Send size={16} /> Enviar Ficha del Reto Final al Tutor
                    </button>
                  </div>

                  {/* Live Calculation Gauge */}
                  <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '24px', textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <div style={{ fontSize: '0.78rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 'bold' }}>
                      Ahorro Neto Medido en tu Puesto
                    </div>
                    <div style={{ fontSize: '3.6rem', fontWeight: '900', color: '#dc2626', margin: '8px 0', lineHeight: 1 }}>
                      {netSavingsPct}%
                    </div>
                    <div style={{ fontSize: '0.9rem', color: '#334155' }}>
                      Reducción de Tiempo Semanal
                    </div>
                    <div style={{ fontSize: '0.82rem', color: '#16a34a', marginTop: '8px', fontWeight: 'bold' }}>
                      Liberando {((retoTimeBefore - retoTimeAfter) / 60).toFixed(2)} hrs/semana (~{(((retoTimeBefore - retoTimeAfter) / 60) * 52).toFixed(0)} hrs/año)
                    </div>
                  </div>

                </div>
              </form>
            </div>
          )}

          {/* ==================== SECTION: RESOURCES (RECURSOS) ==================== */}
          {activeSection === 'resources' && (
            <div className="animate-fade-in">
              <div className="glass-card" style={{ padding: '24px', marginBottom: '20px' }}>
                <h1 style={{ fontSize: '1.6rem', color: '#0f172a' }}>📦 Recursos Adicionales y Descargables</h1>
                <p style={{ color: '#64748b', fontSize: '0.88rem' }}>
                  Todo el material complementario para continuar aumentando tu productividad administrativa.
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
                <div className="glass-card" style={{ padding: '20px', cursor: 'pointer' }} onClick={() => alert('Descargando Manual PDF...')}>
                  <div style={{ fontSize: '2rem', marginBottom: '8px' }}>📖</div>
                  <h3 style={{ fontSize: '1.05rem', color: '#0f172a', marginBottom: '4px' }}>Manual Completo del Curso</h3>
                  <p style={{ fontSize: '0.82rem', color: '#64748b' }}>PDF oficial de 20 horas académicas</p>
                </div>

                <div className="glass-card" style={{ padding: '20px', cursor: 'pointer' }} onClick={() => alert('Descargando Biblioteca de Prompts...')}>
                  <div style={{ fontSize: '2rem', marginBottom: '8px' }}>🗂️</div>
                  <h3 style={{ fontSize: '1.05rem', color: '#0f172a', marginBottom: '4px' }}>Biblioteca de +100 Prompts</h3>
                  <p style={{ fontSize: '0.82rem', color: '#64748b' }}>Prompts organizados por departamentos</p>
                </div>

                <div className="glass-card" style={{ padding: '20px', cursor: 'pointer' }} onClick={() => alert('Descargando Datasets de Excel...')}>
                  <div style={{ fontSize: '2rem', marginBottom: '8px' }}>📊</div>
                  <h3 style={{ fontSize: '1.05rem', color: '#0f172a', marginBottom: '4px' }}>Datasets de Ejemplo CSV</h3>
                  <p style={{ fontSize: '0.82rem', color: '#64748b' }}>Archivos de ventas y proveedores</p>
                </div>

                <div className="glass-card" style={{ padding: '20px', cursor: 'pointer' }} onClick={() => alert('Descargando Plantillas SOP...')}>
                  <div style={{ fontSize: '2rem', marginBottom: '8px' }}>📋</div>
                  <h3 style={{ fontSize: '1.05rem', color: '#0f172a', marginBottom: '4px' }}>Plantillas de SOPs y Checklists</h3>
                  <p style={{ fontSize: '0.82rem', color: '#64748b' }}>Formatos editables en Word</p>
                </div>
              </div>
            </div>
          )}

          {/* ==================== SECTION: CERTIFICATE ==================== */}
          {activeSection === 'certificate' && (
            <div className="animate-fade-in">
              <div className="glass-card" style={{ padding: '24px', marginBottom: '20px', textAlign: 'center' }}>
                <h1 style={{ fontSize: '1.6rem', color: '#0f172a' }}>🎓 Certificado Digital Oficial</h1>
                <p style={{ color: '#64748b', fontSize: '0.88rem' }}>
                  Programa respaldado por Marketing Alterno Perú con código QR de verificación.
                </p>
              </div>

              {/* Printable Canvas */}
              <div style={{
                background: '#ffffff',
                border: '8px double #dc2626',
                borderRadius: '16px',
                padding: '40px',
                textAlign: 'center',
                boxShadow: '0 15px 35px rgba(0,0,0,0.08)'
              }}>
                <div style={{ fontSize: '1.1rem', fontWeight: '800', color: '#b91c1c', letterSpacing: '0.05em' }}>
                  MARKETING ALTERNO PERÚ
                </div>
                <div style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: '16px' }}>
                  PROGRAMA DE ADOPCIÓN DE INTELIGENCIA ARTIFICIAL 2026
                </div>

                <div style={{ width: '60px', height: '2px', background: '#dc2626', margin: '0 auto 16px auto' }}></div>

                <p style={{ fontStyle: 'italic', color: '#64748b', fontSize: '0.9rem' }}>Se otorga el presente certificado a:</p>
                <h2 style={{ fontSize: '2.2rem', color: '#dc2626', fontWeight: '800', margin: '6px 0 12px 0' }}>
                  {currentUser?.name || 'Participante'}
                </h2>

                <p style={{ color: '#334155', fontSize: '0.95rem', maxWidth: '600px', margin: '0 auto 16px auto' }}>
                  Por haber completado satisfactoriamente las 20 horas académicas del programa:
                </p>

                <h3 style={{ fontSize: '1.25rem', color: '#0f172a', fontWeight: 'bold', marginBottom: '4px' }}>
                  IA PARA LA GESTIÓN ADMINISTRATIVA
                </h3>
                <p style={{ fontSize: '0.8rem', color: '#16a34a', fontWeight: 'bold' }}>
                  Calificación: 20.0 / 20.0 (Sobresaliente) • Ahorro Medido: 77.8%
                </p>

                <div style={{ marginTop: '24px' }}>
                  <button
                    onClick={() => window.print()}
                    className="btn-primary"
                  >
                    📥 Descargar / Imprimir Certificado PDF
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ==================== SECTION: TUTOR PANEL ==================== */}
          {activeSection === 'tutor' && (
            <div className="animate-fade-in">
              <div className="glass-card" style={{ padding: '24px', marginBottom: '20px', borderLeft: '4px solid #dc2626' }}>
                <h1 style={{ fontSize: '1.6rem', color: '#0f172a' }}>👨‍🏫 Panel del Tutor / Evaluador</h1>
                <p style={{ color: '#475569', fontSize: '0.88rem' }}>
                  Califica con la Rúbrica Oficial de 4 Criterios (Seguridad, Estructura, Verificación, Impacto) y gestiona la matrícula de alumnos.
                </p>
              </div>

              {/* Pending Queue */}
              <div className="glass-card" style={{ padding: '20px', marginBottom: '20px' }}>
                <h3 style={{ fontSize: '1.1rem', color: '#0f172a', marginBottom: '12px' }}>
                  Entregas Pendientes de Evaluación ({tutorPending?.length || 0})
                </h3>

                {tutorPending?.length === 0 ? (
                  <div style={{ padding: '16px', background: '#f0fdf4', color: '#166534', borderRadius: '8px', fontSize: '0.88rem' }}>
                    ✓ No hay entregas pendientes de calificación.
                  </div>
                ) : (
                  <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
                      <thead>
                        <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0', textAlign: 'left' }}>
                          <th style={{ padding: '8px 12px' }}>Estudiante</th>
                          <th style={{ padding: '8px 12px' }}>Tarea</th>
                          <th style={{ padding: '8px 12px', textAlign: 'right' }}>Acción</th>
                        </tr>
                      </thead>
                      <tbody>
                        {tutorPending.map(sub => (
                          <tr key={sub.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                            <td style={{ padding: '10px 12px' }}><strong>{sub.student_name}</strong></td>
                            <td style={{ padding: '10px 12px' }}>{sub.task_code}: {sub.task_title}</td>
                            <td style={{ padding: '10px 12px', textAlign: 'right' }}>
                              <button
                                onClick={() => setEvaluatingSubmission(sub)}
                                className="btn-primary"
                                style={{ padding: '4px 10px', fontSize: '0.78rem' }}
                              >
                                Calificar con Rúbrica
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Enrolled Students Directory */}
              <div className="glass-card" style={{ padding: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <h3 style={{ fontSize: '1.1rem', color: '#0f172a' }}>
                    Directorio de Alumnos Matriculados ({usersList?.filter(u => u.role === 'student').length || 0})
                  </h3>
                  <button
                    onClick={() => onOpenAuthModal('register')}
                    className="btn-emerald"
                    style={{ padding: '6px 12px', fontSize: '0.78rem' }}
                  >
                    + Matricular Alumno
                  </button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '10px' }}>
                  {usersList?.filter(u => u.role === 'student').map(st => (
                    <div key={st.id} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', padding: '10px 12px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <img src={st.avatar} alt={st.name} style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover' }} />
                      <div style={{ overflow: 'hidden' }}>
                        <div style={{ fontWeight: 'bold', fontSize: '0.82rem', color: '#0f172a' }}>{st.name}</div>
                        <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{st.job_title}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

        </main>
      </div>

      {/* ==================== 3. FULLSCREEN CINEMATIC SLIDE PRESENTATION STAGE ==================== */}
      {isFullscreenSlide && currentModule && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: '#090d16',
          zIndex: 1000,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '40px 60px',
          color: '#ffffff'
        }}>
          {/* Fullscreen Stage Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.15)', paddingBottom: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ background: '#dc2626', color: '#fff', padding: '4px 12px', borderRadius: '6px', fontWeight: 'bold', fontSize: '0.85rem' }}>
                {currentModule.badge}
              </span>
              <span style={{ fontSize: '1.1rem', fontWeight: '600', color: '#e2e8f0' }}>
                {currentModule.title}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <span style={{ color: '#94a3b8', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Keyboard size={16} /> Usa las flechas ← → para cambiar de lámina
              </span>
              <button
                onClick={() => setIsFullscreenSlide(false)}
                style={{
                  background: 'rgba(255,255,255,0.1)',
                  color: '#fff',
                  border: '1px solid rgba(255,255,255,0.2)',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  fontSize: '0.85rem',
                  fontWeight: '600',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  cursor: 'pointer'
                }}
              >
                <Minimize2 size={16} /> Salir de Pantalla Completa [ESC]
              </button>
            </div>
          </div>

          {/* Fullscreen 2-Column Stage Body */}
          {(() => {
            const sIdx = currentSlideIndex[currentModuleNumber] || 0;
            const slide = currentModule.slides[sIdx] || currentModule.slides[0];

            return (
              <div style={{ display: 'grid', gridTemplateColumns: slide.image ? '1.2fr 0.8fr' : '1fr', gap: '50px', alignItems: 'center', flex: 1, margin: '30px 0' }}>
                {/* Left Side: Large Content */}
                <div>
                  <span style={{ color: '#f87171', fontSize: '0.9rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    Lámina {sIdx + 1} de {currentModule.slides.length}
                  </span>
                  <h1 style={{ fontSize: '2.4rem', color: '#60a5fa', margin: '8px 0 12px 0', lineHeight: 1.2, fontWeight: '800' }}>
                    {slide.title}
                  </h1>
                  {slide.subtitle && (
                    <p style={{ fontSize: '1.2rem', color: '#cbd5e1', marginBottom: '20px', fontStyle: 'italic' }}>
                      {slide.subtitle}
                    </p>
                  )}

                  <div 
                    style={{ fontSize: '1.15rem', lineHeight: '1.8', color: '#f1f5f9' }}
                    dangerouslySetInnerHTML={{ __html: slide.content }}
                  />
                </div>

                {/* Right Side: High-Resolution Photo Card */}
                {slide.image && (
                  <div style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '2px solid rgba(255,255,255,0.15)',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
                  }}>
                    <img 
                      src={slide.image} 
                      alt={slide.title}
                      style={{ width: '100%', height: '360px', objectFit: 'cover' }}
                    />
                    {slide.image_caption && (
                      <div style={{ padding: '12px 18px', fontSize: '0.85rem', color: '#cbd5e1', background: 'rgba(0,0,0,0.6)', textAlign: 'center' }}>
                        📸 {slide.image_caption}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })()}

          {/* Fullscreen Stage Bottom Bar */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.15)', paddingTop: '16px' }}>
            <button
              onClick={() => handleSlideChange(currentModuleNumber, -1)}
              style={{
                background: '#1e293b',
                color: '#fff',
                border: '1px solid #334155',
                padding: '12px 28px',
                borderRadius: '10px',
                fontSize: '1rem',
                fontWeight: 'bold',
                cursor: 'pointer'
              }}
            >
              ← Diapositiva Anterior (←)
            </button>

            {/* Dots */}
            <div style={{ display: 'flex', gap: '8px' }}>
              {currentModule.slides.map((_, idx) => (
                <div
                  key={idx}
                  onClick={() => setCurrentSlideIndex(prev => ({ ...prev, [currentModuleNumber]: idx }))}
                  style={{
                    width: idx === (currentSlideIndex[currentModuleNumber] || 0) ? '30px' : '10px',
                    height: '10px',
                    borderRadius: '5px',
                    background: idx === (currentSlideIndex[currentModuleNumber] || 0) ? '#dc2626' : '#475569',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                />
              ))}
            </div>

            <button
              onClick={() => handleSlideChange(currentModuleNumber, 1)}
              style={{
                background: '#dc2626',
                color: '#fff',
                border: 'none',
                padding: '12px 28px',
                borderRadius: '10px',
                fontSize: '1rem',
                fontWeight: 'bold',
                cursor: 'pointer'
              }}
            >
              Siguiente Diapositiva (→)
            </button>
          </div>

        </div>
      )}

      {/* Modal de Calificación con Rúbrica */}
      {evaluatingSubmission && (
        <RubricEvaluationModal
          submission={evaluatingSubmission}
          onClose={() => setEvaluatingSubmission(null)}
          onEvaluated={async (payload) => {
            await api.evaluateSubmission(payload);
            alert('¡Evaluación guardada y calificada exitosamente!');
            setEvaluatingSubmission(null);
            loadCourseData();
          }}
        />
      )}

    </div>
  );
}
