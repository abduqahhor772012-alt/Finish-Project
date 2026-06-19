import React from 'react';
import { ShieldCheck, BrainCircuit, User, GraduationCap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function RoleSelect({ setRole, t }) {
  const navigate = useNavigate();

  const handleRoleSelect = (selectedRole) => {
    setRole(selectedRole);
    navigate('/auth');
  };

  return (
    <div className="container fade-in" style={{ position: 'relative' }}>
      <button onClick={() => handleRoleSelect('admin')} className="admin-top-btn" title={t('adminLoginTooltip')}>
        <ShieldCheck size={20} />
      </button>

      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <BrainCircuit size={64} color="var(--primary)" style={{ margin: '0 auto 1rem', filter: 'drop-shadow(0 0 20px rgba(124, 58, 237, 0.5))' }} />
        <h1 className="main-title">
          NEXUS LMS
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', marginTop: '0.5rem' }}>{t('welcomeLms')}</p>
      </div>
      
      <div className="role-grid">
        <div className="glass-card role-card teacher" onClick={() => handleRoleSelect('teacher')}>
          <div className="role-icon"><User size={40} color="var(--primary)" /></div>
          <div>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{t('teacherPanel')}</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{t('teacherPanelDesc')}</p>
          </div>
        </div>

        <div className="glass-card role-card student" onClick={() => handleRoleSelect('student')}>
          <div className="role-icon"><GraduationCap size={40} color="var(--secondary)" /></div>
          <div>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{t('studentPanel')}</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{t('studentPanelDesc')}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
