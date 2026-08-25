import React, { useState, useEffect } from 'react';
import LandingPage from './views/LandingPage';
import CourseClassroom from './views/CourseClassroom';
import TutorDashboard from './views/TutorDashboard';
import AdminDashboard from './views/AdminDashboard';
import AuthModal from './components/AuthModal';
import AccountModal from './components/AccountModal';
import { api } from './services/api';
import { Sparkles, LogIn, UserPlus, Shield, GraduationCap, LayoutDashboard, User, LogOut } from 'lucide-react';

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [usersList, setUsersList] = useState([]);
  const [activeView, setActiveView] = useState('landing'); // 'landing' | 'student' | 'tutor' | 'admin'
  const [loading, setLoading] = useState(true);

  // Modals
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState('login'); // 'login' | 'register'
  const [isAccountModalOpen, setIsAccountModalOpen] = useState(false);

  useEffect(() => {
    initApp();
  }, []);

  const initApp = async () => {
    try {
      setLoading(true);
      const [user, allUsers] = await Promise.all([
        api.getCurrentUser().catch(() => null),
        api.listUsers().catch(() => [])
      ]);

      setUsersList(allUsers);
      if (user) {
        setCurrentUser(user);
        // By default, start on landing page so visitors can see the course features and benefits
        setActiveView('landing');
      } else if (allUsers.length > 0) {
        setCurrentUser(allUsers[0]);
        setActiveView('landing');
      }
    } catch (err) {
      console.error('Error initializing app:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAuthModal = (mode = 'login') => {
    setAuthModalMode(mode);
    setIsAuthModalOpen(true);
  };

  const handleAuthSuccess = async (user) => {
    setCurrentUser(user);
    const updatedUsers = await api.listUsers().catch(() => []);
    setUsersList(updatedUsers);

    // Route to appropriate view based on role
    if (user.role === 'admin') {
      setActiveView('admin');
    } else if (user.role === 'tutor') {
      setActiveView('tutor');
    } else {
      setActiveView('student');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    api.logout();
    if (usersList.length > 0) {
      setCurrentUser(usersList[0]);
    }
    setActiveView('landing');
    alert('Has cerrado sesión correctamente.');
  };

  const handleSwitchUser = async (userId) => {
    try {
      const switched = await api.switchUser(userId);
      const user = switched.user || switched;
      setCurrentUser(user);
      if (user.role === 'admin') {
        setActiveView('admin');
      } else if (user.role === 'tutor') {
        setActiveView('tutor');
      } else {
        setActiveView('student');
      }
    } catch (err) {
      alert('Error cambiando usuario: ' + err.message);
    }
  };

  const handleProfileUpdated = (updatedUser) => {
    setCurrentUser(updatedUser);
    api.listUsers().then(setUsersList).catch(() => {});
  };

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#f8fafc',
        color: '#dc2626',
        fontSize: '1.2rem',
        fontFamily: 'Outfit, sans-serif',
        fontWeight: 'bold'
      }}>
        Iniciando Plataforma E-Learning • IA para la Gestión Administrativa...
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#f8fafc' }}>
      
      {/* ==================== TOP NAVIGATION BAR (FOR LANDING) ==================== */}
      {activeView === 'landing' && (
        <header style={{
          background: '#ffffff',
          borderBottom: '1px solid #e2e8f0',
          padding: '0 30px',
          height: '70px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          position: 'sticky',
          top: 0,
          zIndex: 100,
          boxShadow: '0 2px 10px rgba(0,0,0,0.03)'
        }}>
          {/* Brand Logo */}
          <div 
            onClick={() => setActiveView('landing')}
            style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}
          >
            <div style={{
              background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)',
              color: '#fff',
              padding: '8px 10px',
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Sparkles size={18} />
            </div>
            <div>
              <div style={{ fontWeight: '800', fontSize: '1.05rem', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '6px' }}>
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

          {/* Direct Role Portal Buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button
              onClick={() => setActiveView('student')}
              className="btn-primary"
              style={{ padding: '8px 16px', fontSize: '0.82rem' }}
            >
              <LayoutDashboard size={15} /> Entrar como Alumno
            </button>

            <button
              onClick={() => setActiveView('tutor')}
              style={{
                background: '#fef3c7',
                border: '1px solid #fde68a',
                color: '#92400e',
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
              <GraduationCap size={15} /> Portal Profesor
            </button>

            <button
              onClick={() => setActiveView('admin')}
              style={{
                background: '#f1f5f9',
                border: '1px solid #cbd5e1',
                color: '#334155',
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
              <Shield size={15} /> Administración
            </button>

            <div style={{ width: '1px', height: '24px', background: '#e2e8f0', margin: '0 4px' }}></div>

            <button
              onClick={() => handleOpenAuthModal('login')}
              className="btn-secondary"
              style={{ padding: '8px 14px', fontSize: '0.82rem' }}
            >
              <LogIn size={15} color="#dc2626" /> Iniciar Sesión
            </button>

            <button
              onClick={() => handleOpenAuthModal('register')}
              className="btn-emerald"
              style={{ padding: '8px 16px', fontSize: '0.82rem' }}
            >
              <UserPlus size={15} /> Registrarse
            </button>
          </div>
        </header>
      )}

      {/* ==================== VIEW 1: PUBLIC LANDING PAGE ==================== */}
      {activeView === 'landing' && (
        <main style={{ flex: 1 }}>
          <LandingPage
            onNavigate={(view) => {
              setActiveView(view);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            currentUser={currentUser}
            onOpenAuthModal={handleOpenAuthModal}
          />
        </main>
      )}

      {/* ==================== VIEW 2: STUDENT CLASSROOM (AULA VIRTUAL) ==================== */}
      {activeView === 'student' && (
        <CourseClassroom
          currentUser={currentUser}
          usersList={usersList}
          onSwitchUser={handleSwitchUser}
          onOpenAuthModal={handleOpenAuthModal}
          onOpenAccountModal={() => setIsAccountModalOpen(true)}
          onNavigateHome={() => setActiveView('landing')}
          onLogout={handleLogout}
        />
      )}

      {/* ==================== VIEW 3: TUTOR / PROFESSOR DASHBOARD ==================== */}
      {activeView === 'tutor' && (
        <TutorDashboard
          currentUser={currentUser}
          onLogout={handleLogout}
          onOpenAccountModal={() => setIsAccountModalOpen(true)}
          onOpenClassroom={() => setActiveView('student')}
          onOpenRegisterStudent={() => handleOpenAuthModal('register')}
        />
      )}

      {/* ==================== VIEW 4: ADMIN DASHBOARD ==================== */}
      {activeView === 'admin' && (
        <AdminDashboard
          currentUser={currentUser}
          onLogout={handleLogout}
          onOpenAccountModal={() => setIsAccountModalOpen(true)}
          onOpenClassroom={() => setActiveView('student')}
          usersList={usersList}
          onRefreshUsers={() => api.listUsers().then(setUsersList)}
        />
      )}

      {/* ==================== AUTH MODAL (LOGIN / REGISTER) ==================== */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        initialMode={authModalMode}
        onAuthSuccess={handleAuthSuccess}
        usersList={usersList}
      />

      {/* ==================== ACCOUNT MANAGEMENT MODAL ==================== */}
      <AccountModal
        isOpen={isAccountModalOpen}
        onClose={() => setIsAccountModalOpen(false)}
        currentUser={currentUser}
        onProfileUpdated={handleProfileUpdated}
      />

    </div>
  );
}
