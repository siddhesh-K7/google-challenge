import React, { useState } from 'react';
import { Settings, CheckCircle, FileText, HelpCircle, Bell, ArrowRight, UserCheck, Search, ShieldAlert, BadgeInfo } from 'lucide-react';
import Timeline from './components/Timeline';
import GeminiAssistant from './components/GeminiAssistant';
import './index.css';

// --- INTERACTIVE SUB-FLOW COMPONENTS ---
// 1. REGISTER FLOW
const RegisterFlow = ({ onHome }) => {
  const [step, setStep] = useState(0); 

  return (
    <div className="flow-card">
      <h3 className="flow-title">Register to Vote</h3>
      <div className="flow-content">
        {step === 0 && (
           <div className="flow-form-group" style={{marginTop: '1rem'}}>
             <p className="flow-subtitle">Do you already have a Voter ID?</p>
             <button className="btn btn-primary" onClick={() => setStep(1)}>Yes, I have one</button>
             <button className="btn btn-outline" onClick={() => setStep(2)}>No, I need to register</button>
           </div>
        )}
        {step === 1 && (
           <div className="status-box approved slide-in center-text">
              <CheckCircle size={48} className="block-center mb-4" />
              <strong>You're all set!</strong>
              <p style={{marginTop: '.5rem', fontSize: '0.875rem'}}>Ensure your details are up to date. You can check your application status from the dashboard.</p>
           </div>
        )}
        {step === 2 && (
           <div className="slide-in flow-form-group">
              <p>You need to submit <strong>Form 6</strong> to the Election Commission.</p>
              <a href="https://voters.eci.gov.in/" target="_blank" rel="noopener noreferrer" className="btn btn-primary full-width" style={{marginBottom: '0.5rem'}}>
                Go to NVSP Form 6 Portal <ArrowRight size={16} className="icon-right"/>
              </a>
           </div>
        )}
      </div>
      <button className="btn btn-secondary flow-back-btn" onClick={onHome}>Back to Dashboard</button>
    </div>
  );
};

// 2. STATUS CHECK FLOW
const StatusCheckFlow = ({ onHome }) => {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const handleCheck = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    setTimeout(() => {
      const randomStatus = ['Approved', 'Pending', 'Rejected'][Math.floor(Math.random() * 3)];
      setStatus(randomStatus);
      setLoading(false);
    }, 1500); 
  };
  
  return (
    <div className="flow-card">
      <h3 className="flow-title">Check Application Status</h3>
      <div className="flow-content">
        <form onSubmit={handleCheck} className="flow-form-group">
          <input type="text" placeholder="Enter Reference ID (e.g. OHA1234567)" className="input-field" required />
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Searching Database...' : 'Fetch Status'}
          </button>
        </form>
        
        {loading && (
          <div style={{marginTop: '1.5rem', color: 'var(--text-muted)'}} className="loading-pulse">
            Querying ECI database...
          </div>
        )}
        
        {status && !loading && (
          <div className={`status-box ${status.toLowerCase()} slide-in`} style={{marginTop: '1.5rem'}}>
            <strong>Status: {status}</strong>
            {status === 'Rejected' && <p className="status-hint">Steps to fix: Please upload clearer address proof documentation and re-apply.</p>}
            {status === 'Approved' && <p className="status-hint">Your EPIC number has been generated. You will receive your card via post.</p>}
            {status === 'Pending' && <p className="status-hint">Your application is under review by the Electoral Registration Officer.</p>}
          </div>
        )}
      </div>
      <button className="btn btn-secondary flow-back-btn" onClick={onHome}>Back to Dashboard</button>
    </div>
  );
};

// 4. DOCUMENTS FLOW
const DocumentsFlow = ({ onHome }) => {
  const [checked, setChecked] = useState([false, false, false]);
  
  const toggleCheck = (index) => {
    const newChecked = [...checked];
    newChecked[index] = !newChecked[index];
    setChecked(newChecked);
  };

  const allChecked = checked.every(Boolean);

  return (
    <div className="flow-card">
      <h3 className="flow-title">Documents Prep Checklist</h3>
      <div className="flow-content text-left-override">
        <div className="flow-form-group">
          <label className="checklist-item">
            <input type="checkbox" checked={checked[0]} onChange={() => toggleCheck(0)} />
            <span><strong>Age Proof</strong> (e.g., Birth Cert, Class 10 Marks, PAN)</span>
          </label>
          <label className="checklist-item">
            <input type="checkbox" checked={checked[1]} onChange={() => toggleCheck(1)} />
            <span><strong>Address Proof</strong> (e.g., Aadhaar, Utility Bill)</span>
          </label>
          <label className="checklist-item">
            <input type="checkbox" checked={checked[2]} onChange={() => toggleCheck(2)} />
            <span><strong>Passport Photo</strong> (Recent, color)</span>
          </label>
        </div>
        
        {allChecked && (
           <div className="status-box approved slide-in center-text" style={{marginTop: '1.5rem'}}>
             <strong>You're fully prepared!</strong>
             <p className="status-hint">You have all the required documents to register.</p>
           </div>
        )}
      </div>
      <button className="btn btn-secondary flow-back-btn" onClick={onHome}>Back to Dashboard</button>
    </div>
  );
};

// 6. REMINDER FLOW
const ReminderFlow = ({ onHome }) => {
  const [saved, setSaved] = useState(false);
  
  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
  };
  
  return (
    <div className="flow-card">
      <h3 className="flow-title">Set a Reminder</h3>
      <div className="flow-content">
        {!saved ? (
          <form onSubmit={handleSave} className="flow-form-group">
            <select className="input-field" required>
              <option value="">Select Reminder Type</option>
              <option value="registration">Registration Deadline</option>
              <option value="voting">Voting Date</option>
            </select>
            <input type="date" className="input-field" required />
            <input type="email" placeholder="Email for notification" className="input-field" required />
            <button type="submit" className="btn btn-primary reminder-btn">Save Reminder</button>
          </form>
        ) : (
          <div className="status-box approved slide-in center-text">
            <Bell size={48} className="block-center mb-4" style={{color: '#16a34a'}} />
            <strong>Reminder Set!</strong>
            <p className="status-hint">We'll alert you at your provided email right before the date.</p>
            <button className="btn btn-outline" style={{marginTop: '1rem'}} onClick={() => setSaved(false)}>Set another</button>
          </div>
        )}
      </div>
      <button className="btn btn-secondary flow-back-btn" onClick={onHome}>Back to Dashboard</button>
    </div>
  );
};

// --- MAIN APP CONTROLLER ---
function App() {
  const [appState, setAppState] = useState('WELCOME'); 
  
  // Form State
  const [formData, setFormData] = useState({ age: '', location: '', citizen: 'no', status: 'unregistered' });
  
  // Dashboard UI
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
      
      case 'WELCOME':
        return (
          <div className="wizard-card slide-in center-text">
             <ShieldAlert size={64} className="hero-icon" />
             <h2 className="wizard-title">India Election Assistant</h2>
             <p className="wizard-subtitle">Your personalized guide to registration, voting rules, and timelines.</p>
             <button className="btn btn-primary block-center" onClick={() => setAppState('FORM')}>Get Started <ArrowRight size={18} className="icon-right" /></button>
          </div>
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
          <div className="wizard-card slide-in">
             <h2 className="wizard-title center-text">Eligibility Check</h2>
             <form onSubmit={handleFormSubmit} className="flow-form-group">
               <div className="form-group">
                 <label>Age</label>
                 <input type="number" required value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})} className="input-field" placeholder="Enter Age" min="1"/>
               </div>
               <div className="form-group">
                 <label>Are you an Indian Citizen?</label>
                 <select value={formData.citizen} onChange={e => setFormData({...formData, citizen: e.target.value})} className="input-field">
                   <option value="yes">Yes</option>
                   <option value="no">No</option>
                 </select>
               </div>
               <div className="form-group">
                 <label>Location (State/UT)</label>
                 <select required value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} className="input-field">
                   <option value="" disabled>Select your State/UT</option>
                   {indianStates.map(state => (
                     <option key={state} value={state}>{state}</option>
                   ))}
                 </select>
               </div>
               <button type="submit" className="btn btn-primary full-width" style={{marginTop: '1rem'}}>Check Eligibility</button>
             </form>
          </div>
        );
        
      case 'INELIGIBLE':
        return (
           <div className="wizard-card slide-in center-text error-card">
             <BadgeInfo size={64} className="error-icon" />
             <h2 className="error-title">Not Eligible</h2>
             <p className="error-subtitle">You must be at least 18 years of age and an Indian Citizen to register and vote.</p>
             <div className="error-info-box">
                Next General Elections Date: <strong>May 2029</strong>
             </div>
             <button className="btn btn-outline full-width" style={{marginTop: '1.5rem'}} onClick={() => setAppState('WELCOME')}>End Session</button>
           </div>
        );

      case 'DASHBOARD':
        return (
          <div className="dashboard-container slide-in">
             <div className="dashboard-header">
               <h2 className="dashboard-title">Personalized Dashboard</h2>
               <p className="dashboard-subtitle">Based on your location: {formData.location}</p>
             </div>
             <div className="dashboard-grid">
                {CARDS.map(card => (
                  <button 
                    key={card.id} 
                    className="dashboard-card"
                    onClick={() => {
                        if (card.id === 'FLOW_FAQ') {
                           alert('Please use the floating assistant widget in the bottom right corner of the screen!');
                        } else {
                           setAppState(card.id);
                        }
                    }}
                  >
                     {card.icon}
                     <span className="card-text">{card.title}</span>
                  </button>
                ))}
             </div>
             <button className="btn btn-secondary block-center" style={{marginTop: '3rem'}} onClick={() => setAppState('WELCOME')}>Exit to Start</button>
          </div>
        );

      case 'FLOW_1': return <RegisterFlow onHome={() => setAppState('DASHBOARD')} />;
      case 'FLOW_2': return <StatusCheckFlow onHome={() => setAppState('DASHBOARD')} />;
      case 'FLOW_3': 
        return (
          <div className="slide-in full-width-layout">
            <Timeline />
            <div className="center-text" style={{marginTop: '2rem'}}>
              <button className="btn btn-secondary" onClick={() => setAppState('DASHBOARD')}>Back to Dashboard</button>
            </div>
          </div>
        );
      case 'FLOW_4': return <DocumentsFlow onHome={() => setAppState('DASHBOARD')} />;
      case 'FLOW_6': return <ReminderFlow onHome={() => setAppState('DASHBOARD')} />;
        
      default:
        return null;
    }
  };

  return (
    <div className="app-container">
      {renderContent()}
      <GeminiAssistant />
    </div>
  );
}

export default App;
