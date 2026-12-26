// @vitest-environment jsdom
import React from 'react';
import '@testing-library/jest-dom/vitest';
import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { ButtonAtomicDemo } from '../../src/features/docs/demos/InputsBasicDemos';

describe('ButtonAtomicDemo (/docs/button)', () => {
  it('opens and closes the Filters dropdown panel and updates active filter count', () => {
    render(<ButtonAtomicDemo />);

    const filtersBtn = screen.getByRole('button', { name: /Filters/i });
    expect(filtersBtn).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByTestId('button-demo-filters-panel')).not.toBeInTheDocument();

    fireEvent.click(filtersBtn);
    expect(filtersBtn).toHaveAttribute('aria-expanded', 'true');
    const panel = screen.getByTestId('button-demo-filters-panel');
    expect(panel).toBeInTheDocument();
    expect(panel).toHaveTextContent('4 active filters');

    fireEvent.click(screen.getByRole('button', { name: 'Status: Active' }));
    expect(panel).toHaveTextContent('3 active filters');

    fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
    expect(panel).toHaveTextContent('4 active filters');

    fireEvent.click(filtersBtn);
    expect(screen.queryByTestId('button-demo-filters-panel')).not.toBeInTheDocument();
  });

  it('opens Export split dropdown and displays selected export format', () => {
    render(<ButtonAtomicDemo />);

    fireEvent.click(screen.getByRole('button', { name: 'Ek aksiyon seçenekleri' }));
    fireEvent.click(screen.getByRole('menuitem', { name: /Export CSV/i }));
    expect(screen.getByTestId('button-demo-export-status')).toHaveTextContent('.csv');
  });
});
