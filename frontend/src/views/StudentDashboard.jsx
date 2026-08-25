import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  CheckCircle, 
  Clock, 
  Award, 
  Terminal, 
  FileCheck, 
  ChevronRight, 
  Presentation, 
  ArrowUpRight,
  ShieldCheck,
  TrendingUp,
  FileText
} from 'lucide-react';
import { api } from '../services/api';
import PrivacyBadge from '../components/PrivacyBadge';
import CertificateModal from '../components/CertificateModal';

export default function StudentDashboard({ currentUser, onSelectLesson, onNavigate }) {
  const [course, setCourse] = useState(null);
  const [modules, setModules] = useState([]);
  const [practices, setPractices] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [activeCert, setActiveCert] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [currentUser]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [courseData, modulesData, practicesData, certsData] = await Promise.all([
        api.getCourse(),
        api.getModules(),
        api.getPractices(),
        api.getMyCertificates()
      ]);
      setCourse(courseData);
      setModules(modulesData);
      setPractices(practicesData);
      setCertificates(certsData);
    } catch (err) {
      console.error('Error loading dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '100px 0' }}>
        <div style={{ color: '#dc2626', fontSize: '1.1rem', fontWeight: 'bold' }}>
          Cargando Aula Virtual del Estudiante...
        </div>
      </div>
    );
  }

  const completedPracticesCount = practices.filter(p => p.submission_status === 'graded' || p.submission_status === 'submitted').length;

  return (
    <div className="container animate-fade-in" style={{ padding: '30px 0 60px 0' }}>
      
      {/* Student Welcome Banner */}
      <div className="glass-card" style={{
        padding: '28px 32px',
        marginBottom: '28px',
        borderLeft: '5px solid #dc2626'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
            <img 
              src={currentUser?.avatar || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150'} 
              alt={currentUser?.name}
              style={{ width: '64px', height: '64px', borderRadius: '50%', border: '3px solid #dc2626', objectFit: 'cover' }}
            />
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <h1 style={{ fontSize: '1.6rem', color: '#0f172a' }}>¡Hola, {currentUser?.name}!</h1>
                <span className="badge-green">Estudiante Activo</span>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                {currentUser?.job_title} • <span style={{ color: '#dc2626', fontWeight: '600' }}>{currentUser?.department}</span>
              </p>
            </div>
          </div>

          {/* Certificate Quick Badge */}
          {certificates && certificates.length > 0 ? (
            <button
              onClick={() => setActiveCert(certificates[0])}
              style={{
                background: '#fffbeb',
                border: '1px solid #fde68a',
                padding: '10px 18px',
                borderRadius: '12px',
                color: '#b45309',
                fontWeight: 'bold',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer',
                boxShadow: '0 2px 6px rgba(0,0,0,0.04)'
              }}
            >
              <Award size={20} color="#d97706" />
              <span>Ver Mi Certificado Oficial</span>
              <ArrowUpRight size={16} />
            </button>
          ) : (
            <div style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>
              Completa las prácticas y el Reto Final para obtener tu certificación.
            </div>
          )}
        </div>

        {/* Global Progress Bar */}
        <div style={{ marginTop: '20px', paddingTop: '18px', borderTop: '1px solid #f1f5f9' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.88rem' }}>
            <span style={{ color: '#334155', fontWeight: '500' }}>Progreso de Aprendizaje del Programa (20 Horas):</span>
            <strong style={{ color: '#dc2626' }}>{course?.progress_pct || 0}% Completado</strong>
          </div>
          <div className="progress-bar-container">
            <div className="progress-bar-fill" style={{ width: `${course?.progress_pct || 0}%` }}></div>
          </div>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '32px' }}>
        
        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#dc2626', marginBottom: '8px' }}>
            <span style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 'bold' }}>Módulos del Curso</span>
            <BookOpen size={18} />
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: '800', color: '#0f172a' }}>
            6 <span style={{ fontSize: '0.9rem', color: 'var(--text-dim)', fontWeight: 'normal' }}>Módulos</span>
          </div>
          <div style={{ fontSize: '0.75rem', color: '#16a34a', marginTop: '4px', fontWeight: '600' }}>
            20 Horas Académicas Oficiales
          </div>
        </div>

        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#0284c7', marginBottom: '8px' }}>
            <span style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 'bold' }}>Lecciones Vistas</span>
            <CheckCircle size={18} />
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: '800', color: '#0f172a' }}>
            {course?.completed_lessons || 0} <span style={{ fontSize: '0.9rem', color: 'var(--text-dim)', fontWeight: 'normal' }}>/ {course?.total_lessons || 9}</span>
          </div>
          <div style={{ fontSize: '0.75rem', color: '#0284c7', marginTop: '4px', fontWeight: '600' }}>
            Presentaciones y Guías Prácticas
          </div>
        </div>

        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#d97706', marginBottom: '8px' }}>
            <span style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 'bold' }}>Cuaderno de Prácticas</span>
            <FileCheck size={18} />
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: '800', color: '#0f172a' }}>
            {completedPracticesCount} <span style={{ fontSize: '0.9rem', color: 'var(--text-dim)', fontWeight: 'normal' }}>/ 7 Tareas</span>
          </div>
          <div style={{ fontSize: '0.75rem', color: '#d97706', marginTop: '4px', fontWeight: '600' }}>
            Incluye Reto Final en el Puesto
          </div>
        </div>

        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#16a34a', marginBottom: '8px' }}>
            <span style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 'bold' }}>Promedio Calificación</span>
            <Award size={18} />
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: '800', color: '#16a34a' }}>
            {certificates?.[0]?.final_average_grade || '20.0'} <span style={{ fontSize: '0.9rem', color: 'var(--text-dim)', fontWeight: 'normal' }}>/ 20</span>
          </div>
          <div style={{ fontSize: '0.75rem', color: '#16a34a', marginTop: '4px', fontWeight: '600' }}>
            Rúbrica Oficial de 4 Criterios
          </div>
        </div>

      </div>

      {/* Main Learning Roadmap: 6 Modules */}
      <div style={{ marginBottom: '40px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', flexWrap: 'wrap', gap: '10px' }}>
          <div>
            <h2 style={{ fontSize: '1.4rem', color: '#0f172a' }}>Módulos de Formación y Presentaciones</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
              Haz clic en cualquier tema para abrir sus diapositivas explicativas y material de trabajo.
            </p>
          </div>
          <button 
            onClick={() => onNavigate('playground')}
            className="btn-secondary"
            style={{ fontSize: '0.85rem' }}
          >
            <Terminal size={15} color="#dc2626" /> Abrir Laboratorio de Prompts
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {modules.map((m) => {
            return (
              <div 
                key={m.id}
                className="glass-card"
                style={{
                  padding: '22px 28px',
                  borderLeft: m.is_completed ? '4px solid #16a34a' : '4px solid #dc2626'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px', marginBottom: '8px' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <span style={{
                        background: '#fee2e2',
                        color: '#b91c1c',
                        padding: '2px 8px',
                        borderRadius: '4px',
                        fontSize: '0.72rem',
                        fontWeight: 'bold'
                      }}>
                        MÓDULO {m.module_number}
                      </span>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Clock size={13} color="#dc2626" /> {m.duration_hours} Horas
                      </span>
                      {m.is_completed && (
                        <span className="badge-green" style={{ fontSize: '0.7rem' }}>
                          <CheckCircle size={12} /> Completado
                        </span>
                      )}
                    </div>
                    <h3 style={{ fontSize: '1.15rem', color: '#0f172a' }}>
                      {m.title}
                    </h3>
                  </div>

                  <div style={{ fontSize: '0.82rem', color: 'var(--text-dim)', fontWeight: '500' }}>
                    {m.completed_lessons_count} de {m.lessons_count} temas vistos
                  </div>
                </div>

                <p style={{ fontSize: '0.85rem', color: '#b91c1c', fontStyle: 'italic', marginBottom: '10px' }}>
                  Enfoque: {m.focus}
                </p>

                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '16px', lineHeight: '1.5' }}>
                  {m.summary}
                </p>

                {/* Actions for this module */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingTop: '12px',
                  borderTop: '1px solid #f1f5f9',
                  flexWrap: 'wrap',
                  gap: '10px'
                }}>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {m.practice_tasks?.map((task) => (
                      <span
                        key={task.id}
                        onClick={() => onNavigate('practices')}
                        style={{
                          background: task.is_final_challenge ? '#fffbeb' : '#f8fafc',
                          border: task.is_final_challenge ? '1px solid #fde68a' : '1px solid #e2e8f0',
                          color: task.is_final_challenge ? '#b45309' : '#334155',
                          padding: '3px 9px',
                          borderRadius: '6px',
                          fontSize: '0.75rem',
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '5px',
                          fontWeight: '500'
                        }}
                      >
                        <FileCheck size={12} color={task.is_final_challenge ? '#d97706' : '#64748b'} />
                        {task.task_code}: {task.title}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => {
                      const lessonId = m.module_number === 1 ? 1 : m.module_number === 2 ? 4 : m.module_number === 3 ? 6 : m.module_number === 4 ? 7 : m.module_number === 5 ? 8 : 9;
                      onSelectLesson(lessonId);
                    }}
                    className="btn-primary"
                    style={{ padding: '6px 14px', fontSize: '0.8rem' }}
                  >
                    <Presentation size={14} /> Ver Presentación →
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      </div>

      {/* Certificate Modal */}
      {activeCert && (
        <CertificateModal
          certificate={activeCert}
          onClose={() => setActiveCert(null)}
        />
      )}

    </div>
  );
}
