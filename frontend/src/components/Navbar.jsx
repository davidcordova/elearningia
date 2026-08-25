import React, { useState } from 'react';
import { 
  Sparkles, 
  BookOpen, 
  Terminal, 
  FileCheck, 
  GraduationCap, 
  ChevronDown,
  LayoutDashboard,
  Check,
  LogIn,
  UserPlus,
  LogOut,
  User,
  Shield,
  Home
} from 'lucide-react';

export default function Navbar({ 
  activeTab, 
  setActiveTab, 
  currentUser, 
  usersList, 
  onSwitchUser, 
  onOpenAuthModal,
  onLogout 
}) {
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <header className="glass-header">
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '72px' }}>
        
        {/* Brand Logo */}
        <div 
          onClick={() => setActiveTab('landing')}
          style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}
        >
          <div style={{
            background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)',
            padding: '9px',
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(220, 38, 38, 0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Sparkles size={20} color="#ffffff" />
          </div>
          <div>
            <div style={{ fontWeight: '800', fontSize: '1.05rem', letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', gap: '6px', color: '#0f172a' }}>
              <span>IA Gestión Administrativa</span>
              <span style={{ 
                fontSize: '0.68rem', 
                background: '#fee2e2', 
                color: '#b91c1c', 
                padding: '2px 7px', 
                borderRadius: '4px',
                fontWeight: 'bold'
              }}>
                2026
              </span>
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>
              Marketing Alterno Perú • 20 Horas
            </div>
          </div>
        </div>

        {/* Organized Main Navigation Menu */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <button
            onClick={() => setActiveTab('landing')}
            className={activeTab === 'landing' ? 'btn-primary' : 'btn-secondary'}
            style={{ padding: '8px 12px', fontSize: '0.82rem' }}
          >
            <Home size={15} /> Inicio
          </button>

          <button
            onClick={() => setActiveTab('student')}
            className={activeTab === 'student' ? 'btn-primary' : 'btn-secondary'}
            style={{ padding: '8px 12px', fontSize: '0.82rem' }}
          >
            <LayoutDashboard size={15} /> Mi Aula Virtual
          </button>

          <button
            onClick={() => setActiveTab('playground')}
            className={activeTab === 'playground' ? 'btn-primary' : 'btn-secondary'}
            style={{ padding: '8px 12px', fontSize: '0.82rem' }}
          >
            <Terminal size={15} /> Laboratorio IA
          </button>

          <button
            onClick={() => setActiveTab('practices')}
            className={activeTab === 'practices' ? 'btn-primary' : 'btn-secondary'}
            style={{ padding: '8px 12px', fontSize: '0.82rem' }}
          >
            <FileCheck size={15} /> Prácticas & Reto
          </button>

          <button
            onClick={() => setActiveTab('tutor')}
            className={activeTab === 'tutor' ? 'btn-primary' : 'btn-secondary'}
            style={{ 
              padding: '8px 12px', 
              fontSize: '0.82rem',
              color: activeTab === 'tutor' ? '#ffffff' : '#b91c1c',
              border: activeTab === 'tutor' ? 'none' : '1px solid #fecaca'
            }}
          >
            <GraduationCap size={15} /> Panel Tutor
          </button>
        </nav>

        {/* User Auth Section & Dropdown Menu */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          
          {/* Quick Register / Login Action buttons */}
          <button
            onClick={() => onOpenAuthModal('register')}
            style={{
              background: '#fef2f2',
              border: '1px solid #fca5a5',
              color: '#b91c1c',
              padding: '7px 12px',
              borderRadius: '8px',
              fontWeight: '600',
              fontSize: '0.78rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              cursor: 'pointer'
            }}
            title="Registrar a un nuevo estudiante en el curso"
          >
            <UserPlus size={14} /> Registrar Alumno
          </button>

          {/* Active User Pill / Menu Trigger */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: '#ffffff',
                border: '1px solid var(--border-subtle)',
                padding: '5px 12px',
                borderRadius: '30px',
                color: '#0f172a',
                boxShadow: '0 2px 6px rgba(0,0,0,0.03)',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              <img 
                src={currentUser?.avatar || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150'} 
                alt={currentUser?.name}
                style={{ width: '28px', height: '28px', borderRadius: '50%', objectFit: 'cover' }}
              />
              <div style={{ textAlign: 'left', lineHeight: 1.1 }}>
                <div style={{ fontSize: '0.78rem', fontWeight: 'bold', maxWidth: '120px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {currentUser?.name || 'Mi Cuenta'}
                </div>
                <div style={{ fontSize: '0.65rem', color: currentUser?.role === 'tutor' ? '#b45309' : currentUser?.role === 'admin' ? '#dc2626' : '#0284c7', textTransform: 'capitalize', fontWeight: '600' }}>
                  {currentUser?.role === 'student' ? 'Estudiante' : currentUser?.role === 'tutor' ? 'Tutor' : 'Admin'}
                </div>
              </div>
              <ChevronDown size={14} color="#64748b" />
            </button>

            {/* Dropdown Menu */}
            {showUserMenu && (
              <div style={{
                position: 'absolute',
                right: 0,
                top: '46px',
                width: '310px',
                background: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '14px',
                padding: '12px',
                boxShadow: '0 20px 40px rgba(0,0,0,0.12)',
                zIndex: 100
              }}>
                {/* Active user header box */}
                <div style={{
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '10px',
                  padding: '10px 12px',
                  marginBottom: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}>
                  <img 
                    src={currentUser?.avatar} 
                    alt={currentUser?.name} 
                    style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover' }}
                  />
                  <div style={{ overflow: 'hidden' }}>
                    <div style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#0f172a' }}>{currentUser?.name}</div>
                    <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{currentUser?.job_title}</div>
                    <div style={{ fontSize: '0.68rem', color: '#dc2626', fontWeight: '600' }}>{currentUser?.email}</div>
                  </div>
                </div>

                {/* Account Actions */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '10px' }}>
                  <button
                    onClick={() => {
                      onOpenAuthModal('login');
                      setShowUserMenu(false);
                    }}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      padding: '8px 10px',
                      borderRadius: '8px',
                      background: '#ffffff',
                      border: 'none',
                      fontSize: '0.8rem',
                      color: '#334155',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      cursor: 'pointer'
                    }}
                  >
                    <LogIn size={14} color="#dc2626" /> Iniciar Sesión con Otra Cuenta
                  </button>

                  <button
                    onClick={() => {
                      onOpenAuthModal('register');
                      setShowUserMenu(false);
                    }}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      padding: '8px 10px',
                      borderRadius: '8px',
                      background: '#ffffff',
                      border: 'none',
                      fontSize: '0.8rem',
                      color: '#334155',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      cursor: 'pointer'
                    }}
                  >
                    <UserPlus size={14} color="#16a34a" /> Registrar Nuevo Alumno
                  </button>
                </div>

                {/* Demo Quick Switcher List */}
                <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '8px', marginBottom: '8px' }}>
                  <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: '#64748b', padding: '4px 8px', fontWeight: 'bold', letterSpacing: '0.05em' }}>
                    Simular Usuario Demo (1-Click):
                  </div>

                  <div style={{ maxHeight: '180px', overflowY: 'auto' }}>
                    {usersList?.map((u) => {
                      const isCurrent = u.id === currentUser?.id;
                      return (
                        <button
                          key={u.id}
                          onClick={() => {
                            onSwitchUser(u.id);
                            setShowUserMenu(false);
                          }}
                          style={{
                            width: '100%',
                            textAlign: 'left',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            padding: '6px 8px',
                            borderRadius: '6px',
                            background: isCurrent ? '#fee2e2' : 'transparent',
                            color: isCurrent ? '#991b1b' : '#334155',
                            border: 'none',
                            cursor: 'pointer',
                            transition: 'background 0.1s'
                          }}
                        >
                          <img 
                            src={u.avatar} 
                            alt={u.name}
                            style={{ width: '24px', height: '24px', borderRadius: '50%', objectFit: 'cover' }}
                          />
                          <div style={{ flex: 1, overflow: 'hidden' }}>
                            <div style={{ fontSize: '0.75rem', fontWeight: 'bold', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
                              {u.name}
                            </div>
                            <div style={{ fontSize: '0.65rem', color: u.role === 'student' ? '#0284c7' : u.role === 'tutor' ? '#b45309' : '#dc2626' }}>
                              {u.job_title}
                            </div>
                          </div>
                          {isCurrent && <Check size={14} color="#dc2626" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Logout Button */}
                <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '8px' }}>
                  <button
                    onClick={() => {
                      onLogout();
                      setShowUserMenu(false);
                    }}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      padding: '8px 10px',
                      borderRadius: '8px',
                      background: '#fef2f2',
                      border: '1px solid #fecaca',
                      fontSize: '0.78rem',
                      color: '#b91c1c',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      cursor: 'pointer',
                      fontWeight: '600'
                    }}
                  >
                    <LogOut size={14} /> Cerrar Sesión
                  </button>
                </div>

              </div>
            )}
          </div>

        </div>

      </div>
    </header>
  );
}
