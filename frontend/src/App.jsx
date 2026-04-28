import React, { useState, Suspense, lazy } from 'react';
import { Settings, Search, FileText, HelpCircle, Bell, ArrowRight, UserCheck, ShieldAlert, BadgeInfo, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import GeminiAssistant from './components/GeminiAssistant';
import './index.css';

const Timeline = lazy(() => import('./components/Timeline'));
const RegisterFlow = lazy(() => import('./flows/RegisterFlow'));
const StatusCheckFlow = lazy(() => import('./flows/StatusCheckFlow'));
const DocumentsFlow = lazy(() => import('./flows/DocumentsFlow'));
const ReminderFlow = lazy(() => import('./flows/ReminderFlow'));
const AuthFlow = lazy(() => import('./flows/AuthFlow'));

const SuspenseFallback = () => (
  <div className="wizard-card center-text" style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '300px'}}>
    <Loader2 size={48} className="loading-pulse" style={{marginBottom: '1rem'}} />
    <p>Loading module...</p>
  </div>
);

function App() {
  // Check local storage for existing session
  const initialAuthState = localStorage.getItem('isAuthenticated') === 'true' ? 'WELCOME' : 'AUTH';
  
  const [appState, setAppState] = useState(initialAuthState); 
  const [formData, setFormData] = useState({ age: '', location: '', citizen: 'no', status: 'unregistered' });
  const [language, setLanguage] = useState('English');
  
  const CARDS = [
    { id: 'FLOW_1', title: 'Register to Vote', icon: <UserCheck size={32} className="card-icon"/> },
    { id: 'FLOW_2', title: 'Check Status', icon: <Search size={32} className="card-icon"/> },
    { id: 'FLOW_3', title: 'Voting Process', icon: <Settings size={32} className="card-icon"/> },
    { id: 'FLOW_4', title: 'Documents Required', icon: <FileText size={32} className="card-icon"/> },
    { id: 'FLOW_FAQ', title: 'FAQs & Help', icon: <HelpCircle size={32} className="card-icon"/> },
    { id: 'FLOW_6', title: 'Set Reminder', icon: <Bell size={32} className="card-icon"/> },
  ];

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (parseInt(formData.age) >= 18 && formData.citizen === 'yes') {
      setAppState('DASHBOARD');
    } else {
      setAppState('INELIGIBLE');
    }
  };
  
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
             <h2 className="wizard-title">Welcome, {userName}!</h2>
             <p className="wizard-subtitle">Your personalized guide to registration, voting rules, and timelines.</p>
             <div style={{display: 'flex', gap: '1rem', justifyContent: 'center'}}>
               <button className="btn btn-primary focus-ring" onClick={() => setAppState('FORM')}>
                 Get Started <ArrowRight size={18} className="icon-right" aria-hidden="true"/>
               </button>
               <button className="btn btn-secondary focus-ring" onClick={() => {
                 localStorage.removeItem('isAuthenticated');
                 localStorage.removeItem('userName');
                 setAppState('AUTH');
               }}>
                 Log Out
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
             <h2 className="wizard-title center-text">Eligibility Check</h2>
             <form onSubmit={handleFormSubmit} className="flow-form-group">
               <div className="form-group">
                 <label htmlFor="age-input">Age</label>
                 <input id="age-input" type="number" required value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})} className="input-field focus-ring" placeholder="Enter Age" min="1"/>
               </div>
               <div className="form-group">
                 <label htmlFor="citizen-input">Are you an Indian Citizen?</label>
                 <select id="citizen-input" value={formData.citizen} onChange={e => setFormData({...formData, citizen: e.target.value})} className="input-field focus-ring">
                   <option value="yes">Yes</option>
                   <option value="no">No</option>
                 </select>
               </div>
               <div className="form-group">
                 <label htmlFor="location-input">Location (State/UT)</label>
                 <select id="location-input" required value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} className="input-field focus-ring">
                   <option value="" disabled>Select your State/UT</option>
                   {indianStates.map(state => (
                     <option key={state} value={state}>{state}</option>
                   ))}
                 </select>
               </div>
               <div className="form-group">
                 <label htmlFor="language-input">Preferred Language for Assistant</label>
                 <select id="language-input" value={language} onChange={e => setLanguage(e.target.value)} className="input-field focus-ring">
                   <option value="English">English</option>
                   <option value="Hindi">Hindi</option>
                   <option value="Marathi">Marathi</option>
                   <option value="Tamil">Tamil</option>
                   <option value="Telugu">Telugu</option>
                   <option value="Bengali">Bengali</option>
                 </select>
               </div>
               <button type="submit" className="btn btn-primary full-width focus-ring" style={{marginTop: '1rem'}}>Check Eligibility</button>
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
             <h2 className="error-title">Not Eligible</h2>
             <p className="error-subtitle">You must be at least 18 years of age and an Indian Citizen to register and vote.</p>
             <div className="error-info-box">
                Next General Elections Date: <strong>May 2029</strong>
             </div>
             <button className="btn btn-outline full-width focus-ring" style={{marginTop: '1.5rem'}} onClick={() => setAppState('WELCOME')}>End Session</button>
           </motion.div>
        );

      case 'DASHBOARD':
        return (
          <motion.div 
            key="dashboard"
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="dashboard-container"
          >
             <div className="dashboard-header">
               <h2 className="dashboard-title">Personalized Dashboard</h2>
               <p className="dashboard-subtitle">Based on your location: <strong>{formData.location}</strong></p>
             </div>
             <div className="dashboard-grid">
                {CARDS.map((card, idx) => (
                  <motion.button 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    key={card.id} 
                    className="dashboard-card focus-ring"
                    onClick={() => {
                        if (card.id === 'FLOW_FAQ') {
                           // Try to programmatically open the floating assistant
                           document.getElementById('fab-btn')?.click();
                        } else {
                           setAppState(card.id);
                        }
                    }}
                    aria-label={`Open ${card.title}`}
                  >
                     {card.icon}
                     <span className="card-text">{card.title}</span>
                  </motion.button>
                ))}
             </div>
             <button className="btn btn-secondary block-center focus-ring" style={{marginTop: '3rem'}} onClick={() => setAppState('WELCOME')}>Exit to Start</button>
          </motion.div>
        );

      case 'FLOW_1': return <RegisterFlow key="flow1" onHome={() => setAppState('DASHBOARD')} />;
      case 'FLOW_2': return <StatusCheckFlow key="flow2" onHome={() => setAppState('DASHBOARD')} />;
      case 'FLOW_3': 
        return (
          <motion.div 
            key="flow3"
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="full-width-layout"
          >
            <Timeline />
            <div className="center-text" style={{marginTop: '2rem'}}>
              <button className="btn btn-secondary focus-ring" onClick={() => setAppState('DASHBOARD')}>Back to Dashboard</button>
            </div>
          </motion.div>
        );
      case 'FLOW_4': return <DocumentsFlow key="flow4" onHome={() => setAppState('DASHBOARD')} />;
      case 'FLOW_6': return <ReminderFlow key="flow6" onHome={() => setAppState('DASHBOARD')} />;
        
      default:
        return null;
    }
  };

  return (
    <div className="app-container">
      <AnimatePresence mode="wait">
        <Suspense fallback={<SuspenseFallback />}>
          {renderContent()}
        </Suspense>
      </AnimatePresence>
      <GeminiAssistant 
        userContext={formData} 
        language={language}
        onNavigate={(targetState) => {
          // Allow assistant to remotely navigate the app
          setAppState(targetState);
        }}
      />
    </div>
  );
}

export default App;
