import React, { useState, Suspense, lazy, useCallback, useMemo, useEffect } from 'react';
import { Settings, Search, FileText, HelpCircle, Bell, ArrowRight, UserCheck, ShieldAlert, BadgeInfo, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import GeminiAssistant from './components/GeminiAssistant';
import InteractiveBackground from './components/InteractiveBackground';
import { useLanguage } from './context/LanguageContext';
import './index.css';

const Timeline = lazy(() => import('./components/Timeline'));
const RegisterFlow = lazy(() => import('./flows/RegisterFlow'));
const StatusCheckFlow = lazy(() => import('./flows/StatusCheckFlow'));
const DocumentsFlow = lazy(() => import('./flows/DocumentsFlow'));
const ReminderFlow = lazy(() => import('./flows/ReminderFlow'));
const AuthFlow = lazy(() => import('./flows/AuthFlow'));

const SuspenseFallback = () => (
  <div className="wizard-card center-text" style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '300px'}} role="status" aria-label="Loading content">
    <Loader2 size={48} className="loading-pulse" style={{marginBottom: '1rem'}} />
    <p>Loading module...</p>
  </div>
);

function App() {
  const initialAuthState = localStorage.getItem('isAuthenticated') === 'true' ? 'WELCOME' : 'AUTH';
  const [appState, setAppState] = useState(initialAuthState); 
  const [formData, setFormData] = useState({ age: '', location: '', citizen: 'no', status: 'unregistered' });
  
  const { language, setLanguage, t } = useLanguage();

  const CARDS = useMemo(() => [
    { id: 'FLOW_1', title: t('registerToVote'), icon: <UserCheck size={32} className="card-icon" aria-hidden="true"/> },
    { id: 'FLOW_2', title: t('checkStatus'), icon: <Search size={32} className="card-icon" aria-hidden="true"/> },
    { id: 'FLOW_3', title: t('votingProcess'), icon: <Settings size={32} className="card-icon" aria-hidden="true"/> },
    { id: 'FLOW_4', title: t('documentsRequired'), icon: <FileText size={32} className="card-icon" aria-hidden="true"/> },
    { id: 'FLOW_FAQ', title: t('faqs'), icon: <HelpCircle size={32} className="card-icon" aria-hidden="true"/> },
    { id: 'FLOW_6', title: t('setReminder'), icon: <Bell size={32} className="card-icon" aria-hidden="true"/> },
  ], [t]);

  const handleFormSubmit = useCallback((e) => {
    e.preventDefault();
    if (parseInt(formData.age) >= 18 && formData.citizen === 'yes') {
      setAppState('DASHBOARD');
    } else {
      setAppState('INELIGIBLE');
    }
  }, [formData]);

  const handleNavigate = useCallback((targetState) => {
    setAppState(targetState);
  }, []);

  const handleLogout = useCallback(() => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userName');
    setAppState('AUTH');
  }, []);

  const handleFlowNavigation = useCallback((id) => {
    if (id === 'FLOW_FAQ') {
      document.getElementById('fab-btn')?.click();
    } else {
      setAppState(id);
    }
  }, []);
  
  const renderContent = () => {
    switch (appState) {
      case 'AUTH':
        return <AuthFlow key="auth" onLogin={() => setAppState('WELCOME')} />;
        
      case 'WELCOME':
        const userName = localStorage.getItem('userName') || 'Citizen';
        return (
          <motion.div 
            key="welcome"
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }} 
            exit={{ opacity: 0, y: -20 }}
            className="wizard-card center-text"
          >
             <ShieldAlert size={64} className="hero-icon" aria-hidden="true" />
             <h2 className="wizard-title">{t('welcome')}, {userName}!</h2>
             <p className="wizard-subtitle">{t('guideSubtitle')}</p>
             <div style={{display: 'flex', gap: '1rem', justifyContent: 'center'}}>
               <button className="btn btn-primary focus-ring" onClick={() => setAppState('FORM')}>
                 {t('getStarted')} <ArrowRight size={18} className="icon-right" aria-hidden="true"/>
               </button>
               <button className="btn btn-secondary focus-ring" onClick={handleLogout}>
                 {t('logOut')}
               </button>
             </div>
          </motion.div>
        );
        
      case 'FORM':
        const indianStates = [
          "Andaman and Nicobar Islands", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar",
          "Chandigarh", "Chhattisgarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi",
          "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand",
          "Karnataka", "Kerala", "Ladakh", "Lakshadweep", "Madhya Pradesh", "Maharashtra",
          "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Puducherry", "Punjab",
          "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh",
          "Uttarakhand", "West Bengal"
        ];
        
        return (
          <motion.div 
            key="form"
            initial={{ opacity: 0, x: 50 }} 
            animate={{ opacity: 1, x: 0 }} 
            exit={{ opacity: 0, x: -50 }}
            className="wizard-card"
          >
             <h2 className="wizard-title center-text">{t('eligibilityCheck')}</h2>
             <form onSubmit={handleFormSubmit} className="flow-form-group">
               <div className="form-group">
                 <label htmlFor="age-input">{t('age')}</label>
                 <input id="age-input" type="number" required value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})} className="input-field focus-ring" placeholder={t('enterAge')} min="1"/>
               </div>
               <div className="form-group">
                 <label htmlFor="citizen-input">{t('indianCitizen')}</label>
                 <select id="citizen-input" value={formData.citizen} onChange={e => setFormData({...formData, citizen: e.target.value})} className="input-field focus-ring">
                   <option value="yes">{t('yes')}</option>
                   <option value="no">{t('no')}</option>
                 </select>
               </div>
               <div className="form-group">
                 <label htmlFor="location-input">{t('location')}</label>
                 <select id="location-input" required value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} className="input-field focus-ring">
                   <option value="" disabled>{t('selectState')}</option>
                   {indianStates.map(state => (
                     <option key={state} value={state}>{state}</option>
                   ))}
                 </select>
               </div>
               <div className="form-group">
                 <label htmlFor="language-input">{t('preferredLang')}</label>
                 <select id="language-input" value={language} onChange={e => setLanguage(e.target.value)} className="input-field focus-ring">
                   <option value="English">English</option>
                   <option value="Hindi">Hindi</option>
                   <option value="Marathi">Marathi</option>
                   <option value="Tamil">Tamil</option>
                   <option value="Telugu">Telugu</option>
                   <option value="Bengali">Bengali</option>
                 </select>
               </div>
               <button type="submit" className="btn btn-primary full-width focus-ring" style={{marginTop: '1rem'}}>{t('checkEligibility')}</button>
             </form>
          </motion.div>
        );
        
      case 'INELIGIBLE':
        return (
           <motion.div 
             key="ineligible"
             initial={{ opacity: 0, scale: 0.9 }} 
             animate={{ opacity: 1, scale: 1 }} 
             className="wizard-card center-text error-card"
             role="alert"
           >
             <BadgeInfo size={64} className="error-icon" aria-hidden="true" />
             <h2 className="error-title">{t('notEligible')}</h2>
             <p className="error-subtitle">{t('ineligibleDesc')}</p>
             <div className="error-info-box">
                {t('nextElections')}
             </div>
             <button className="btn btn-outline full-width focus-ring" style={{marginTop: '1.5rem'}} onClick={() => setAppState('WELCOME')}>{t('endSession')}</button>
           </motion.div>
        );

      case 'DASHBOARD':
        return (
          <motion.div 
            key="dashboard"
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="dashboard-container"
            component="main"
          >
             <header className="dashboard-header">
               <h2 className="dashboard-title">{t('dashboardTitle')}</h2>
               <p className="dashboard-subtitle">{t('basedOnLocation')}: <strong>{formData.location}</strong></p>
             </header>
             <section className="dashboard-grid" aria-label="Available election services">
                {CARDS.map((card, idx) => (
                   <motion.button 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    key={card.id} 
                    className="dashboard-card focus-ring"
                    onClick={() => handleFlowNavigation(card.id)}
                    aria-label={`Open ${card.title}`}
                  >
                     {card.icon}
                     <span className="card-text">{card.title}</span>
                  </motion.button>
                ))}
             </section>
             <footer style={{textAlign: 'center', marginTop: '3rem'}}>
              <button className="btn btn-secondary focus-ring" onClick={() => setAppState('WELCOME')}>{t('exitToStart')}</button>
             </footer>
          </motion.div>
        );

      case 'FLOW_1': return <RegisterFlow key="flow1" onHome={() => setAppState('DASHBOARD')} />;
      case 'FLOW_2': return <StatusCheckFlow key="flow2" onHome={() => setAppState('DASHBOARD')} />;
      case 'FLOW_3': 
        return (
          <motion.article 
            key="flow3"
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="full-width-layout"
          >
            <Timeline />
            <div className="center-text" style={{marginTop: '2rem'}}>
              <button className="btn btn-secondary focus-ring" onClick={() => setAppState('DASHBOARD')}>{t('backToDash')}</button>
            </div>
          </motion.article>
        );
      case 'FLOW_4': return <DocumentsFlow key="flow4" onHome={() => setAppState('DASHBOARD')} />;
      case 'FLOW_6': return <ReminderFlow key="flow6" onHome={() => setAppState('DASHBOARD')} />;
        
      default:
        return null;
    }
  };

  return (
    <>
      <InteractiveBackground />
      <div className="app-container" style={{background: 'transparent'}}>
        <AnimatePresence mode="wait">
          <Suspense fallback={<SuspenseFallback />}>
            {renderContent()}
          </Suspense>
        </AnimatePresence>
        <GeminiAssistant 
          userContext={formData} 
          language={language}
          onNavigate={handleNavigate}
        />
      </div>
    </>
  );
}

export default App;
