import React, { useState } from 'react';
import { 
  Sparkles, 
  ShieldCheck, 
  ShieldAlert, 
  ShieldX, 
  Clock, 
  CheckCircle2, 
  ArrowRight, 
  TrendingUp, 
  Users, 
  Award, 
  BookOpen, 
  Terminal, 
  FileSpreadsheet, 
  Mail, 
  FileText,
  Layers,
  Calculator
} from 'lucide-react';
import PrivacyBadge from '../components/PrivacyBadge';

export default function LandingPage({ onNavigate, currentUser, onOpenAuthModal }) {
  const [teamSize, setTeamSize] = useState(8);
  const [manualHoursPerWeek, setManualHoursPerWeek] = useState(12);

  // ROI calculation
  const estimatedSavingsPct = 0.72; // ~72% average savings measured in the course
  const hoursSavedPerPersonWeekly = (manualHoursPerWeek * estimatedSavingsPct).toFixed(1);
  const totalTeamHoursSavedWeekly = (teamSize * hoursSavedPerPersonWeekly).toFixed(0);
  const totalTeamHoursSavedMonthly = (totalTeamHoursSavedWeekly * 4.3).toFixed(0);

  const modules = [
    {
      num: 1,
      title: 'Fundamentos de IA y Gestión de Tareas de Oficina',
      hours: '3 Horas',
      focus: 'Mentalidad, herramientas de oficina y seguridad desde el primer día',
      topics: [
        'IA Generativa para la administración: Alcance real y límites operacionales',
        'Mapa de oportunidades administrativas (Repetitivas, analíticas y creativas)',
        'Selección de herramientas: Cuándo usar ChatGPT, Copilot, Gemini u oficina integrada',
        'Seguridad de datos y anonimización práctica de documentos y correos'
      ]
    },
    {
      num: 2,
      title: 'Prompting Profesional para Redacción y Documentación',
      hours: '3 Horas',
      focus: 'Comunicación corporativa e institucional impecable',
      topics: [
        'Fórmula del Prompt Administrativo (Rol + Antecedentes + Tarea + Formato + Tono + Audiencia)',
        'Redacción de comunicaciones oficiales (Correos, memorandos, circulares y cartas)',
        'Adaptación de tonos: De notas rápidas a mensajes diplomáticos y asertivos',
        'Creación de plantillas y asistentes reutilizables para respuestas frecuentes'
      ]
    },
    {
      num: 3,
      title: 'Gestión de Reuniones, Agendas y Documentos',
      hours: '3 Horas',
      focus: 'Optimización del tiempo y soporte a la gerencia',
      topics: [
        'Minutas automáticas y estructuradas a partir de apuntes desordenados',
        'Matriz de compromisos: Extracción de acuerdos, responsables y fechas límite ("Por Confirmar")',
        'Resumen ejecutivo de informes largos (500+ palabras)',
        'Organización y priorización de agendas ejecutivas'
      ]
    },
    {
      num: 4,
      title: 'Excel, Tablas y Control de Datos Administrativos',
      hours: '4 Horas',
      focus: 'Pérdida del miedo a las fórmulas y limpieza de datos',
      topics: [
        'Fórmulas en lenguaje natural: BUSCARX, SUMAR.SI.CONJUNTO y SI condicionales',
        'Limpieza de bases de datos de proveedores/clientes (formatos y duplicados)',
        'Análisis exploratorio de cajas chicas y gastos (detección de anomalías)',
        'Control manual obligatorio y auditoría de resultados calculados'
      ]
    },
    {
      num: 5,
      title: 'Procedimientos Estándar (SOP) y Presentaciones Repetitivas',
      hours: '3 Horas',
      focus: 'Formalización de procesos e impacto visual',
      topics: [
        'Documentación de procesos informales en SOPs y Checklists',
        'Estructura de diapositivas ejecutivas para reuniones de área (7 slides)',
        'Guiones de exposición breve de 3 minutos para reportar avances'
      ]
    },
    {
      num: 6,
      title: 'Automatización de Rutinas y Reto Aplicado en el Puesto',
      hours: '4 Horas',
      focus: 'Proyecto final medible y ahorro de tiempo real',
      topics: [
        'Mapeo del flujo administrativo (Insumo → IA → Control Humano → Entregable)',
        'Medición del tiempo objetivo (Antes vs. Después de usar IA)',
        'Presentación del Reto Final en el puesto de trabajo con prompt maestro final'
      ]
    }
  ];

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '40px' }}>
      
      {/* Hero Section */}
      <section style={{ padding: '60px 0 40px 0', textAlign: 'center', position: 'relative' }}>
        <div className="container">
          
          {/* Top Badges */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '20px' }}>
            <span className="badge-green">
              <Sparkles size={12} /> Edición 2026
            </span>
            <span style={{
              background: '#fee2e2',
              border: '1px solid #fecaca',
              color: '#b91c1c',
              padding: '4px 12px',
              borderRadius: '9999px',
              fontSize: '0.75rem',
              fontWeight: '700'
            }}>
              Duración: 20 Horas (70% Práctico / 30% Teórico)
            </span>
            <span style={{
              background: '#f1f5f9',
              border: '1px solid #e2e8f0',
              color: '#334155',
              padding: '4px 12px',
              borderRadius: '9999px',
              fontSize: '0.75rem',
              fontWeight: '700'
            }}>
              Perfil: Personal Administrativo & Operativo
            </span>
          </div>

          {/* Main Title */}
          <h1 style={{
            fontSize: 'clamp(2.2rem, 5vw, 3.6rem)',
            fontWeight: '800',
            lineHeight: '1.15',
            marginBottom: '18px',
            maxWidth: '960px',
            margin: '0 auto 18px auto',
            color: '#0f172a'
          }}>
            IA PARA LA <span className="gradient-text">GESTIÓN ADMINISTRATIVA</span>
          </h1>

          <p style={{
            fontSize: 'clamp(1.05rem, 2vw, 1.25rem)',
            color: 'var(--text-muted)',
            maxWidth: '820px',
            margin: '0 auto 30px auto',
            lineHeight: '1.6'
          }}>
            Programa práctico diseñado para secretarios, asistentes administrativos, analistas y coordinadores. Transforma tareas repetitivas en flujos ágiles y seguros con Inteligencia Artificial.
          </p>

          {/* Action CTAs */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap', marginBottom: '45px' }}>
            <button
              onClick={() => onNavigate('student')}
              className="btn-primary"
              style={{ fontSize: '0.95rem', padding: '12px 24px' }}
            >
              <BookOpen size={18} /> Ingresar a Mi Aula Virtual <ArrowRight size={18} />
            </button>
            <button
              onClick={() => onOpenAuthModal ? onOpenAuthModal('register') : onNavigate('student')}
              className="btn-emerald"
              style={{ fontSize: '0.95rem', padding: '12px 22px' }}
            >
              <Users size={18} /> Registrar Nuevo Alumno
            </button>
            <button
              onClick={() => onNavigate('playground')}
              className="btn-secondary"
              style={{ fontSize: '0.95rem', padding: '12px 20px' }}
            >
              <Terminal size={18} /> Laboratorio de Prompts
            </button>
            <button
              onClick={() => onNavigate('tutor')}
              style={{
                background: '#fffbeb',
                border: '1px solid #fde68a',
                color: '#b45309',
                padding: '12px 20px',
                borderRadius: '10px',
                fontWeight: '600',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <Award size={18} /> Acceso Tutor / Evaluador
            </button>
          </div>

          {/* Objective Callout Card */}
          <div className="glass-card" style={{ maxWidth: '880px', margin: '0 auto', padding: '24px 30px', textAlign: 'left', borderLeft: '4px solid #dc2626' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
              <div style={{ background: '#fee2e2', padding: '12px', borderRadius: '12px', color: '#b91c1c' }}>
                <CheckCircle2 size={24} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '6px', color: '#0f172a' }}>
                  Objetivo Principal del Programa
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: '1.6' }}>
                  Dotar al equipo administrativo de competencias prácticas para automatizar la redacción de correos, gestión de reuniones, elaboración de reportes, organización de archivos, formulación en Excel y control de documentación, manteniendo estándares estrictos de seguridad e información corporativa.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Protocols Section: Semáforo de Privacidad & 4R */}
      <section style={{ padding: '40px 0' }}>
        <div className="container">
          
          <div style={{ textAlign: 'center', marginBottom: '36px' }}>
            <h2 style={{ fontSize: '1.9rem', marginBottom: '8px', color: '#0f172a' }}>
              Protocolos Clave de Operación Segura
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
              Los dos pilares fundamentales aplicados desde el primer módulo de formación.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
            
            {/* Protocol 1: Semáforo de Privacidad */}
            <div className="glass-card" style={{ padding: '28px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                <ShieldCheck size={24} color="#16a34a" />
                <h3 style={{ fontSize: '1.25rem', color: '#0f172a' }}>Semáforo de Privacidad Operativa</h3>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: '18px' }}>
                Regla obligatoria para proteger los datos confidenciales de la empresa antes de ingresar información a cualquier IA.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                
                {/* Verde */}
                <div style={{
                  background: '#f0fdf4',
                  border: '1px solid #bbf7d0',
                  borderRadius: '10px',
                  padding: '14px'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <PrivacyBadge level="green" />
                    <strong style={{ fontSize: '0.85rem', color: '#166534' }}>Información Pública</strong>
                  </div>
                  <p style={{ fontSize: '0.82rem', color: '#14532d' }}>
                    Comunicados generales, plantillas públicas, formatos estándar de redacción. <strong>Uso libre en asistentes de IA.</strong>
                  </p>
                </div>

                {/* Amarillo */}
                <div style={{
                  background: '#fffbeb',
                  border: '1px solid #fde68a',
                  borderRadius: '10px',
                  padding: '14px'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <PrivacyBadge level="yellow" />
                    <strong style={{ fontSize: '0.85rem', color: '#92400e' }}>Información Interna</strong>
                  </div>
                  <p style={{ fontSize: '0.82rem', color: '#78350f' }}>
                    Minutas de trabajo, borradores de procedimientos, datos operativos anonimizados. <strong>Permitido previa eliminación de nombres reales, montos y códigos.</strong>
                  </p>
                </div>

                {/* Rojo */}
                <div style={{
                  background: '#fef2f2',
                  border: '1px solid #fecaca',
                  borderRadius: '10px',
                  padding: '14px'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <PrivacyBadge level="red" />
                    <strong style={{ fontSize: '0.85rem', color: '#991b1b' }}>Confidencial / Restringido</strong>
                  </div>
                  <p style={{ fontSize: '0.82rem', color: '#7f1d1d' }}>
                    Planillas de sueldos, contraseñas, credenciales, datos bancarios, contratos sin firmar, DNIs. <strong>ESTRICTAMENTE PROHIBIDO en herramientas de IA externas.</strong>
                  </p>
                </div>

              </div>
            </div>

            {/* Protocol 2: Regla de las 4R */}
            <div className="glass-card" style={{ padding: '28px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                <Layers size={24} color="#dc2626" />
                <h3 style={{ fontSize: '1.25rem', color: '#0f172a' }}>Metodología: La Regla de las 4R</h3>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: '18px' }}>
                Flujo operativo estandarizado para garantizar respuestas precisas y auditadas sin alucinaciones.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', background: '#f8fafc', padding: '12px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                  <div style={{ background: '#dc2626', color: '#fff', fontWeight: '800', width: '28px', height: '28px', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem', flexShrink: 0 }}>
                    1
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.9rem', color: '#0f172a' }}>RECONOCER</h4>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      Identificar la tarea administrativa repetitiva o compleja y definir el insumo de entrada con su nivel de seguridad (🟢/🟡/🔴).
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', background: '#f8fafc', padding: '12px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                  <div style={{ background: '#0284c7', color: '#fff', fontWeight: '800', width: '28px', height: '28px', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem', flexShrink: 0 }}>
                    2
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.9rem', color: '#0f172a' }}>REDACTAR</h4>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      Construir el prompt estructurado usando el marco profesional (Rol, Contexto, Tarea, Restricciones, Formato y Tono).
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', background: '#f8fafc', padding: '12px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                  <div style={{ background: '#16a34a', color: '#fff', fontWeight: '800', width: '28px', height: '28px', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem', flexShrink: 0 }}>
                    3
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.9rem', color: '#0f172a' }}>REVISAR</h4>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      Validar activamente fechas, nombres, ortografía, tono institucional y ausencia de alucinaciones mediante control humano.
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', background: '#f8fafc', padding: '12px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                  <div style={{ background: '#475569', color: '#fff', fontWeight: '800', width: '28px', height: '28px', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem', flexShrink: 0 }}>
                    4
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.9rem', color: '#0f172a' }}>REPETIR</h4>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      Guardar el prompt exitoso en la Biblioteca Personal de Prompts para estandarizar el proceso en el equipo.
                    </p>
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Interactive Time Savings ROI Calculator */}
      <section style={{ padding: '30px 0' }}>
        <div className="container">
          <div className="glass-card" style={{
            padding: '32px',
            borderTop: '4px solid #dc2626'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
              <Calculator size={24} color="#dc2626" />
              <h2 style={{ fontSize: '1.5rem', color: '#0f172a' }}>Calculadora de Impacto y Ahorro en Oficina</h2>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginBottom: '24px' }}>
              Proyecta cuántas horas de trabajo manual repetitivo puede recuperar tu equipo con las técnicas del curso.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px', alignItems: 'center' }}>
              
              {/* Sliders */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '0.88rem' }}>
                    <span style={{ color: '#334155' }}>Número de colaboradores administrativos:</span>
                    <strong style={{ color: '#dc2626', fontSize: '1.05rem' }}>{teamSize} personas</strong>
                  </div>
                  <input 
                    type="range" 
                    min="1" 
                    max="50" 
                    value={teamSize} 
                    onChange={(e) => setTeamSize(parseInt(e.target.value))}
                    style={{ width: '100%', accentColor: '#dc2626' }}
                  />
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '0.88rem' }}>
                    <span style={{ color: '#334155' }}>Horas semanales en tareas repetitivas por persona:</span>
                    <strong style={{ color: '#dc2626', fontSize: '1.05rem' }}>{manualHoursPerWeek} hrs/semana</strong>
                  </div>
                  <input 
                    type="range" 
                    min="4" 
                    max="30" 
                    value={manualHoursPerWeek} 
                    onChange={(e) => setManualHoursPerWeek(parseInt(e.target.value))}
                    style={{ width: '100%', accentColor: '#dc2626' }}
                  />
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>
                    (Redacción de correos, minutas, fórmulas de Excel, cruce de datos, SOPs)
                  </span>
                </div>
              </div>

              {/* Calculated Stats KPI Box */}
              <div style={{
                background: '#fef2f2',
                border: '1px solid #fecaca',
                borderRadius: '16px',
                padding: '24px',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '0.82rem', color: '#991b1b', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 'bold' }}>
                  Ahorro Total Proyectado para tu Organización
                </div>

                <div style={{ margin: '14px 0' }}>
                  <div style={{ fontSize: '3rem', fontWeight: '800', color: '#dc2626', lineHeight: 1 }}>
                    {totalTeamHoursSavedWeekly} <span style={{ fontSize: '1.3rem' }}>hrs/sem</span>
                  </div>
                  <div style={{ fontSize: '0.9rem', color: '#7f1d1d', marginTop: '6px' }}>
                    Equivalente a <strong style={{ color: '#b91c1c' }}>{totalTeamHoursSavedMonthly} horas al mes</strong> de productividad recuperada.
                  </div>
                </div>

                <div style={{
                  display: 'flex',
                  justifyContent: 'space-around',
                  paddingTop: '12px',
                  borderTop: '1px solid #fecaca',
                  fontSize: '0.8rem',
                  color: '#991b1b'
                }}>
                  <div>
                    <span style={{ display: 'block', color: '#0f172a', fontWeight: 'bold', fontSize: '1rem' }}>
                      {hoursSavedPerPersonWeekly} hrs
                    </span>
                    Ahorro por colaborador
                  </div>
                  <div>
                    <span style={{ display: 'block', color: '#16a34a', fontWeight: 'bold', fontSize: '1rem' }}>
                      72%
                    </span>
                    Reducción de tiempos
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 6-Module Curriculum Roadmap (20 Hours) */}
      <section style={{ padding: '40px 0' }}>
        <div className="container">
          
          <div style={{ textAlign: 'center', marginBottom: '36px' }}>
            <h2 style={{ fontSize: '1.9rem', marginBottom: '8px', color: '#0f172a' }}>
              Estructura Curricular del Programa (20 Horas)
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
              6 módulos estructurados paso a paso, orientados 70% a la práctica aplicada en tu puesto de trabajo.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '20px' }}>
            {modules.map((m) => (
              <div key={m.num} className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <span style={{
                    background: '#fee2e2',
                    color: '#b91c1c',
                    padding: '3px 9px',
                    borderRadius: '6px',
                    fontSize: '0.75rem',
                    fontWeight: 'bold'
                  }}>
                    MÓDULO {m.num}
                  </span>
                  <span style={{ fontSize: '0.8rem', color: '#475569', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Clock size={14} color="#dc2626" /> {m.hours}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.15rem', marginBottom: '8px', color: '#0f172a' }}>
                  {m.title}
                </h3>
                <p style={{ fontSize: '0.82rem', color: '#b91c1c', fontStyle: 'italic', marginBottom: '14px' }}>
                  Enfoque: {m.focus}
                </p>

                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.82rem', color: 'var(--text-muted)', flex: 1 }}>
                  {m.topics.map((t, idx) => (
                    <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                      <span style={{ color: '#dc2626', fontWeight: 'bold' }}>•</span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => onNavigate('student')}
                  style={{
                    marginTop: '20px',
                    width: '100%',
                    background: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    padding: '8px',
                    borderRadius: '8px',
                    color: '#0f172a',
                    fontSize: '0.82rem',
                    fontWeight: '600',
                    transition: 'all 0.2s',
                    cursor: 'pointer'
                  }}
                >
                  Ver Presentación y Lecciones →
                </button>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
