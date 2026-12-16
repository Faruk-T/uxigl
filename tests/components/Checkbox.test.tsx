// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest';
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Checkbox } from '../../src/components/primitives/Checkbox/Checkbox';
import { Checkbox as LiquidCheckbox } from '../../src/components/liquid-glass/controls/Checkbox';
import { GlassCheckboxBridge } from '../../src/components/liquid-glass-bridge/GlassCheckboxBridge';
import { GlassSwitchBridge } from '../../src/components/liquid-glass-bridge/GlassSwitchBridge';

describe('Checkbox Primitive Component', () => {
  it('should render checkbox with label and description', () => {
    render(
      <Checkbox
        value={false}
        onChange={vi.fn()}
        label="Kullanım Koşulları"
        description="Şartları okudum ve kabul ediyorum"
      />
    );

    expect(screen.getByText('Kullanım Koşulları')).toBeDefined();
    expect(screen.getByText('Şartları okudum ve kabul ediyorum')).toBeDefined();
    const btn = screen.getByRole('checkbox');
    expect(btn.getAttribute('aria-checked')).toBe('false');
  });

  it('should trigger onChange on click with negated value', () => {
    const onChange = vi.fn();
    render(<Checkbox value={false} onChange={onChange} label="Onay" />);

    const btn = screen.getByRole('checkbox');
    fireEvent.click(btn);

    expect(onChange).toHaveBeenCalledWith(true);
  });

  it('should render checked state with Check icon', () => {
    const { container } = render(<Checkbox value={true} onChange={vi.fn()} />);

    const btn = screen.getByRole('checkbox');
    expect(btn.getAttribute('aria-checked')).toBe('true');
    expect(btn.classList.contains('uxu-checkbox-box--checked')).toBe(true);
  });

  it('should render indeterminate state with aria-checked="mixed"', () => {
    render(<Checkbox value={false} indeterminate onChange={vi.fn()} />);

    const btn = screen.getByRole('checkbox');
    expect(btn.getAttribute('aria-checked')).toBe('mixed');
  });

  it('should prevent clicks when disabled', () => {
    const onChange = vi.fn();
    render(<Checkbox value={false} disabled onChange={onChange} />);

    const btn = screen.getByRole('checkbox') as HTMLButtonElement;
    expect(btn.disabled).toBe(true);

    fireEvent.click(btn);
    expect(onChange).not.toHaveBeenCalled();
  });

  it('never renders hardcoded "Remember this device" on LiquidCheckbox or GlassCheckboxBridge when label is omitted or empty, and forwards size', () => {
    const { container } = render(
      <>
        <LiquidCheckbox aria-label="No label liquid" size="sm" />
        <LiquidCheckbox label="" aria-label="Empty label liquid" size="lg" />
        <GlassCheckboxBridge value={true} onChange={vi.fn()} aria-label="Bridge sm" size="sm" />
        <GlassCheckboxBridge value={false} onChange={vi.fn()} label="" aria-label="Bridge lg" size="lg" />
      </>
    );

    expect(container.textContent).not.toContain('Remember this device');
    expect(container.querySelectorAll('label')).toHaveLength(0);

    const smBox = screen.getByRole('checkbox', { name: 'Bridge sm' }) as HTMLElement;
    const lgBox = screen.getByRole('checkbox', { name: 'Bridge lg' }) as HTMLElement;
    expect(smBox.style.width).toBe('18px');
    expect(lgBox.style.width).toBe('28px');
  });

  it('never renders hardcoded "Notifications" on GlassSwitchBridge when label is omitted or empty, and forwards size', () => {
    const { container } = render(
      <>
        <GlassSwitchBridge value={true} onChange={vi.fn()} aria-label="Switch sm" size="sm" />
        <GlassSwitchBridge value={false} onChange={vi.fn()} label="" aria-label="Switch lg" size="lg" />
      </>
    );

    expect(container.textContent).not.toContain('Notifications');
    const smSwitch = screen.getByRole('switch', { name: 'Switch sm' }) as HTMLElement;
    const lgSwitch = screen.getByRole('switch', { name: 'Switch lg' }) as HTMLElement;
    expect(smSwitch.style.height).toBe('22px');
    expect(lgSwitch.style.height).toBe('36px');
  });
});
