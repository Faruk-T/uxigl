// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest';
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Popover, PopoverAction } from '../../src/components/primitives/Popover';

describe('Popover Primitive Component', () => {
  it('should open and close on trigger click', () => {
    render(
      <Popover
        trigger={<button type="button">Aç</button>}
        title="Başlık"
        subtitle="Açıklama"
        content={<p>İçerik</p>}
      />
    );

    expect(screen.queryByRole('dialog')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Aç' }));

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeDefined();
    expect(screen.getByText('Başlık')).toBeDefined();
    expect(screen.getByText('Açıklama')).toBeDefined();
    expect(screen.getByText('İçerik')).toBeDefined();

    fireEvent.click(screen.getByRole('button', { name: 'Aç' }));
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('should support placement, variant, size and close button', () => {
    const onOpenChange = vi.fn();
    render(
      <Popover
        trigger={<button type="button">Menu</button>}
        title="Seçenekler"
        content={<span>Gövde</span>}
        footer={<PopoverAction variant="primary">Kaydet</PopoverAction>}
        placement="top-end"
        variant="dark"
        size="lg"
        showCloseButton
        defaultOpen
        onOpenChange={onOpenChange}
      />
    );

    const dialog = screen.getByRole('dialog');
    expect(dialog.classList.contains('uxu-popover--top-end')).toBe(true);
    expect(dialog.classList.contains('uxu-popover--variant-dark')).toBe(true);
    expect(dialog.classList.contains('uxu-popover--size-lg')).toBe(true);

    fireEvent.click(screen.getByRole('button', { name: 'Kapat' }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('should close on Escape key and outside click', () => {
    render(
      <div>
        <button type="button">Dışarı</button>
        <Popover
          trigger={<button type="button">Aç</button>}
          content={<span>Detay</span>}
          defaultOpen
        />
      </div>
    );

    expect(screen.getByRole('dialog')).toBeDefined();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Aç' }));
    expect(screen.getByRole('dialog')).toBeDefined();
    fireEvent.mouseDown(screen.getByRole('button', { name: 'Dışarı' }));
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});
