import React, { useState } from 'react';
import axios from 'axios';
import { ShieldCheck, User, GraduationCap, Eye, EyeOff, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { mapError } from '../translations';

const API_URL = 'http://localhost:5000/api';

export default function Auth({ role, setToken, setUser, t, lang }) {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const endpoint = isLogin ? '/login' : '/register';
    const payload = { username, password, role };

    try {
      const res = await axios.post(`${API_URL}${endpoint}`, payload);
      sessionStorage.setItem('token', res.data.token);
      setToken(res.data.token);
      setUser(res.data.user);
      navigate('/dashboard');
    } catch (err) {
      const msg = err.response?.data?.message || 'Tizimga kirishda xatolik yuz berdi';
      setError(mapError(msg, lang));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container fade-in">
      <div className="glass-card" style={{ width: '100%', maxWidth: '450px', padding: '3rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={{ width: '64px', height: '64px', background: 'rgba(124, 58, 237, 0.1)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
            {role === 'admin' ? <ShieldCheck size={32} color="var(--danger)" /> : role === 'teacher' ? <User size={32} color="var(--primary)" /> : <GraduationCap size={32} color="var(--secondary)" />}
          </div>
          <h2 style={{ fontSize: '2rem', fontWeight: '700' }}>{isLogin ? t('authLoginTitle') : t('authRegisterTitle')}</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>{t('authSubtitle')}</p>
        </div>

        <form onSubmit={handleAuth}>
          <div className="form-group">
            <label>{t('authUsernameLabel')}</label>
            <input type="text" className="form-input" placeholder={t('authUsernamePlace')} value={username} onChange={(e) => setUsername(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>{t('authPasswordLabel')}</label>
            <div style={{ position: 'relative' }}>
              <input type={showPassword ? "text" : "password"} className="form-input" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required />
              <button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {error && <div style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', padding: '0.8rem', borderRadius: '8px', color: '#ff5252', fontSize: '0.9rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShieldCheck size={16} /> {error}
          </div>}

          <button type="submit" className="btn" disabled={loading}>
            {loading ? <Loader2 className="animate-spin" style={{ margin: '0 auto' }} /> : (isLogin ? t('authLoginBtn') : t('authRegisterBtn'))}
          </button>
        </form>

        <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <button className="btn-link" onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? t('authCreateAccount') : t('authExistingAccount')}
          </button>
          <button className="btn-link" onClick={() => navigate('/')} style={{ color: 'var(--text-muted)' }}>
            {t('authGoBack')}
          </button>
        </div>
      </div>
    </div>
  );
}
