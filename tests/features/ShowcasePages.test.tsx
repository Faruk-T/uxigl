// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from 'vitest';
import React from 'react';
import { render, screen, cleanup } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom/vitest';
import { ThemeProvider } from '../../src/providers/ThemeProvider';
import { ToastProvider } from '../../src/providers/ToastProvider';
import {
  PageTemplatesShowcaseView,
  type PageTemplateId,
} from '../../src/features/showcase/PageTemplatesShowcaseView';
import { SidebarShowcaseView } from '../../src/features/showcase/SidebarShowcaseView';
import { AppleGoogleAppShowcase } from '../../src/features/showcase/AppleGoogleAppShowcase';

afterEach(cleanup);

function renderWithProviders(ui: React.ReactElement) {
  return render(
    <ThemeProvider>
      <ToastProvider>{ui}</ToastProvider>
    </ThemeProvider>
  );
}

describe('PageTemplatesShowcaseView & Standalone Pages', () => {
  const pageIds: PageTemplateId[] = [
    'page-login',
    'page-register',
    'page-pricing',
    'page-profile',
    'page-invoice',
    'page-kanban',
    'page-status',
  ];

  it.each(pageIds)('renders page template %s without crashing', (pageId) => {
    const onPageChange = vi.fn();
    const { container } = renderWithProviders(
      <PageTemplatesShowcaseView
        activePageId={pageId}
        onPageChange={onPageChange}
        showHeader={true}
      />
    );
    expect(container.firstChild).not.toBeNull();
  });

  it('switches page templates from the showcase header', async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();

    renderWithProviders(
      <PageTemplatesShowcaseView
        activePageId="page-login"
        onPageChange={onPageChange}
        showHeader={true}
      />
    );

    await user.click(screen.getByRole('button', { name: /Pricing/i }));
    expect(onPageChange).toHaveBeenCalledWith('page-pricing');
  });
});

describe('SidebarShowcaseView & AppleGoogleAppShowcase', () => {
  it('renders SidebarShowcaseView and notifies variant changes', async () => {
    const user = userEvent.setup();
    const onVariantChange = vi.fn();

    renderWithProviders(
      <SidebarShowcaseView
        currentVariant="stacked-vertical"
        onVariantChange={onVariantChange}
      />
    );

    const variantBtn = screen
      .getAllByRole('button')
      .find((b) => b.textContent?.match(/Mini|Compact|Dual/i));
    if (variantBtn) {
      await user.click(variantBtn);
      expect(onVariantChange).toHaveBeenCalled();
    }
  });

  it('renders AppleGoogleAppShowcase without errors', () => {
    const { container } = renderWithProviders(<AppleGoogleAppShowcase />);
    expect(container.firstChild).not.toBeNull();
  });
});
