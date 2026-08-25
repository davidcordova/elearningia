import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  CheckCircle, 
  Clock, 
  Terminal, 
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  BookOpen,
  Presentation,
  Shield,
  Layers,
  CheckSquare,
  FileText
} from 'lucide-react';
import { api } from '../services/api';
import PrivacyBadge from '../components/PrivacyBadge';
import { lessonSlidesData } from '../data/lessonSlides';

export default function LessonViewer({ lessonId, onBack, onSelectLesson, onOpenPlayground }) {
  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isCompleted, setIsCompleted] = useState(false);
  const [updating, setUpdating] = useState(false);

  // Presentation State
  const [activeMode, setActiveMode] = useState('presentation'); // 'presentation' | 'guide'
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    loadLesson(lessonId);
    setCurrentSlideIndex(0);
  }, [lessonId]);

  const loadLesson = async (id) => {
    try {
      setLoading(true);
      const data = await api.getLesson(id);
      setLesson(data);
      setIsCompleted(data.is_completed == 1);
    } catch (err) {
      console.error('Error loading lesson:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleCompleted = async () => {
    try {
      setUpdating(true);
      const res = await api.toggleLessonProgress(lessonId);
      setIsCompleted(res.is_completed);
    } catch (err) {
      alert('Error al actualizar progreso: ' + err.message);
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '100px 0' }}>
        <div style={{ color: '#dc2626', fontSize: '1.1rem', fontWeight: 'bold' }}>
          Cargando presentación del tema...
        </div>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="container" style={{ padding: '60px 0', textAlign: 'center' }}>
        <h2>Lección no encontrada</h2>
        <button onClick={onBack} className="btn-secondary" style={{ marginTop: '20px' }}>
          <ArrowLeft size={16} /> Volver al Aula Virtual
        </button>
      </div>
    );
  }

  // Get slide deck for this lesson
  const slideDeck = lessonSlidesData[lessonId] || {
    slides: [
      {
        slide_number: 1,
        title: lesson.title,
        badge: `Módulo ${lesson.module_number}`,
        subtitle: lesson.summary || 'Presentación interactiva de la clase',
        content_type: 'key_points',
        points: [
          { label: 'Objetivo de la sesión', desc: lesson.summary || 'Desarrollo de competencias prácticas con IA.' },
          { label: 'Enfoque práctico (70%)', desc: 'Aplicación directa de prompts en flujos administrativos.' },
          { label: 'Control de Privacidad', desc: 'Respeto riguroso del semáforo operativo verde, amarillo y rojo.' }
        ],
        footer: 'Marketing Alterno Perú • 2026'
      }
    ]
  };

  const currentSlide = slideDeck.slides[currentSlideIndex] || slideDeck.slides[0];
  const totalSlides = slideDeck.slides.length;

  const nextSlide = () => {
    if (currentSlideIndex < totalSlides - 1) {
      setCurrentSlideIndex(prev => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex(prev => prev - 1);
    }
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '24px 0 80px 0', maxWidth: isFullscreen ? '100%' : '1060px' }}>
      
      {/* Top Header & Mode Switcher */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '20px' }}>
        <button
          onClick={onBack}
          className="btn-secondary"
          style={{ padding: '8px 16px', fontSize: '0.85rem' }}
        >
          <ArrowLeft size={16} /> Volver al Aula Virtual
        </button>

        {/* View Mode Toggle: Presentation vs Text Guide */}
        <div style={{
          display: 'flex',
          background: '#ffffff',
          border: '1px solid var(--border-subtle)',
          borderRadius: '10px',
          padding: '3px',
          boxShadow: '0 2px 6px rgba(0,0,0,0.03)'
        }}>
          <button
            onClick={() => setActiveMode('presentation')}
            style={{
              padding: '6px 14px',
              borderRadius: '7px',
              fontWeight: '600',
              fontSize: '0.82rem',
              background: activeMode === 'presentation' ? '#dc2626' : 'transparent',
              color: activeMode === 'presentation' ? '#ffffff' : 'var(--text-muted)',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.15s ease'
            }}
          >
            <Presentation size={15} /> Diapositivas Explicativas ({totalSlides})
          </button>
          <button
            onClick={() => setActiveMode('guide')}
            style={{
              padding: '6px 14px',
              borderRadius: '7px',
              fontWeight: '600',
              fontSize: '0.82rem',
              background: activeMode === 'guide' ? '#dc2626' : 'transparent',
              color: activeMode === 'guide' ? '#ffffff' : 'var(--text-muted)',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.15s ease'
            }}
          >
            <BookOpen size={15} /> Manual Escrito
          </button>
        </div>

        {/* Mark Completed */}
        <button
          onClick={handleToggleCompleted}
          disabled={updating}
          style={{
            background: isCompleted ? '#16a34a' : '#ffffff',
            border: isCompleted ? 'none' : '1px solid var(--border-subtle)',
            color: isCompleted ? '#fff' : 'var(--text-main)',
            padding: '8px 16px',
            borderRadius: '10px',
            fontWeight: '600',
            fontSize: '0.85rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            boxShadow: '0 2px 6px rgba(0,0,0,0.03)'
          }}
        >
          <CheckCircle size={16} color={isCompleted ? '#fff' : '#16a34a'} />
          <span>{isCompleted ? 'Lección Completada ✓' : 'Marcar Completada'}</span>
        </button>
      </div>

      {/* Lesson Meta Banner */}
      <div className="glass-card" style={{ padding: '20px 28px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '6px' }}>
          <span style={{
            background: 'var(--primary-light)',
            color: '#b91c1c',
            padding: '3px 10px',
            borderRadius: '6px',
            fontSize: '0.75rem',
            fontWeight: 'bold'
          }}>
            MÓDULO {lesson.module_number}
          </span>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            {lesson.module_title}
          </span>
          <PrivacyBadge level={lesson.privacy_level || 'green'} />
        </div>

        <h1 style={{ fontSize: '1.6rem', color: '#0f172a', margin: '4px 0 8px 0' }}>
          {lesson.title}
        </h1>

        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', fontSize: '0.82rem', color: 'var(--text-dim)' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Clock size={14} /> Duración: {lesson.duration_minutes} min
          </span>
          <span style={{ color: '#dc2626', fontWeight: '600' }}>
            • 70% Aplicación Práctica en Oficina
          </span>
        </div>
      </div>

      {/* VIEW 1: INTERACTIVE PRESENTATION SLIDES DECK */}
      {activeMode === 'presentation' && (
        <div className="slide-deck-viewer" style={{ marginBottom: '30px' }}>
          
          {/* Top Slide Controls & Breadcrumb */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '12px 24px',
            background: '#f8fafc',
            borderBottom: '1px solid #e2e8f0'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Presentation size={18} color="#dc2626" />
              <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#0f172a' }}>
                Presentación Oficial • {lesson.title.split(':')[0]}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: '600', color: '#475569', background: '#e2e8f0', padding: '3px 10px', borderRadius: '12px' }}>
                Lámina {currentSlideIndex + 1} de {totalSlides}
              </span>
              <button
                onClick={() => setIsFullscreen(!isFullscreen)}
                style={{ background: 'transparent', color: '#64748b', padding: '4px' }}
                title="Alternar Pantalla Completa"
              >
                {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
              </button>
            </div>
          </div>

          {/* Active Slide Canvas */}
          <div className="slide-canvas animate-slide-in" key={currentSlideIndex}>
            
            {/* Slide Header */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <span style={{
                  background: '#fee2e2',
                  color: '#b91c1c',
                  padding: '2px 8px',
                  borderRadius: '4px',
                  fontSize: '0.72rem',
                  fontWeight: 'bold',
                  textTransform: 'uppercase'
                }}>
                  {currentSlide.badge || 'Tema'}
                </span>
                <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
                  Edición 2026 • Marketing Alterno Perú
                </span>
              </div>

              <h2 style={{ fontSize: '1.8rem', color: '#0f172a', marginBottom: '6px', lineHeight: 1.2 }}>
                {currentSlide.title}
              </h2>
              {currentSlide.subtitle && (
                <p style={{ fontSize: '1.05rem', color: '#475569', marginBottom: '24px' }}>
                  {currentSlide.subtitle}
                </p>
              )}
            </div>

            {/* Slide Body: Dynamic based on content_type */}
            <div style={{ flex: 1, margin: '16px 0' }}>
              
              {/* Type: Intro Cards */}
              {currentSlide.content_type === 'intro_cards' && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
                  {currentSlide.cards?.map((card, i) => (
                    <div 
                      key={i} 
                      className="slide-card-box"
                      style={{
                        borderLeft: card.color === 'red' ? '4px solid #dc2626' : card.color === 'green' ? '4px solid #16a34a' : card.color === 'yellow' ? '4px solid #d97706' : '4px solid #475569',
                        background: card.color === 'red' ? '#fef2f2' : card.color === 'green' ? '#f0fdf4' : card.color === 'yellow' ? '#fffbeb' : '#ffffff'
                      }}
                    >
                      <h3 style={{ fontSize: '1.1rem', marginBottom: '8px', color: '#0f172a' }}>
                        {card.title}
                      </h3>
                      <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: 1.6 }}>
                        {card.desc}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Type: Comparison Grid (Repetitivas vs Analíticas vs Estratégicas / Tonos) */}
              {currentSlide.content_type === 'comparison_grid' && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
                  {currentSlide.columns?.map((col, i) => (
                    <div key={i} className="slide-card-box" style={{ display: 'flex', flexDirection: 'column' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                        <h3 style={{ fontSize: '1rem', color: '#0f172a', fontWeight: 'bold' }}>
                          {col.title}
                        </h3>
                      </div>
                      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.88rem', color: '#475569', flex: 1 }}>
                        {col.items?.map((it, idx) => (
                          <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                            <span style={{ color: '#dc2626', fontWeight: 'bold' }}>✓</span>
                            <span>{it}</span>
                          </li>
                        ))}
                      </ul>
                      <div style={{ marginTop: '16px', paddingTop: '10px', borderTop: '1px solid #e2e8f0', fontSize: '0.75rem', fontWeight: 'bold', color: '#b91c1c' }}>
                        {col.highlight}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Type: Key Points */}
              {currentSlide.content_type === 'key_points' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {currentSlide.points?.map((pt, i) => (
                    <div key={i} className="slide-card-box" style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                      <div style={{
                        background: '#fee2e2',
                        color: '#b91c1c',
                        width: '28px',
                        height: '28px',
                        borderRadius: '6px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 'bold',
                        fontSize: '0.85rem',
                        flexShrink: 0
                      }}>
                        {i + 1}
                      </div>
                      <div>
                        <h3 style={{ fontSize: '1.05rem', color: '#0f172a', marginBottom: '4px' }}>
                          {pt.label}
                        </h3>
                        <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: 1.5 }}>
                          {pt.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Type: Table Data */}
              {currentSlide.content_type === 'table' && currentSlide.table_data && (
                <div style={{ overflowX: 'auto', background: '#fff', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                    <thead>
                      <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0', textAlign: 'left' }}>
                        {currentSlide.table_data.headers.map((h, idx) => (
                          <th key={idx} style={{ padding: '12px 16px', color: '#0f172a', fontWeight: 'bold' }}>
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {currentSlide.table_data.rows.map((row, rIdx) => (
                        <tr key={rIdx} style={{ borderBottom: '1px solid #f1f5f9' }}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} style={{ padding: '12px 16px', color: cIdx === 1 ? '#b91c1c' : '#334155', fontWeight: cIdx === 1 ? '600' : 'normal' }}>
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Type: Steps Grid (4R o Flujo) */}
              {currentSlide.content_type === 'steps_grid' && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
                  {currentSlide.steps?.map((st, i) => (
                    <div key={i} className="slide-card-box" style={{ borderTop: '4px solid #dc2626' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                        <span style={{ background: '#dc2626', color: '#fff', width: '24px', height: '24px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.78rem', fontWeight: 'bold' }}>
                          {st.number}
                        </span>
                        <h3 style={{ fontSize: '1rem', color: '#0f172a' }}>{st.name}</h3>
                      </div>
                      <p style={{ fontSize: '0.85rem', color: '#475569', marginBottom: '8px' }}>
                        <strong>Acción:</strong> {st.action}
                      </p>
                      <div style={{ fontSize: '0.78rem', color: '#16a34a', background: '#f0fdf4', padding: '6px 8px', borderRadius: '6px' }}>
                        <strong>Resultado:</strong> {st.result}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Type: Formula Breakdown */}
              {currentSlide.content_type === 'formula_breakdown' && (
                <div>
                  <div style={{
                    background: '#fef2f2',
                    border: '1px solid #fca5a5',
                    borderRadius: '10px',
                    padding: '14px 18px',
                    marginBottom: '18px',
                    fontSize: '1rem',
                    fontWeight: 'bold',
                    color: '#991b1b',
                    fontFamily: 'monospace',
                    textAlign: 'center'
                  }}>
                    {currentSlide.formula}
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '12px' }}>
                    {currentSlide.elements?.map((el, idx) => (
                      <div key={idx} className="slide-card-box">
                        <strong style={{ color: '#dc2626', fontSize: '0.92rem', display: 'block', marginBottom: '4px' }}>
                          {el.name}
                        </strong>
                        <p style={{ fontSize: '0.85rem', color: '#475569' }}>
                          {el.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Type: Code Example */}
              {currentSlide.content_type === 'code_example' && (
                <div>
                  <pre style={{
                    background: '#0f172a',
                    color: '#38bdf8',
                    padding: '18px 22px',
                    borderRadius: '12px',
                    fontSize: '0.9rem',
                    lineHeight: '1.6',
                    whiteSpace: 'pre-wrap',
                    fontFamily: 'Consolas, monospace'
                  }}>
                    {currentSlide.code}
                  </pre>
                </div>
              )}

              {/* Type: Checklist */}
              {currentSlide.content_type === 'checklist' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {currentSlide.items?.map((item, idx) => (
                    <div key={idx} className="slide-card-box" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <CheckSquare size={20} color="#dc2626" />
                      <span style={{ fontSize: '0.92rem', color: '#1e293b', fontWeight: '500' }}>
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              )}

            </div>

            {/* Slide Footer */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingTop: '16px',
              borderTop: '1px solid #e2e8f0',
              fontSize: '0.8rem',
              color: '#64748b'
            }}>
              <span>{currentSlide.footer || 'Marketing Alterno Perú • IA para la Gestión Administrativa'}</span>
              <span>Lámina {currentSlideIndex + 1} / {totalSlides}</span>
            </div>

          </div>

          {/* Presentation Navigation Bar */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '16px 24px',
            background: '#ffffff',
            borderTop: '1px solid #e2e8f0'
          }}>
            <button
              onClick={prevSlide}
              disabled={currentSlideIndex === 0}
              className="btn-secondary"
              style={{ padding: '8px 18px', opacity: currentSlideIndex === 0 ? 0.4 : 1 }}
            >
              <ChevronLeft size={16} /> Lámina Anterior
            </button>

            {/* Dots */}
            <div style={{ display: 'flex', gap: '8px' }}>
              {slideDeck.slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlideIndex(idx)}
                  style={{
                    width: idx === currentSlideIndex ? '28px' : '10px',
                    height: '10px',
                    borderRadius: '5px',
                    background: idx === currentSlideIndex ? '#dc2626' : '#cbd5e1',
                    border: 'none',
                    transition: 'all 0.2s ease',
                    cursor: 'pointer'
                  }}
                  title={`Ir a lámina ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              disabled={currentSlideIndex === totalSlides - 1}
              className="btn-primary"
              style={{ padding: '8px 18px', opacity: currentSlideIndex === totalSlides - 1 ? 0.4 : 1 }}
            >
              Siguiente Lámina <ChevronRight size={16} />
            </button>
          </div>

        </div>
      )}

      {/* VIEW 2: WRITTEN STUDY MANUAL (Full Markdown Guide) */}
      {activeMode === 'guide' && (
        <div className="glass-card" style={{ padding: '36px', marginBottom: '30px' }}>
          <div className="markdown-content">
            <h2 style={{ fontSize: '1.5rem', color: '#0f172a', marginBottom: '16px', borderBottom: '2px solid #e2e8f0', paddingBottom: '8px' }}>
              Manual Detallado del Tema
            </h2>
            <div style={{ whiteSpace: 'pre-wrap', lineHeight: '1.8' }}>
              {lesson.content_markdown}
            </div>
          </div>
        </div>
      )}

      {/* Practical Action Box (Direct prompt trial in Playground) */}
      {lesson.exercise_prompt && (
        <div className="glass-card" style={{
          padding: '24px 28px',
          marginBottom: '30px',
          background: '#fef2f2',
          border: '1px solid #fecaca'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
            <Sparkles size={20} color="#dc2626" />
            <h3 style={{ fontSize: '1.15rem', color: '#991b1b' }}>Ejercicio Práctico Aplicado</h3>
          </div>
          
          <p style={{ color: '#475569', fontSize: '0.92rem', marginBottom: '16px', lineHeight: 1.5 }}>
            {lesson.exercise_prompt}
          </p>

          <button
            onClick={() => onOpenPlayground(lesson.exercise_prompt)}
            className="btn-primary"
            style={{ fontSize: '0.85rem' }}
          >
            <Terminal size={16} /> Abrir y Probar este Prompt en el Laboratorio →
          </button>
        </div>
      )}

      {/* Bottom Lesson Navigation */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px' }}>
        {lesson.previous_lesson ? (
          <button
            onClick={() => onSelectLesson(lesson.previous_lesson.id)}
            className="btn-secondary"
            style={{ fontSize: '0.85rem' }}
          >
            <ChevronLeft size={16} /> Lección Anterior: {lesson.previous_lesson.title}
          </button>
        ) : <div />}

        {lesson.next_lesson && (
          <button
            onClick={() => onSelectLesson(lesson.next_lesson.id)}
            className="btn-primary"
            style={{ fontSize: '0.85rem' }}
          >
            Siguiente: {lesson.next_lesson.title} <ChevronRight size={16} />
          </button>
        )}
      </div>

    </div>
  );
}
