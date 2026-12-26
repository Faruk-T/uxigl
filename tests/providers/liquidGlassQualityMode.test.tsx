// @vitest-environment jsdom
import React from 'react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen, waitFor } from '@testing-library/react';

vi.mock('../../src/components/liquid-glass-bridge/GlassButtonBridge', () => ({
  GlassButtonBridge: ({
    children,
    pill,
    badgeCount,
    className = '',
  }: {
    children?: React.ReactNode;
    pill?: boolean;
    badgeCount?: number;
    className?: string;
  }) => (
    <button
      type="button"
      data-testid="mock-glass-button"
      data-pill={String(Boolean(pill))}
      className={className}
    >
      {children}
      {badgeCount !== undefined && <span className="uxu-btn__badge">{badgeCount}</span>}
    </button>
  ),
}));

vi.mock('../../src/components/liquid-glass-bridge/GlassCardBridge', () => ({
  GlassCardBridge: ({
    title,
    children,
  }: {
    title?: React.ReactNode;
    children?: React.ReactNode;
  }) => (
    <div data-testid="mock-glass-card" data-glass-host="">
      {title}
      {children}
    </div>
  ),
}));

vi.mock('../../src/components/liquid-glass-bridge/GlassCheckboxBridge', () => ({
  GlassCheckboxBridge: ({ label }: { label?: React.ReactNode }) => (
    <div data-testid="mock-glass-checkbox">{label}</div>
  ),
}));

vi.mock('../../src/components/liquid-glass/glass-layer', () => ({
  GlassStyles: () => null,
}));

vi.mock('../../src/providers/LiquidGlassContext', () => ({
  useLiquidGlassActive: () => true,
  supportsWebGL2: () => true,
  LiquidGlassProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

import { Button } from '../../src/components/primitives/Button/Button';
import { Card } from '../../src/components/composites/Card/Card';
import { Checkbox } from '../../src/components/primitives/Checkbox/Checkbox';

describe('Liquid Glass Quality Mode automatic component switching', () => {
  afterEach(() => {
    cleanup();
  });

  it('switches Button to GlassButtonBridge by default in Quality Mode', async () => {
    render(
      <Button pill badgeCount={3}>
        Quality Button
      </Button>
    );

    const glassBtn = await waitFor(() => screen.getByTestId('mock-glass-button'));
    expect(glassBtn).toHaveTextContent('Quality Button');
    expect(glassBtn).toHaveAttribute('data-pill', 'true');
    expect(glassBtn.querySelector('.uxu-btn__badge')).toHaveTextContent('3');
  });

  it('keeps native .uxu-btn when disableLiquidGlass={true}', () => {
    render(<Button disableLiquidGlass>Native Button</Button>);

    const nativeBtn = screen.getByRole('button', { name: 'Native Button' });
    expect(nativeBtn).toHaveClass('uxu-btn');
    expect(screen.queryByTestId('mock-glass-button')).toBeNull();
  });

  it('switches Card variant="glass" to GlassCardBridge and keeps variant="tonal" standard', async () => {
    render(
      <>
        <Card title="Glass Card">Glass Content</Card>
        <Card variant="tonal" title="Tonal Card">
          Tonal Content
        </Card>
      </>
    );

    const glassCard = await waitFor(() => screen.getByTestId('mock-glass-card'));
    expect(glassCard).toHaveTextContent('Glass Card');

    const tonalCard = screen.getByText('Tonal Card').closest('.uxu-card');
    expect(tonalCard).toBeTruthy();
    expect(tonalCard).not.toHaveAttribute('data-glass-host');
  });

  it('switches Checkbox variant="box" to GlassCheckboxBridge in Quality Mode', async () => {
    render(<Checkbox value={false} onChange={() => {}} label="Accept Terms" />);

    const glassCheckbox = await waitFor(() => screen.getByTestId('mock-glass-checkbox'));
    expect(glassCheckbox).toHaveTextContent('Accept Terms');
  });
});
