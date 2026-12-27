// @vitest-environment jsdom
import React, { useState } from 'react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import { Modal } from '../src/components/composites/Modal/Modal';
import { Drawer } from '../src/components/composites/Drawer/Drawer';
import { BackStackService } from '../src/core/services/BackStackService';

function NestedOverlayHarness() {
  const [drawerOpen, setDrawerOpen] = useState(true);
  const [parentModalOpen, setParentModalOpen] = useState(true);
  const [confirmModalOpen, setConfirmModalOpen] = useState(true);

  return (
    <div>
      <span data-testid="base-screen">Base Screen Active</span>
      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} title="Student Drawer">
        <div>Drawer Content</div>
      </Drawer>
      <Modal open={parentModalOpen} onClose={() => setParentModalOpen(false)} title="Edit Form Modal">
        <div>Parent Modal Content</div>
      </Modal>
      <Modal
        open={confirmModalOpen}
        onClose={() => setConfirmModalOpen(false)}
        variant="confirm"
        title="Confirm Action"
      >
        <div>Confirm Modal Content</div>
      </Modal>
    </div>
  );
}

describe('Modal & Drawer Mobile Hardware Back Button Stack', () => {
  beforeEach(() => {
    BackStackService.resetForTests();
    window.history.replaceState(null, '', '/kurum/profil?tab=security');
  });

  afterEach(() => {
    BackStackService.resetForTests();
  });

  it('closes nested Confirm Modal -> Edit Modal -> Drawer one by one on mobile Back (popstate)', () => {
    render(<NestedOverlayHarness />);

    expect(screen.getByText('Confirm Modal Content')).toBeTruthy();
    expect(screen.getByText('Parent Modal Content')).toBeTruthy();
    expect(screen.getByText('Drawer Content')).toBeTruthy();
    expect(BackStackService.getDepth()).toBe(3);

    // 1st Back press -> closes topmost Confirm Modal only
    act(() => {
      window.dispatchEvent(new PopStateEvent('popstate'));
    });
    expect(screen.queryByText('Confirm Modal Content')).toBeNull();
    expect(screen.getByText('Parent Modal Content')).toBeTruthy();
    expect(screen.getByText('Drawer Content')).toBeTruthy();

    // 2nd Back press -> closes Parent Modal
    act(() => {
      window.dispatchEvent(new PopStateEvent('popstate'));
    });
    expect(screen.queryByText('Parent Modal Content')).toBeNull();
    expect(screen.getByText('Drawer Content')).toBeTruthy();

    // 3rd Back press -> closes Drawer while keeping Base Screen intact
    act(() => {
      window.dispatchEvent(new PopStateEvent('popstate'));
    });
    expect(screen.queryByText('Drawer Content')).toBeNull();
    expect(screen.getByTestId('base-screen')).toBeTruthy();
    expect(BackStackService.getDepth()).toBe(0);
  });
});
