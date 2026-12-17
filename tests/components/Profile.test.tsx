// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';
import React from 'react';
import { render, screen, cleanup } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom/vitest';
import { Profile, buildSeedProfileData } from '../../src/components/composites/Profile';

describe('Profile Composite & profileUtils', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('builds localized seed profile data for TR and EN', () => {
    const tr = buildSeedProfileData('tr');
    const en = buildSeedProfileData('en');
    expect(tr.name).toBe('Ümit Uz');
    expect(tr.location).toContain('İstanbul');
    expect(en.location).toContain('Istanbul');
    expect(en.sessions.length).toBe(2);
    expect(en.activities.length).toBe(3);
  });

  it('renders header, switches tabs, edits profile fields, and triggers save/share callbacks', async () => {
    const user = userEvent.setup();
    const onSave = vi.fn();
    const onShare = vi.fn();
    const onProfileChange = vi.fn();

    render(
      <Profile
        locale="en"
        onSave={onSave}
        onShare={onShare}
        onProfileChange={onProfileChange}
      />
    );

    expect(screen.getByText('Ümit Uz')).toBeInTheDocument();
    expect(screen.getByText('SYSTEM ARCHITECT')).toBeInTheDocument();

    // Share button
    await user.click(screen.getByRole('button', { name: /Share/i }));
    expect(onShare).toHaveBeenCalledTimes(1);

    // Edit bio or name in overview tab -> marks dirty
    const nameInput = screen.getByDisplayValue('Ümit Uz');
    await user.clear(nameInput);
    await user.type(nameInput, 'Ada Lovelace');
    expect(screen.getByText('Unsaved Changes')).toBeInTheDocument();
    expect(onProfileChange).toHaveBeenCalled();

    // Save clears dirty badge
    await user.click(screen.getByRole('button', { name: /Save/i }));
    expect(onSave).toHaveBeenCalledTimes(1);
    expect(screen.queryByText('Unsaved Changes')).not.toBeInTheDocument();

    // Switch to Activity tab
    await user.click(screen.getByRole('tab', { name: /Activity/i }));
    expect(screen.getByText(/Published truncgil-uxigl/i)).toBeInTheDocument();
  });

  it('toggles security switches, revokes inactive sessions, and persists to localStorage', async () => {
    const user = userEvent.setup();
    const onRevokeSession = vi.fn();
    const storageKey = 'uxigl-test-profile';

    render(
      <Profile
        locale="en"
        defaultTab="security"
        storageKey={storageKey}
        onRevokeSession={onRevokeSession}
      />
    );

    expect(screen.getByText(/Privacy & Zero-Trust Security/i)).toBeInTheDocument();
    expect(screen.getByText(/Mobile Pro Max/i)).toBeInTheDocument();

    // Revoke inactive session
    const revokeButtons = screen.getAllByRole('button');
    const revokeBtn = revokeButtons.find((btn) =>
      btn.textContent?.match(/Revoke|Kapat|Sonlandır/i)
    );
    expect(revokeBtn).toBeDefined();
    await user.click(revokeBtn!);
    expect(onRevokeSession).toHaveBeenCalledWith('sess-2');
    expect(screen.queryByText(/Mobile Pro Max/i)).not.toBeInTheDocument();

    const stored = JSON.parse(window.localStorage.getItem(storageKey) ?? '{}');
    expect(stored.sessions).toHaveLength(1);
  });
});
