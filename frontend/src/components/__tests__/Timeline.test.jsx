import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Timeline from '../Timeline';
import React from 'react';

describe('Timeline Component', () => {
  it('renders the main heading', () => {
    render(<Timeline />);
    expect(screen.getByText('The Election Process in India')).toBeInTheDocument();
  });

  it('renders all election steps', () => {
    render(<Timeline />);
    expect(screen.getByText('Election Notification')).toBeInTheDocument();
    expect(screen.getByText('Voter Registration')).toBeInTheDocument();
    expect(screen.getByText('Candidate Nominations')).toBeInTheDocument();
    expect(screen.getByText('Campaigning')).toBeInTheDocument();
    expect(screen.getByText('Polling Day')).toBeInTheDocument();
    expect(screen.getByText('Counting & Results')).toBeInTheDocument();
  });

  it('updates content when a step is clicked', () => {
    render(<Timeline />);
    
    // Initially first step description should be visible
    expect(screen.getByText(/The Election Commission of India \(ECI\) announces the poll dates/i)).toBeInTheDocument();
    
    // Click on the second step "Voter Registration"
    const stepTwoButton = screen.getByRole('button', { name: /Voter Registration/i });
    fireEvent.click(stepTwoButton);
    
    // Check if aria-expanded is updated
    expect(stepTwoButton).toHaveAttribute('aria-expanded', 'true');
    
    // The description for the second step should now be in the main content pane
    expect(screen.getByText(/Citizens check their names on the electoral roll/i)).toBeInTheDocument();
  });
  
  it('maintains accessibility standards', () => {
    render(<Timeline />);
    const region = screen.getByRole('region', { name: 'Election Timeline' });
    expect(region).toBeInTheDocument();
    
    // Verify first button has aria-controls and aria-expanded
    const buttons = screen.getAllByRole('button');
    expect(buttons[0]).toHaveAttribute('aria-expanded', 'true');
    expect(buttons[0]).toHaveAttribute('aria-controls', 'step-content-0');
    
    // Tabpanel should be correctly referenced
    const tabPanels = screen.getAllByRole('tabpanel');
    expect(tabPanels[0]).toHaveAttribute('id', 'step-content-0');
  });
});
