import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import GeminiAssistant from './GeminiAssistant';
import { vi } from 'vitest';

describe('GeminiAssistant', () => {
  const mockContext = { location: 'Delhi', age: 25 };
  const mockNavigate = vi.fn();

  beforeEach(() => {
    // Mock IntersectionObserver/SpeechRecognition if needed
    window.HTMLElement.prototype.scrollIntoView = vi.fn();
  });

  test('renders FAB button initially', () => {
    render(<GeminiAssistant userContext={mockContext} language="English" onNavigate={mockNavigate} />);
    const fabButton = screen.getByRole('button', { name: /Open Election Assistant/i });
    expect(fabButton).toBeInTheDocument();
  });

  test('opens chat window on click', () => {
    render(<GeminiAssistant userContext={mockContext} language="English" onNavigate={mockNavigate} />);
    const fabButton = screen.getByRole('button', { name: /Open Election Assistant/i });
    fireEvent.click(fabButton);
    expect(screen.getByRole('dialog', { name: /AI Election Assistant Chat/i })).toBeInTheDocument();
    expect(screen.getByText('Election Assistant AI')).toBeInTheDocument();
  });
});
