import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, Mail, Lock, User, ArrowRight } from 'lucide-react';

const AuthFlow = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate network request for mock authentication
    setTimeout(() => {
      setIsLoading(false);
      // Save session locally to simulate persistent login
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('userName', formData.name || 'Citizen');
      onLogin();
    }, 1500);
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setFormData({ name: '', email: '', password: '' });
  };

  return (
    <motion.div 
      key="auth-flow"
      initial={{ opacity: 0, scale: 0.95, y: 20 }} 
      animate={{ opacity: 1, scale: 1, y: 0 }} 
      exit={{ opacity: 0, scale: 0.95, y: -20 }}
      className="wizard-card"
      style={{ maxWidth: '450px' }}
      role="region"
      aria-label={isLogin ? "Sign In Form" : "Sign Up Form"}
    >
      <div className="center-text">
        <ShieldAlert size={56} className="hero-icon" aria-hidden="true" />
        <h2 className="wizard-title" style={{ marginBottom: '0.5rem' }}>
          {isLogin ? 'Welcome Back' : 'Create Account'}
        </h2>
        <p className="wizard-subtitle" style={{ marginBottom: '2rem', fontSize: '0.95rem' }}>
          {isLogin ? 'Sign in to access your Election Assistant' : 'Join us to get personalized election guidance'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flow-form-group">
        <AnimatePresence mode="wait">
          {!isLogin && (
            <motion.div 
              key="name-field"
              initial={{ opacity: 0, height: 0, marginBottom: 0 }}
              animate={{ opacity: 1, height: 'auto', marginBottom: '0.5rem' }}
              exit={{ opacity: 0, height: 0, marginBottom: 0 }}
              className="form-group"
              style={{ overflow: 'hidden' }}
            >
              <label htmlFor="auth-name">Full Name</label>
              <div style={{ position: 'relative' }}>
                <User size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input 
                  id="auth-name" 
                  type="text" 
                  className="input-field focus-ring" 
                  style={{ paddingLeft: '2.5rem' }}
                  placeholder="John Doe" 
                  required={!isLogin}
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="form-group">
          <label htmlFor="auth-email">Email Address</label>
          <div style={{ position: 'relative' }}>
            <Mail size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input 
              id="auth-email" 
              type="email" 
              className="input-field focus-ring" 
              style={{ paddingLeft: '2.5rem' }}
              placeholder="citizen@india.com" 
              required
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="auth-password">Password</label>
          <div style={{ position: 'relative' }}>
            <Lock size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input 
              id="auth-password" 
              type="password" 
              className="input-field focus-ring" 
              style={{ paddingLeft: '2.5rem' }}
              placeholder="••••••••" 
              required
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
          </div>
        </div>

        <button 
          type="submit" 
          className="btn btn-primary full-width focus-ring" 
          style={{ marginTop: '1rem', display: 'flex', justifyContent: 'center' }}
          disabled={isLoading}
          aria-busy={isLoading}
        >
          {isLoading ? (
            <span className="loading-pulse">Authenticating...</span>
          ) : (
            <>
              {isLogin ? 'Sign In' : 'Sign Up'} 
              <ArrowRight size={18} className="icon-right" aria-hidden="true" />
            </>
          )}
        </button>
      </form>

      <div className="center-text" style={{ marginTop: '2rem' }}>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          {isLogin ? "Don't have an account?" : "Already have an account?"}
        </p>
        <button 
          type="button" 
          className="btn-outline focus-ring" 
          style={{ marginTop: '0.5rem', padding: '0.5rem 1rem', fontSize: '0.9rem', border: 'none', background: 'transparent', textDecoration: 'underline' }}
          onClick={toggleMode}
        >
          {isLogin ? 'Create an account' : 'Sign in instead'}
        </button>
      </div>
    </motion.div>
  );
};

export default AuthFlow;
