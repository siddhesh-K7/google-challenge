import React, { useState } from 'react';
import { motion } from 'framer-motion';

const DocumentsFlow = ({ onHome }) => {
  const [checked, setChecked] = useState([false, false, false]);
  
  const toggleCheck = (index) => {
    const newChecked = [...checked];
    newChecked[index] = !newChecked[index];
    setChecked(newChecked);
  };

  const allChecked = checked.every(Boolean);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      className="flow-card"
      role="region"
      aria-label="Documents Checklist"
    >
      <h3 className="flow-title">Documents Prep Checklist</h3>
      <div className="flow-content text-left-override">
        <div className="flow-form-group">
          <label className="checklist-item focus-ring" tabIndex="0" onKeyDown={(e) => { if(e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleCheck(0); } }}>
            <input type="checkbox" checked={checked[0]} onChange={() => toggleCheck(0)} tabIndex="-1" aria-label="Age Proof" />
            <span><strong>Age Proof</strong> (e.g., Birth Cert, Class 10 Marks, PAN)</span>
          </label>
          <label className="checklist-item focus-ring" tabIndex="0" onKeyDown={(e) => { if(e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleCheck(1); } }}>
            <input type="checkbox" checked={checked[1]} onChange={() => toggleCheck(1)} tabIndex="-1" aria-label="Address Proof" />
            <span><strong>Address Proof</strong> (e.g., Aadhaar, Utility Bill)</span>
          </label>
          <label className="checklist-item focus-ring" tabIndex="0" onKeyDown={(e) => { if(e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleCheck(2); } }}>
            <input type="checkbox" checked={checked[2]} onChange={() => toggleCheck(2)} tabIndex="-1" aria-label="Passport Photo" />
            <span><strong>Passport Photo</strong> (Recent, color)</span>
          </label>
        </div>
        
        {allChecked && (
           <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="status-box approved center-text" style={{marginTop: '1.5rem'}} aria-live="polite">
             <strong>You're fully prepared!</strong>
             <p className="status-hint">You have all the required documents to register.</p>
           </motion.div>
        )}
      </div>
      <button className="btn btn-secondary flow-back-btn focus-ring" onClick={onHome} aria-label="Back to Dashboard">Back to Dashboard</button>
    </motion.div>
  );
};

export default DocumentsFlow;
