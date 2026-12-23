
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import InterviewApplications from '../../components/pages/InterviewApplications';

vi.mock('../../components/interviews/InterviewsList', () => ({
  default: ({ status }) => (
    <div>
      Interview List
      <span>{status || 'All Interviews'}</span>
    </div>
  ),
}));

describe('InterviewApplications', () => {
  it('displays all interviews when no status filter is provided', () => {
    render(
      <MemoryRouter initialEntries={['/interviews']}>
        <InterviewApplications />
      </MemoryRouter>
    );

    expect(screen.getByText('All Interviews')).toBeInTheDocument();
  });

  it('passes the selected status to the interview list', () => {
    render(
      <MemoryRouter initialEntries={['/interviews?status=Scheduled']}>
        <InterviewApplications />
      </MemoryRouter>
    );

    expect(screen.getByText('Scheduled')).toBeInTheDocument();
 });
});
