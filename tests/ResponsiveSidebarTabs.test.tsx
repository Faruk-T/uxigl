// @vitest-environment jsdom
import React, { useState } from 'react';
import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { ResponsiveSidebarTabs } from '../src/components/composites/ResponsiveSidebarTabs';

const PROFILE_TABS = [
  { id: 'overview', label: 'Genel Bakış', group: 'Hesap' },
  { id: 'personal', label: 'Kişisel Bilgilerim', group: 'Hesap' },
  { id: 'security', label: 'Şifre & Güvenlik', group: 'Güvenlik' },
  { id: 'tokens', label: 'Token & MCP Anahtarları', group: 'Güvenlik' },
] as const;

type TabId = (typeof PROFILE_TABS)[number]['id'];

function ProfileTabsHarness() {
  const [active, setActive] = useState<TabId>('overview');
  return (
    <ResponsiveSidebarTabs
      items={PROFILE_TABS}
      activeId={active}
      onChange={setActive}
      searchable
      data-testid="profile-rst"
    >
      <div data-testid="active-pane">Active: {active}</div>
      <div data-sheetgl-root="true" data-testid="inner-grid">
        Grid Area
      </div>
    </ResponsiveSidebarTabs>
  );
}

describe('ResponsiveSidebarTabs & Horizontal Touch Swipe', () => {
  it('renders single-row mobile rail metadata and switches tabs on click, keyboard, and touch swipe', () => {
    render(<ProfileTabsHarness />);

    const tablist = screen.getByRole('tablist');
    expect(tablist.getAttribute('data-uxu-single-row-mobile')).toBe('true');
    expect(screen.getByTestId('active-pane').textContent).toBe('Active: overview');

    // Touch swipe left on content pane -> advances from 'overview' to 'personal'
    const panel = screen.getByRole('tabpanel');
    fireEvent.touchStart(panel, { touches: [{ clientX: 280, clientY: 160 }] });
    fireEvent.touchEnd(panel, { changedTouches: [{ clientX: 120, clientY: 165 }] });
    expect(screen.getByTestId('active-pane').textContent).toBe('Active: personal');

    // Touch swipe left inside [data-sheetgl-root] -> MUST BE IGNORED so DataGrid scroll is never hijacked
    const grid = screen.getByTestId('inner-grid');
    fireEvent.touchStart(grid, { touches: [{ clientX: 280, clientY: 160 }] });
    fireEvent.touchEnd(grid, { changedTouches: [{ clientX: 100, clientY: 160 }] });
    expect(screen.getByTestId('active-pane').textContent).toBe('Active: personal');

    // Touch swipe right on content pane -> steps back from 'personal' to 'overview'
    fireEvent.touchStart(panel, { touches: [{ clientX: 90, clientY: 160 }] });
    fireEvent.touchEnd(panel, { changedTouches: [{ clientX: 250, clientY: 164 }] });
    expect(screen.getByTestId('active-pane').textContent).toBe('Active: overview');

    // Keyboard ArrowRight on active tab -> moves to 'personal'
    const overviewBtn = screen.getByRole('tab', { name: 'Genel Bakış' });
    fireEvent.keyDown(overviewBtn, { key: 'ArrowRight' });
    expect(screen.getByTestId('active-pane').textContent).toBe('Active: personal');
  });
});
