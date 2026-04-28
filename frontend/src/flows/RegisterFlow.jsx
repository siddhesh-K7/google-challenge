import React, { useState } from 'react';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const RegisterFlow = ({ onHome }) => {
  const [step, setStep] = useState(0); 

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      className="flow-card"
      role="region"
      aria-label="Register to Vote Flow"
    >
      <h3 className="flow-title">Register to Vote</h3>
      <div className="flow-content">
        {step === 0 && (
           <motion.div initial={{opacity:0}} animate={{opacity:1}} className="flow-form-group" style={{marginTop: '1rem'}}>
             <p className="flow-subtitle">Do you already have a Voter ID?</p>
             <button className="btn btn-primary focus-ring" onClick={() => setStep(1)} aria-label="Yes, I have a Voter ID">Yes, I have one</button>
             <button className="btn btn-outline focus-ring" onClick={() => setStep(2)} aria-label="No, I need to register">No, I need to register</button>
           </motion.div>
        )}
        {step === 1 && (
           <motion.div initial={{scale: 0.9, opacity: 0}} animate={{scale: 1, opacity: 1}} className="status-box approved center-text">
              <CheckCircle size={48} className="block-center mb-4" aria-hidden="true" />
              <strong>You're all set!</strong>
              <p style={{marginTop: '.5rem', fontSize: '0.875rem'}}>Ensure your details are up to date. You can check your application status from the dashboard.</p>
           </motion.div>
        )}
        {step === 2 && (
           <motion.div initial={{x: -20, opacity: 0}} animate={{x: 0, opacity: 1}} className="flow-form-group">
              <p>You need to submit <strong>Form 6</strong> to the Election Commission.</p>
              <a href="https://voters.eci.gov.in/" target="_blank" rel="noopener noreferrer" className="btn btn-primary full-width focus-ring" style={{marginBottom: '0.5rem'}} aria-label="Go to NVSP Form 6 Portal">
                Go to NVSP Form 6 Portal <ArrowRight size={16} className="icon-right" aria-hidden="true"/>
              </a>
           </motion.div>
        )}
      </div>
      <button className="btn btn-secondary flow-back-btn focus-ring" onClick={onHome} aria-label="Back to Dashboard">Back to Dashboard</button>
    </motion.div>
  );
};

export default RegisterFlow;
