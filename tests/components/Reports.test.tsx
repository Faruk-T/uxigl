// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';
import React from 'react';
import { render, screen, cleanup } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom/vitest';
import {
  Reports,
  buildSeedReports,
  filterReports,
} from '../../src/components/composites/Reports';

describe('Reports Composite & reportsUtils', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('builds seed reports and filters by category and search query', () => {
    const reports = buildSeedReports('en');
    expect(reports).toHaveLength(4);

    const securityOnly = filterReports(reports, '', 'security');
    expect(securityOnly).toHaveLength(1);
    expect(securityOnly[0].id).toBe('rep-3');

    const queryMatch = filterReports(reports, 'traffic', 'all');
    expect(queryMatch).toHaveLength(1);
    expect(queryMatch[0].id).toBe('rep-2');
  });

  it('filters reports in UI, opens preview modal, and triggers onDownload', async () => {
    const user = userEvent.setup();
    const onDownload = vi.fn();

    render(<Reports locale="en" onDownload={onDownload} />);

    expect(screen.getByText('Q3/Q4 Enterprise Revenue & Growth Report')).toBeInTheDocument();

    const searchInput = screen.getByPlaceholderText(/Search report/i);
    await user.type(searchInput, 'Zero-Trust');

    expect(screen.getByText(/Zero-Trust Security/i)).toBeInTheDocument();
    expect(
      screen.queryByText('Q3/Q4 Enterprise Revenue & Growth Report')
    ).not.toBeInTheDocument();

    // Open preview modal
    const previewBtn = screen.getByRole('button', { name: /Preview|Inspect/i });
    await user.click(previewBtn);
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    // Click CSV export button inside preview modal
    const csvBtn = screen.getByRole('button', { name: /CSV/i });
    await user.click(csvBtn);
    expect(onDownload).toHaveBeenCalledWith(
      expect.objectContaining({ id: 'rep-3' }),
      'CSV'
    );
  });

  it('creates a custom report via generator modal and persists to localStorage', async () => {
    const user = userEvent.setup();
    const onGenerateReport = vi.fn();
    const storageKey = 'uxigl-test-reports';

    render(
      <Reports
        locale="en"
        storageKey={storageKey}
        onGenerateReport={onGenerateReport}
      />
    );

    await user.click(screen.getByRole('button', { name: /New Report|Generate/i }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    const titleInput = screen.getByPlaceholderText(/Q4 Cloud Cost Analysis/i);
    await user.type(titleInput, 'Q4 Infrastructure Audit');

    await user.click(screen.getByRole('button', { name: /Create|Generate Report/i }));

    expect(onGenerateReport).toHaveBeenCalledWith(
      expect.objectContaining({ title: 'Q4 Infrastructure Audit' })
    );
    expect(screen.getByText('Q4 Infrastructure Audit')).toBeInTheDocument();

    const saved = JSON.parse(window.localStorage.getItem(storageKey) ?? '[]');
    expect(saved.some((r: { title: string }) => r.title === 'Q4 Infrastructure Audit')).toBe(true);
  });
});
