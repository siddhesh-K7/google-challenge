import React, { useState } from 'react';
import { Calendar, Users, MapPin, CheckCircle, BarChart3, Info } from 'lucide-react';

const ELECTION_STEPS = [
  {
    title: 'Election Notification',
    description: 'The Election Commission of India (ECI) announces the poll dates. The Model Code of Conduct (MCC) comes into effect immediately.',
    icon: <Calendar size={24} />
  },
  {
    title: 'Voter Registration',
    description: 'Citizens check their names on the electoral roll. New voters can register using Form 6 via the NVSP portal.',
    icon: <Users size={24} />
  },
  {
    title: 'Candidate Nominations',
    description: 'Candidates file their nomination papers. Affidavits disclosing criminal records, assets, and liabilities are made public.',
    icon: <Info size={24} />
  },
  {
    title: 'Campaigning',
    description: 'Political parties campaign to win votes. All campaigning must halt 48 hours before the polling day.',
    icon: <MapPin size={24} />
  },
  {
    title: 'Polling Day',
    description: 'Voters cast their ballots using Electronic Voting Machines (EVMs) and VVPATs across designated polling booths.',
    icon: <CheckCircle size={24} />
  },
  {
    title: 'Counting & Results',
    description: 'Votes are counted by the ECI safely. The results are declared and the winning party stakes claim to form the government.',
    icon: <BarChart3 size={24} />
  }
];

export default function Timeline() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="timeline-container" role="region" aria-label="Election Timeline">
      <h2 className="timeline-title">The Election Process in India</h2>
      
      <div className="timeline-layout">
        {/* Sidebar/Stepper */}
        <div className="timeline-sidebar">
          {/* Connecting Line */}
          <div className="timeline-line"></div>
          
          {ELECTION_STEPS.map((step, index) => (
            <button
              key={index}
              className={`timeline-btn ${activeStep === index ? 'active' : ''}`}
              onClick={() => setActiveStep(index)}
              aria-expanded={activeStep === index}
              aria-controls={`step-content-${index}`}
            >
              <div className="timeline-icon-wrap">
                {step.icon}
              </div>
              <span className="timeline-btn-text">
                {step.title}
              </span>
            </button>
          ))}
        </div>

        {/* Content Pane */}
        <div className="timeline-content-pane">
          <div 
            id={`step-content-${activeStep}`}
            role="tabpanel"
            className="timeline-content-inner"
          >
            <div className="content-icon-l">
               {ELECTION_STEPS[activeStep].icon}
            </div>
            <h3 className="content-title">
              {ELECTION_STEPS[activeStep].title}
            </h3>
            <p className="content-desc">
              {ELECTION_STEPS[activeStep].description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
