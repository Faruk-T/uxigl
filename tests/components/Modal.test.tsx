// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from 'vitest';
import React from 'react';
import { render, screen, cleanup } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom/vitest';
import { Modal } from '../../src/components/composites/Modal/Modal';
import * as LiquidGlassContext from '../../src/providers/LiquidGlassContext';

describe('Modal', () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    document.body.style.overflow = '';
  });

  it('renders nothing when closed, and renders dialog / alertdialog with aria-labelledby and aria-describedby when open', () => {
    const { rerender } = render(
      <Modal
        open={false}
        onClose={() => {}}
        title="Üretim Kümesi Dağıtımı"
        subtitle="Bu işlem 5 bölgeye yansıtılacak."
      >
        <p>Modal gövdesi</p>
      </Modal>
    );

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    rerender(
      <Modal
        open={true}
        onClose={() => {}}
        title="Üretim Kümesi Dağıtımı"
        subtitle="Bu işlem 5 bölgeye yansıtılacak."
        footer={<button type="button">Onayla</button>}
      >
        <p>Modal gövdesi</p>
      </Modal>
    );

    const dialog = screen.getByRole('dialog', {
      name: 'Üretim Kümesi Dağıtımı',
    });
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveAccessibleDescription(
      'Bu işlem 5 bölgeye yansıtılacak.'
    );
    expect(screen.getByText('Modal gövdesi')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Onayla' })).toBeInTheDocument();

    // danger / alert variants use role="alertdialog"
    rerender(
      <Modal
        open={true}
        onClose={() => {}}
        variant="danger"
        title="Küme Silinsin mi?"
      >
        <p>Geri alınamaz</p>
      </Modal>
    );

    expect(
      screen.getByRole('alertdialog', { name: 'Küme Silinsin mi?' })
    ).toHaveClass('uxu-modal--variant-danger', 'uxu-modal--tone-danger');
  });

  it('locks document.body.style.overflow to hidden while open and restores it on close or unmount', () => {
    document.body.style.overflow = 'auto';

    const { rerender, unmount } = render(
      <Modal open={true} onClose={() => {}} title="Scroll Lock Test">
        <p>Content</p>
      </Modal>
    );

    expect(document.body.style.overflow).toBe('hidden');

    rerender(
      <Modal open={false} onClose={() => {}} title="Scroll Lock Test">
        <p>Content</p>
      </Modal>
    );
    expect(document.body.style.overflow).toBe('auto');

    rerender(
      <Modal open={true} onClose={() => {}} title="Scroll Lock Test">
        <p>Content</p>
      </Modal>
    );
    expect(document.body.style.overflow).toBe('hidden');

    unmount();
    expect(document.body.style.overflow).toBe('auto');
  });

  it('does not close on Escape or backdrop click by default, only via close button', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    const { container } = render(
      <Modal open={true} onClose={onClose} title="Kapatma Testi">
        <p>İçerik metni</p>
      </Modal>
    );

    // Clicking inside modal content does NOT close
    await user.click(screen.getByText('İçerik metni'));
    expect(onClose).not.toHaveBeenCalled();

    // Pressing Escape does NOT close by default
    await user.keyboard('{Escape}');
    expect(onClose).not.toHaveBeenCalled();

    // Clicking backdrop does NOT close by default
    const backdrop =
      container.querySelector('.uxu-modal-backdrop') ??
      document.body.querySelector('.uxu-modal-backdrop');
    expect(backdrop).not.toBeNull();
    await user.click(backdrop!);
    expect(onClose).not.toHaveBeenCalled();

    // Clicking close button invokes onClose
    await user.click(screen.getByRole('button', { name: 'Pencereyi kapat' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('invokes onClose via Escape key and backdrop click when explicitly enabled', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    const { container } = render(
      <Modal
        open={true}
        onClose={onClose}
        title="Opsiyonel Kapatma"
        closeOnBackdrop={true}
        closeOnEscape={true}
      >
        <p>İçerik metni</p>
      </Modal>
    );

    await user.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledTimes(1);

    const backdrop =
      container.querySelector('.uxu-modal-backdrop') ??
      document.body.querySelector('.uxu-modal-backdrop');
    expect(backdrop).not.toBeNull();
    await user.click(backdrop!);
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it('renders a zero-canvas crimson circular close button in Performance Mode and upgrades to tinted GlassButton in Quality Mode', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    const { rerender } = render(
      <Modal open={true} onClose={onClose} title="Performans Modu Kapatma">
        <p>Cam buton testi</p>
      </Modal>
    );

    const perfCloseBtn = screen.getByRole('button', { name: 'Pencereyi kapat' });
    expect(perfCloseBtn).toHaveAttribute('type', 'button');
    expect(perfCloseBtn).toHaveAttribute('aria-label', 'Pencereyi kapat');
    expect(perfCloseBtn).toHaveAttribute('title', 'Kapat');
    expect(perfCloseBtn).toHaveAttribute('data-uxu-glass-close', 'false');
    expect(perfCloseBtn).not.toHaveAttribute('data-glass-host');
    expect(perfCloseBtn).toHaveClass('uxu-modal__close', 'rounded-full', 'bg-rose-600', 'text-white', 'h-9', 'w-9', 'px-0');
    expect(perfCloseBtn.querySelector('canvas')).toBeNull();
    expect(perfCloseBtn.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');

    await user.click(perfCloseBtn);
    expect(onClose).toHaveBeenCalledTimes(1);

    // Quality Mode upgrades cleanly to tinted GlassButton
    vi.spyOn(LiquidGlassContext, 'useLiquidGlassActive').mockReturnValue(true);
    rerender(
      <Modal open={true} onClose={onClose} title="Liquid Glass Kapatma">
        <p>Cam buton testi</p>
      </Modal>
    );

    const glassCloseBtn = screen.getByRole('button', { name: 'Pencereyi kapat' });
    expect(glassCloseBtn).toHaveAttribute('data-glass-host');
    expect(glassCloseBtn).toHaveAttribute('data-uxu-glass-close', 'true');
    const glassCanvas = glassCloseBtn.querySelector('canvas');
    expect(glassCanvas).not.toBeNull();
    expect(glassCanvas).toHaveAttribute('aria-hidden', 'true');

    await user.click(glassCloseBtn);
    expect(onClose).toHaveBeenCalledTimes(2);
  });
});
