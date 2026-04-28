import React, { useState } from 'react';
import { motion } from 'framer-motion';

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
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      className="flow-card"
      role="region"
      aria-label="Application Status Check"
    >
      <h3 className="flow-title">Check Application Status</h3>
      <div className="flow-content">
        <form onSubmit={handleCheck} className="flow-form-group">
          <label htmlFor="ref-id" className="sr-only">Reference ID</label>
          <input id="ref-id" type="text" placeholder="Enter Reference ID (e.g. OHA1234567)" className="input-field focus-ring" required aria-required="true" />
          <button type="submit" className="btn btn-primary focus-ring" disabled={loading} aria-busy={loading}>
            {loading ? 'Searching Database...' : 'Fetch Status'}
          </button>
        </form>
        
        {loading && (
          <div style={{marginTop: '1.5rem', color: 'var(--text-muted)'}} className="loading-pulse" aria-live="polite">
            Querying ECI database...
          </div>
        )}
        
        {status && !loading && (
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className={`status-box ${status.toLowerCase()}`} style={{marginTop: '1.5rem'}} aria-live="polite">
            <strong>Status: {status}</strong>
            {status === 'Rejected' && <p className="status-hint">Steps to fix: Please upload clearer address proof documentation and re-apply.</p>}
            {status === 'Approved' && <p className="status-hint">Your EPIC number has been generated. You will receive your card via post.</p>}
            {status === 'Pending' && <p className="status-hint">Your application is under review by the Electoral Registration Officer.</p>}
          </motion.div>
        )}
      </div>
      <button className="btn btn-secondary flow-back-btn focus-ring" onClick={onHome} aria-label="Back to Dashboard">Back to Dashboard</button>
    </motion.div>
  );
};

export default StatusCheckFlow;
