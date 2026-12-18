// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from 'vitest';
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider } from '../../src/providers/ThemeProvider';
import { ToastProvider } from '../../src/providers/ToastProvider';
import { TaskFlowGLDemo } from '../../src/features/demos/TaskFlowGLDemo';

describe('TaskFlowGLDemo', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  function renderTaskFlow(mode: 'light' | 'dark' = 'light') {
    const onNavigate = vi.fn();
    const utils = render(
      <ThemeProvider initialPreferences={{ mode }}>
        <ToastProvider>
          <TaskFlowGLDemo onNavigate={onNavigate} />
        </ToastProvider>
      </ThemeProvider>
    );
    return { ...utils, onNavigate };
  }

  it('renders Project Timeline, Gantt bars, Upcoming Tasks, Team Overview, and Recent Activity', () => {
    renderTaskFlow('light');

    expect(screen.getByTestId('taskflow-demo')).toBeDefined();
    expect(screen.getByText('Good morning, David!')).toBeDefined();
    expect(screen.getByText('Project Timeline')).toBeDefined();
    expect(screen.getByText('Website Redesign')).toBeDefined();
    expect(screen.getByText('Design Review')).toBeDefined();
    expect(screen.getByText('Content Creation')).toBeDefined();
    expect(screen.getByText('Finalize homepage design')).toBeDefined();
    expect(screen.getByText('Total Members')).toBeDefined();
    expect(screen.getByText('Sarah Johnson')).toBeDefined();
  });

  it('toggles upcoming task completion and creates a new project on the timeline', () => {
    renderTaskFlow('light');

    const taskBtn = screen.getByRole('button', { name: /Finalize homepage design/i });
    expect(taskBtn.getAttribute('aria-pressed')).toBe('false');
    fireEvent.click(taskBtn);
    expect(taskBtn.getAttribute('aria-pressed')).toBe('true');

    fireEvent.click(screen.getByRole('button', { name: /New Project/i }));
    expect(screen.getByText('Sprint Launch #5')).toBeDefined();
  });

  it('switches timeline week and filters projects & tasks via search input', () => {
    renderTaskFlow('light');

    const weekSelect = screen.getByLabelText('Select timeline week');
    fireEvent.change(weekSelect, { target: { value: 'next-week' } });
    expect(screen.getByText('22')).toBeDefined();

    const searchInput = screen.getByLabelText('Search projects, tasks');
    fireEvent.change(searchInput, { target: { value: 'Mobile' } });
    expect(screen.getByText('Mobile App')).toBeDefined();
    expect(screen.queryByText('E-commerce Store')).toBeNull();
  });

  it('applies dark mode class and navigates back to landing on brand click', () => {
    const { onNavigate } = renderTaskFlow('dark');

    expect(screen.getByTestId('taskflow-demo').className).toContain('tflow-root--dark');

    fireEvent.click(screen.getByRole('button', { name: /TaskFlow/i }));
    expect(onNavigate).toHaveBeenCalledWith('landing', 'home');
  });
});
