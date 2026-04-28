import React, { useState } from 'react';
import { Bell } from 'lucide-react';
import { motion } from 'framer-motion';

const ReminderFlow = ({ onHome }) => {
  const [saved, setSaved] = useState(false);
  
  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
  };
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      className="flow-card"
      role="region"
      aria-label="Set Reminder"
    >
      <h3 className="flow-title">Set a Reminder</h3>
      <div className="flow-content">
        {!saved ? (
          <form onSubmit={handleSave} className="flow-form-group">
            <label htmlFor="reminder-type" className="sr-only">Reminder Type</label>
            <select id="reminder-type" className="input-field focus-ring" required aria-required="true">
              <option value="">Select Reminder Type</option>
              <option value="registration">Registration Deadline</option>
              <option value="voting">Voting Date</option>
            </select>
            
            <label htmlFor="reminder-date" className="sr-only">Date</label>
            <input id="reminder-date" type="date" className="input-field focus-ring" required aria-required="true" />
            
            <label htmlFor="reminder-email" className="sr-only">Email</label>
            <input id="reminder-email" type="email" placeholder="Email for notification" className="input-field focus-ring" required aria-required="true" />
            
            <button type="submit" className="btn btn-primary reminder-btn focus-ring">Save Reminder</button>
          </form>
        ) : (
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="status-box approved center-text" aria-live="polite">
            <Bell size={48} className="block-center mb-4" style={{color: '#16a34a'}} aria-hidden="true" />
            <strong>Reminder Set!</strong>
            <p className="status-hint">We'll alert you at your provided email right before the date.</p>
            <button className="btn btn-outline focus-ring" style={{marginTop: '1rem'}} onClick={() => setSaved(false)} aria-label="Set another reminder">Set another</button>
          </motion.div>
        )}
      </div>
      <button className="btn btn-secondary flow-back-btn focus-ring" onClick={onHome} aria-label="Back to Dashboard">Back to Dashboard</button>
    </motion.div>
  );
};

export default ReminderFlow;
