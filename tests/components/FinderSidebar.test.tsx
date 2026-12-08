// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import {
  UxiFinderSidebar,
  UxiFinderHeaderBar,
  UxiModuleFinderLayout,
} from '../../src';

describe('UxiFinderSidebar & UxiModuleFinderLayout', () => {
  it('renders grouped items, active badge, and triggers onSelect', () => {
    const onSelect = vi.fn();
    render(
      <UxiFinderSidebar
        ariaLabel="Öğrenci Menü"
        moduleTitle="Öğrenciler"
        moduleIcon={<span>I</span>}
        moduleGradient="linear-gradient(135deg, #2563eb, #1d4ed8)"
        activeId="list"
        onSelect={onSelect}
        groups={[
          {
            title: 'Kayıt',
            items: [
              {
                id: 'list',
                label: 'Öğrenci Listesi',
                count: 42,
                accentHex: '#2563eb',
                accentSoftBg: 'rgba(37,99,235,0.1)',
                accentGradient: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
                icon: <span>L</span>,
              },
              {
                id: 'crm',
                label: 'Ön Görüşme',
                count: 5,
                accentHex: '#059669',
                accentSoftBg: 'rgba(5,150,105,0.1)',
                accentGradient: 'linear-gradient(135deg, #10b981, #059669)',
                icon: <span>C</span>,
              },
            ],
          },
        ]}
      />
    );

    expect(screen.getByText('Öğrenciler')).toBeInTheDocument();
    expect(screen.getByText('42')).toBeInTheDocument();
    fireEvent.click(screen.getByText('Ön Görüşme'));
    expect(onSelect).toHaveBeenCalledWith('crm');
  });

  it('toggles sidebar collapse via UxiFinderHeaderBar and switches tabs in UxiModuleFinderLayout', () => {
    const onChange = vi.fn();
    render(
      <UxiModuleFinderLayout
        moduleTitle="Akademik"
        tabs={[
          { id: 'courses', label: '1. Dersler (12)' },
          { id: 'exams', label: '2. Sınavlar (4)' },
        ]}
        active="courses"
        onChange={onChange}
      >
        <div>İçerik Alanı</div>
      </UxiModuleFinderLayout>
    );

    expect(screen.getByText('İçerik Alanı')).toBeInTheDocument();
    expect(screen.getByText('12')).toBeInTheDocument();
    fireEvent.click(screen.getByText('Sınavlar'));
    expect(onChange).toHaveBeenCalledWith('exams');

    const toggleBtn = screen.getByRole('button', { name: /kenar menüsünü/i });
    fireEvent.click(toggleBtn);
    expect(screen.getByRole('button', { name: /kenar menüsünü göster/i })).toBeInTheDocument();
  });

  it('renders UxiFinderHeaderBar standalone with actions', () => {
    const onToggle = vi.fn();
    render(
      <UxiFinderHeaderBar
        title="Kurumsal Finans"
        sidebarCollapsed={false}
        onToggleSidebar={onToggle}
        actionsSlot={<button type="button">Yeni İşlem</button>}
      />
    );

    expect(screen.getByText('Kurumsal Finans')).toBeInTheDocument();
    expect(screen.getByText('Yeni İşlem')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /kenar menüsünü/i }));
    expect(onToggle).toHaveBeenCalledTimes(1);
  });
});
