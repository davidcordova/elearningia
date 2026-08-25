import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Users, 
  Layers, 
  Award, 
  Activity, 
  Database, 
  UserPlus, 
  Trash2, 
  Edit, 
  CheckCircle, 
  Lock, 
  Settings, 
  RefreshCw,
  LogOut,
  UserCheck
} from 'lucide-react';
import { api } from '../services/api';

export default function AdminDashboard({ 
  currentUser, 
  onLogout, 
  onOpenAccountModal, 
  onOpenClassroom,
  usersList = [],
  onRefreshUsers
}) {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState(usersList);
  const [filterRole, setFilterRole] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Create User Form State
  const [isCreatingUser, setIsCreatingUser] = useState(false);
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserPassword, setNewUserPassword] = useState('secret123');
  const [newUserRole, setNewUserRole] = useState('student');
  const [newUserJobTitle, setNewUserJobTitle] = useState('Asistente Administrativo');
  const [newUserDepartment, setNewUserDepartment] = useState('Administración');

  useEffect(() => {
    loadAdminData();
  }, []);

  useEffect(() => {
    setUsers(usersList);
  }, [usersList]);

  const loadAdminData = async () => {
    try {
      setLoading(true);
      const [adminStats, allUsers] = await Promise.all([
        api.getAdminStats().catch(() => null),
        api.listUsers().catch(() => [])
      ]);
      setStats(adminStats);
      setUsers(allUsers);
    } catch (err) {
      console.error('Error loading admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    try {
      await api.createAdminUser({
        name: newUserName,
        email: newUserEmail,
        password: newUserPassword,
        role: newUserRole,
        job_title: newUserJobTitle,
        department: newUserDepartment,
        avatar: newUserRole === 'tutor' 
          ? 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150' 
          : newUserRole === 'admin' 
          ? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150' 
          : 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150'
      });

      alert(`✅ Usuario ${newUserName} creado exitosamente con rol ${newUserRole}.`);
      setIsCreatingUser(false);
      setNewUserName('');
      setNewUserEmail('');
      if (onRefreshUsers) onRefreshUsers();
      loadAdminData();
    } catch (err) {
      alert('Error creando usuario: ' + err.message);
    }
  };

  const handleDeleteUser = async (user) => {
    if (user.id === 1) {
      alert('No se puede eliminar el administrador principal.');
      return;
    }
    if (!window.confirm(`¿Estás seguro de eliminar permanentemente a ${user.name}?`)) {
      return;
    }
    try {
      await api.deleteAdminUser(user.id);
      alert(`Usuario ${user.name} eliminado.`);
      if (onRefreshUsers) onRefreshUsers();
      loadAdminData();
    } catch (err) {
      alert('Error al eliminar usuario: ' + err.message);
    }
  };

  const handleChangeRole = async (user, newRole) => {
    try {
      await api.updateAdminUser(user.id, {
        name: user.name,
        email: user.email,
        role: newRole,
        job_title: user.job_title,
        department: user.department,
        avatar: user.avatar
      });
      alert(`Rol de ${user.name} actualizado a ${newRole}.`);
      if (onRefreshUsers) onRefreshUsers();
      loadAdminData();
    } catch (err) {
      alert('Error cambiando rol: ' + err.message);
    }
  };

  const filteredUsers = users.filter(u => {
    const matchesRole = filterRole === 'all' || u.role === filterRole;
    const matchesSearch = u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (u.job_title && u.job_title.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesRole && matchesSearch;
  });

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', padding: '30px 40px' }}>
      
      {/* Top Admin Header */}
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
          <div style={{ background: '#dc2626', color: '#fff', padding: '10px', borderRadius: '12px' }}>
            <ShieldCheck size={26} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h1 style={{ fontSize: '1.5rem', color: '#0f172a', fontWeight: '800', margin: 0 }}>
                Panel de Administración General
              </h1>
              <span style={{ background: '#fee2e2', color: '#b91c1c', fontSize: '0.72rem', fontWeight: 'bold', padding: '2px 8px', borderRadius: '4px' }}>
                ADMINISTRADOR
              </span>
            </div>
            <p style={{ color: '#64748b', fontSize: '0.85rem', margin: '4px 0 0 0' }}>
              Gestión centralizada de la plataforma, roles de usuarios y auditoría del sistema
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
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

      {/* Global Platform KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '24px' }}>
        <div className="glass-card" style={{ padding: '18px', borderLeft: '4px solid #dc2626' }}>
          <div style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 'bold' }}>Total Usuarios</div>
          <div style={{ fontSize: '2rem', fontWeight: '800', color: '#0f172a', margin: '4px 0' }}>{users.length}</div>
          <div style={{ fontSize: '0.75rem', color: '#16a34a' }}>Estudiantes, Tutores y Admins</div>
        </div>

        <div className="glass-card" style={{ padding: '18px', borderLeft: '4px solid #0284c7' }}>
          <div style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 'bold' }}>Alumnos Matriculados</div>
          <div style={{ fontSize: '2rem', fontWeight: '800', color: '#0284c7', margin: '4px 0' }}>
            {users.filter(u => u.role === 'student').length}
          </div>
          <div style={{ fontSize: '0.75rem', color: '#64748b' }}>En curso activo 2026</div>
        </div>

        <div className="glass-card" style={{ padding: '18px', borderLeft: '4px solid #d97706' }}>
          <div style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 'bold' }}>Profesores / Tutores</div>
          <div style={{ fontSize: '2rem', fontWeight: '800', color: '#d97706', margin: '4px 0' }}>
            {users.filter(u => u.role === 'tutor').length}
          </div>
          <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Evaluadores con rúbrica</div>
        </div>

        <div className="glass-card" style={{ padding: '18px', borderLeft: '4px solid #16a34a' }}>
          <div style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 'bold' }}>Estado de Plataforma</div>
          <div style={{ fontSize: '1.2rem', fontWeight: '800', color: '#16a34a', margin: '8px 0 4px 0' }}>
            ✓ 100% Operacional
          </div>
          <div style={{ fontSize: '0.75rem', color: '#64748b' }}>MariaDB + Backend PHP</div>
        </div>
      </div>

      {/* User Management Section */}
      <div className="glass-card" style={{ padding: '24px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '20px' }}>
          <div>
            <h2 style={{ fontSize: '1.25rem', color: '#0f172a', margin: 0 }}>Gestión de Usuarios y Asignación de Roles</h2>
            <p style={{ fontSize: '0.82rem', color: '#64748b', margin: '2px 0 0 0' }}>Crea, edita o cambia roles entre Estudiante, Profesor y Administrador</p>
          </div>

          <button
            onClick={() => setIsCreatingUser(prev => !prev)}
            className="btn-primary"
            style={{ padding: '8px 16px', fontSize: '0.82rem' }}
          >
            <UserPlus size={15} /> {isCreatingUser ? 'Cerrar Formulario' : '+ Crear Nuevo Usuario'}
          </button>
        </div>

        {/* Create User Form Drawer */}
        {isCreatingUser && (
          <form onSubmit={handleCreateUser} style={{ background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '12px', padding: '20px', marginBottom: '20px' }}>
            <h3 style={{ fontSize: '0.95rem', color: '#0f172a', marginBottom: '12px' }}>Datos del Nuevo Usuario</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 'bold', color: '#334155', marginBottom: '4px' }}>Nombre Completo:</label>
                <input type="text" required value={newUserName} onChange={e => setNewUserName(e.target.value)} placeholder="Ej. Carlos Mendoza" style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 'bold', color: '#334155', marginBottom: '4px' }}>Correo Electrónico:</label>
                <input type="email" required value={newUserEmail} onChange={e => setNewUserEmail(e.target.value)} placeholder="correo@empresa.pe" style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 'bold', color: '#334155', marginBottom: '4px' }}>Rol en el Sistema:</label>
                <select value={newUserRole} onChange={e => setNewUserRole(e.target.value)} style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.85rem', background: '#fff' }}>
                  <option value="student">Estudiante (Alumno del Curso)</option>
                  <option value="tutor">Profesor / Tutor (Evaluador con Rúbrica)</option>
                  <option value="admin">Administrador (Gestión Total)</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 'bold', color: '#334155', marginBottom: '4px' }}>Cargo / Puesto:</label>
                <input type="text" value={newUserJobTitle} onChange={e => setNewUserJobTitle(e.target.value)} placeholder="Ej. Analista de Operaciones" style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 'bold', color: '#334155', marginBottom: '4px' }}>Departamento:</label>
                <input type="text" value={newUserDepartment} onChange={e => setNewUserDepartment(e.target.value)} placeholder="Ej. Facturación" style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 'bold', color: '#334155', marginBottom: '4px' }}>Contraseña:</label>
                <input type="password" required value={newUserPassword} onChange={e => setNewUserPassword(e.target.value)} style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }} />
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '14px' }}>
              <button type="button" onClick={() => setIsCreatingUser(false)} className="btn-secondary" style={{ fontSize: '0.8rem' }}>
                Cancelar
              </button>
              <button type="submit" className="btn-emerald" style={{ fontSize: '0.8rem' }}>
                Guardar y Crear Usuario
              </button>
            </div>
          </form>
        )}

        {/* Filters and Search Bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
          <div style={{ display: 'flex', gap: '6px' }}>
            {['all', 'student', 'tutor', 'admin'].map(r => (
              <button
                key={r}
                onClick={() => setFilterRole(r)}
                style={{
                  padding: '6px 12px',
                  borderRadius: '6px',
                  fontSize: '0.78rem',
                  fontWeight: '600',
                  background: filterRole === r ? '#dc2626' : '#ffffff',
                  border: filterRole === r ? '1px solid #b91c1c' : '1px solid #cbd5e1',
                  color: filterRole === r ? '#fff' : '#475569',
                  cursor: 'pointer'
                }}
              >
                {r === 'all' ? 'Todos los Usuarios' : r === 'student' ? 'Estudiantes' : r === 'tutor' ? 'Profesores' : 'Administradores'}
              </button>
            ))}
          </div>

          <input
            type="text"
            placeholder="Buscar por nombre, correo o cargo..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.82rem', width: '260px' }}
          />
        </div>

        {/* Users Table */}
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.86rem' }}>
            <thead>
              <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0', textAlign: 'left' }}>
                <th style={{ padding: '10px 12px' }}>Usuario</th>
                <th style={{ padding: '10px 12px' }}>Correo Electrónico</th>
                <th style={{ padding: '10px 12px' }}>Cargo / Departamento</th>
                <th style={{ padding: '10px 12px' }}>Rol Actual</th>
                <th style={{ padding: '10px 12px', textAlign: 'right' }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((u) => (
                <tr key={u.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <img src={u.avatar} alt={u.name} style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover' }} />
                      <div>
                        <strong style={{ color: '#0f172a', display: 'block' }}>{u.name}</strong>
                        <span style={{ fontSize: '0.72rem', color: '#64748b' }}>ID: #{u.id}</span>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '12px', color: '#475569' }}>{u.email}</td>
                  <td style={{ padding: '12px', color: '#475569' }}>
                    <div>{u.job_title || 'N/A'}</div>
                    <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>{u.department || 'N/A'}</div>
                  </td>
                  <td style={{ padding: '12px' }}>
                    <select
                      value={u.role}
                      onChange={(e) => handleChangeRole(u, e.target.value)}
                      style={{
                        padding: '4px 8px',
                        borderRadius: '6px',
                        fontSize: '0.78rem',
                        fontWeight: 'bold',
                        background: u.role === 'admin' ? '#fee2e2' : u.role === 'tutor' ? '#fef3c7' : '#f0fdf4',
                        color: u.role === 'admin' ? '#991b1b' : u.role === 'tutor' ? '#92400e' : '#166534',
                        border: '1px solid #cbd5e1'
                      }}
                    >
                      <option value="student">Estudiante</option>
                      <option value="tutor">Profesor</option>
                      <option value="admin">Administrador</option>
                    </select>
                  </td>
                  <td style={{ padding: '12px', textAlign: 'right' }}>
                    {u.id !== 1 && (
                      <button
                        onClick={() => handleDeleteUser(u)}
                        style={{
                          background: '#fef2f2',
                          border: '1px solid #fecaca',
                          color: '#dc2626',
                          padding: '4px 8px',
                          borderRadius: '6px',
                          cursor: 'pointer'
                        }}
                        title="Eliminar usuario"
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>

    </div>
  );
}
