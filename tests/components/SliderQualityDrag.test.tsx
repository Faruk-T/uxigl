// @vitest-environment jsdom
import React from 'react';
import '@testing-library/jest-dom/vitest';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render } from '@testing-library/react';
import { RangeSlider } from '../../src/components/liquid-glass/controls/RangeSlider';

describe('RangeSlider mobile touch drag optimization', () => {
  it('applies touch-none and inline touch-action: none on the track for immediate touch lock', () => {
    const { container } = render(
      <RangeSlider value={40} onChange={() => {}} aria-label="Volume" />
    );

    const track = container.querySelector('.touch-none') as HTMLElement | null;
    expect(track).toBeTruthy();
    expect(track?.style.touchAction).toBe('none');
    expect(parseFloat(track?.style.height || '0')).toBeGreaterThanOrEqual(36);
  });

  it('tracks pointer drag with vertical drift and flushes final value synchronously on pointerup', () => {
    const onChange = vi.fn();
    const { container } = render(
      <RangeSlider value={20} min={0} max={100} step={1} showValue={false} onChange={onChange} aria-label="Brightness" />
    );

    const track = container.querySelector('.touch-none') as HTMLElement;
    vi.spyOn(track, 'getBoundingClientRect').mockReturnValue({
      left: 0,
      top: 0,
      right: 200,
      bottom: 40,
      width: 200,
      height: 40,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    });

    fireEvent.pointerDown(track, {
      button: 0,
      pointerId: 1,
      pointerType: 'touch',
      clientX: 40,
      clientY: 20,
    });
    // Drag right with vertical thumb drift (should NOT cancel)
    fireEvent.pointerMove(track, {
      button: 0,
      pointerId: 1,
      pointerType: 'touch',
      clientX: 160,
      clientY: 55,
    });
    fireEvent.pointerUp(track, {
      button: 0,
      pointerId: 1,
      pointerType: 'touch',
      clientX: 160,
      clientY: 55,
    });

    expect(onChange).toHaveBeenCalled();
    const lastValue = onChange.mock.calls[onChange.mock.calls.length - 1][0];
    expect(lastValue).toBe(80);
  });
});
