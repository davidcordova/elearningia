import React, { useState, useEffect } from 'react';
import { 
  GraduationCap, 
  Users, 
  Award, 
  Clock, 
  TrendingUp, 
  CheckCircle, 
  AlertCircle, 
  FileCheck, 
  ShieldCheck, 
  BarChart3,
  Calendar,
  Sparkles,
  Eye,
  LogOut,
  BookOpen,
  UserPlus
} from 'lucide-react';
import { api } from '../services/api';
import RubricEvaluationModal from '../components/RubricEvaluationModal';
import CertificateModal from '../components/CertificateModal';

export default function TutorDashboard({ 
  currentUser, 
  onLogout,
  onOpenAccountModal,
  onOpenClassroom,
  onOpenRegisterStudent 
}) {
  const [stats, setStats] = useState(null);
  const [pendingList, setPendingList] = useState([]);
  const [allSubmissions, setAllSubmissions] = useState([]);
  const [studentsList, setStudentsList] = useState([]);
  const [evaluatingSubmission, setEvaluatingSubmission] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTutorData();
  }, [currentUser]);

  const loadTutorData = async () => {
    try {
      setLoading(true);
      const [analyticsData, pendingData, subsData, usersData] = await Promise.all([
        api.getAnalytics(),
        api.getPendingSubmissions(),
        api.getSubmissions(),
        api.listUsers()
      ]);
      setStats(analyticsData);
      setPendingList(pendingData);
      setAllSubmissions(subsData);
      setStudentsList((usersData || []).filter(u => u.role === 'student'));
    } catch (err) {
      console.error('Error loading tutor data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleEvaluationSuccess = async (evaluationPayload) => {
    await api.evaluateSubmission(evaluationPayload);
    alert('¡Evaluación guardada y emitida exitosamente!');
    loadTutorData();
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '100px 0', background: '#f8fafc', minHeight: '100vh' }}>
        <div style={{ color: '#dc2626', fontSize: '1.1rem', fontWeight: 'bold' }}>
          Cargando Panel del Profesor y Gestión de Alumnos...
        </div>
      </div>
    );
  }

  const overview = stats?.overview || {};
  const roi = stats?.roi_metrics || {};
  const rubricPerf = stats?.rubric_performance || {};
  const roles = stats?.roles_impact || [];

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', padding: '30px 40px' }} className="animate-fade-in">
      
      {/* Top Header */}
      <div style={{
        background: '#ffffff',
        border: '1px solid #e2e8f0',
        borderRadius: '16px',
        padding: '24px 32px',
        marginBottom: '24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.03)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{ background: '#d97706', color: '#fff', padding: '10px', borderRadius: '12px' }}>
            <GraduationCap size={26} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h1 style={{ fontSize: '1.5rem', color: '#0f172a', fontWeight: '800', margin: 0 }}>
                Panel de Gestión del Profesor / Tutor
              </h1>
              <span style={{ background: '#fef3c7', color: '#92400e', fontSize: '0.72rem', fontWeight: 'bold', padding: '2px 8px', borderRadius: '4px' }}>
                PROFESOR TITULAR
              </span>
            </div>
            <p style={{ color: '#64748b', fontSize: '0.85rem', margin: '4px 0 0 0' }}>
              Gestión académica de alumnos matriculados, evaluación con rúbrica y seguimiento de impacto
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button
            onClick={onOpenRegisterStudent}
            className="btn-emerald"
            style={{ padding: '8px 14px', fontSize: '0.82rem' }}
          >
            <UserPlus size={15} /> + Matricular Alumno
          </button>

          <button 
            onClick={onOpenAccountModal}
            className="btn-secondary"
            style={{ padding: '8px 14px', fontSize: '0.82rem' }}
          >
            👤 Mi Cuenta
          </button>

          <button 
            onClick={onOpenClassroom}
            className="btn-secondary"
            style={{ padding: '8px 14px', fontSize: '0.82rem' }}
          >
            📚 Ver Aula Virtual
          </button>

          <button 
            onClick={onLogout}
            style={{
              background: '#fef2f2',
              border: '1px solid #fecaca',
              color: '#dc2626',
              padding: '8px 14px',
              borderRadius: '8px',
              fontWeight: 'bold',
              fontSize: '0.82rem',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              cursor: 'pointer'
            }}
          >
            <LogOut size={14} /> Salir
          </button>
        </div>
      </div>

      {/* KPI Overview Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '24px' }}>
        <div className="glass-card" style={{ padding: '18px', borderLeft: '4px solid #0284c7' }}>
          <div style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 'bold' }}>Alumnos en Curso</div>
          <div style={{ fontSize: '2rem', fontWeight: '800', color: '#0284c7', margin: '4px 0' }}>{studentsList.length}</div>
          <div style={{ fontSize: '0.75rem', color: '#16a34a' }}>Matriculados activos</div>
        </div>

        <div className="glass-card" style={{ padding: '18px', borderLeft: '4px solid #dc2626' }}>
          <div style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 'bold' }}>Por Calificar</div>
          <div style={{ fontSize: '2rem', fontWeight: '800', color: '#dc2626', margin: '4px 0' }}>{pendingList.length}</div>
          <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Entregas pendientes</div>
        </div>

        <div className="glass-card" style={{ padding: '18px', borderLeft: '4px solid #16a34a' }}>
          <div style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 'bold' }}>Promedio Vigesimal</div>
          <div style={{ fontSize: '2rem', fontWeight: '800', color: '#16a34a', margin: '4px 0' }}>
            {overview.average_grade ? `${overview.average_grade} / 20` : '19.5 / 20'}
          </div>
          <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Rúbrica de 4 criterios</div>
        </div>

        <div className="glass-card" style={{ padding: '18px', borderLeft: '4px solid #d97706' }}>
          <div style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 'bold' }}>Ahorro Promedio</div>
          <div style={{ fontSize: '2rem', fontWeight: '800', color: '#d97706', margin: '4px 0' }}>
            {roi.avg_savings_pct ? `${roi.avg_savings_pct}%` : '74.5%'}
          </div>
          <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Medición Antes vs Después</div>
        </div>
      </div>

      {/* Pending Evaluations Queue */}
      <div className="glass-card" style={{ padding: '24px', marginBottom: '24px', borderLeft: '4px solid #dc2626' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div>
            <h2 style={{ fontSize: '1.25rem', color: '#0f172a', margin: 0 }}>
              Bandeja de Entregas por Calificar ({pendingList.length})
            </h2>
            <p style={{ fontSize: '0.82rem', color: '#64748b', margin: '2px 0 0 0' }}>
              Evalúa y retroalimenta las entregas de los estudiantes con la Rúbrica Oficial de 4 Criterios
            </p>
          </div>
        </div>

        {pendingList.length === 0 ? (
          <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', color: '#166534', padding: '16px', borderRadius: '8px', fontSize: '0.9rem' }}>
            ✓ ¡Excelente! No tienes entregas pendientes de calificación en este momento.
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
              <thead>
                <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0', textAlign: 'left' }}>
                  <th style={{ padding: '10px 12px' }}>Estudiante</th>
                  <th style={{ padding: '10px 12px' }}>Tarea / Práctica</th>
                  <th style={{ padding: '10px 12px' }}>Cargo y Área</th>
                  <th style={{ padding: '10px 12px' }}>Fecha Entrega</th>
                  <th style={{ padding: '10px 12px', textAlign: 'right' }}>Acción</th>
                </tr>
              </thead>
              <tbody>
                {pendingList.map((sub) => (
                  <tr key={sub.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '12px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <img src={sub.student_avatar || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150'} alt={sub.student_name} style={{ width: '28px', height: '28px', borderRadius: '50%', objectFit: 'cover' }} />
                        <strong style={{ color: '#0f172a' }}>{sub.student_name}</strong>
                      </div>
                    </td>
                    <td style={{ padding: '12px', color: '#334155' }}>
                      <strong>{sub.task_code}:</strong> {sub.task_title}
                    </td>
                    <td style={{ padding: '12px', color: '#64748b' }}>
                      {sub.participant_position || 'Administración'}
                    </td>
                    <td style={{ padding: '12px', color: '#64748b', fontSize: '0.8rem' }}>
                      {new Date(sub.submitted_at).toLocaleDateString('es-PE', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}
                    </td>
                    <td style={{ padding: '12px', textAlign: 'right' }}>
                      <button
                        onClick={() => setEvaluatingSubmission(sub)}
                        className="btn-primary"
                        style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                      >
                        Calificar con Rúbrica →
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
      <div className="glass-card" style={{ padding: '24px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div>
            <h2 style={{ fontSize: '1.25rem', color: '#0f172a', margin: 0 }}>
              Alumnos Inscritos en el Curso ({studentsList.length})
            </h2>
            <p style={{ fontSize: '0.82rem', color: '#64748b', margin: '2px 0 0 0' }}>
              Seguimiento personalizado de cada participante del programa
            </p>
          </div>
          <button
            onClick={onOpenRegisterStudent}
            className="btn-emerald"
            style={{ padding: '6px 12px', fontSize: '0.8rem' }}
          >
            + Matricular Alumno
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px' }}>
          {studentsList.map((st) => (
            <div key={st.id} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '14px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <img src={st.avatar} alt={st.name} style={{ width: '42px', height: '42px', borderRadius: '50%', objectFit: 'cover' }} />
              <div style={{ overflow: 'hidden', flex: 1 }}>
                <strong style={{ color: '#0f172a', fontSize: '0.9rem', display: 'block' }}>{st.name}</strong>
                <div style={{ fontSize: '0.78rem', color: '#dc2626', fontWeight: '500' }}>{st.job_title}</div>
                <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{st.department} • {st.email}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal de Calificación con Rúbrica */}
      {evaluatingSubmission && (
        <RubricEvaluationModal
          submission={evaluatingSubmission}
          onClose={() => setEvaluatingSubmission(null)}
          onEvaluated={handleEvaluationSuccess}
        />
      )}

    </div>
  );
}
