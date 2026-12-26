// @vitest-environment jsdom
import React from 'react';
import '@testing-library/jest-dom/vitest';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import {
  LiquidGlassProvider,
  useLiquidGlassActive,
} from '../../src/providers/LiquidGlassContext';
import { Button } from '../../src/components/primitives/Button/Button';
import { Slider } from '../../src/components/primitives/Slider/Slider';
import { Switch } from '../../src/components/primitives/Switch/Switch';
import { Badge } from '../../src/components/primitives/Badge/Badge';
import { Card } from '../../src/components/composites/Card/Card';

function ActiveProbe() {
  const active = useLiquidGlassActive();
  return <span data-testid="lg-active">{String(active)}</span>;
}

describe('LiquidGlassProvider zero-overhead gate', () => {
  it('stays inactive (false) when active={false}', () => {
    render(
      <LiquidGlassProvider active={false}>
        <ActiveProbe />
        <Button>Standard Button</Button>
        <Slider value={50} onChange={() => {}} label="Volume" />
        <Switch value={true} onChange={() => {}} label="Toggle" />
        <Badge>Standard Badge</Badge>
        <Card title="Standard Card">Body</Card>
      </LiquidGlassProvider>
    );

    expect(screen.getByTestId('lg-active')).toHaveTextContent('false');
    expect(screen.getByRole('button', { name: 'Standard Button' })).toHaveClass(
      'uxu-btn'
    );
    expect(screen.getByText('Standard Badge').closest('.uxu-badge')).toBeTruthy();
    const card = screen.getByText('Standard Card').closest('.uxu-card');
    expect(card).toBeTruthy();
    expect(card).not.toHaveAttribute('data-glass-host');
  });

  it('returns false in jsdom when WebGL2 is unavailable even if active={true}', () => {
    render(
      <LiquidGlassProvider active={true}>
        <ActiveProbe />
      </LiquidGlassProvider>
    );

    expect(screen.getByTestId('lg-active')).toHaveTextContent('false');
  });
});
