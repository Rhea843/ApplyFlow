import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import ApplicationDetails from '../../components/pages/ApplicationDetails';
import { getApplicationById, getApplicationActivities, } from '../../services/application';

vi.mock('../../services/application', () => ({
  getApplicationById: vi.fn(),
  getApplicationActivities: vi.fn(),
}));

vi.mock('../../context/AuthContext', () => ({
  useAuth: () => ({ token: 'test-token' }),
}));

describe('ApplicationDetails', () => {
  it('fetches and displays the application details', async () => {

    getApplicationById.mockResolvedValue({
      id: '1',
      position: 'Backend Developer',
      company_name: 'Google',
      application_location: 'Lagos',
      status: 'Applied',
      date_applied: '2026-12-19',
    });

    getApplicationActivities.mockResolvedValue({
      data: [
        {
          id: 'activity-1',
          application_id: '1',
          activity_type: 'created',
          description: 'Application created',
          metadata: null,
          created_at: '2026-12-19T10:00:00.000Z',
        },
      ],
    });

    getApplicationActivities.mockResolvedValue({
      data: [
        {
          id: 'activity-2',
          application_id: '1',
          activity_type: 'status_changed',
          description: 'Application status changed from Applied to Interview',
          metadata: {
            oldStatus: 'Applied',
            newStatus: 'Interview',
          },
          created_at: '2026-12-20T10:00:00.000Z',
        },
        {
          id: 'activity-1',
          application_id: '1',
          activity_type: 'created',
          description: 'Application created',
          metadata: null,
          created_at: '2026-12-19T10:00:00.000Z',
        },
      ],
    });

    render(
      <MemoryRouter initialEntries={['/applications/1']}>
        <Routes>
          <Route path="/applications/:id" element={<ApplicationDetails />} />
        </Routes>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(getApplicationById).toHaveBeenCalledWith('1', 'test-token');
    });

    await waitFor(() => {
      expect(getApplicationActivities).toHaveBeenCalledWith(
        '1',
        'test-token'
      );
    });

    expect(
      await screen.findByText('Application created')
    ).toBeInTheDocument();

    const activities = screen.getAllByText(
      /Application (created|status changed)/
    );

    expect(activities).toHaveLength(2);

    expect(activities[0]).toHaveTextContent(
      'Application status changed from Applied to Interview'
    );

    expect(activities[1]).toHaveTextContent('Application created');

    expect(await screen.findByText('Backend Developer')).toBeInTheDocument();
    expect(screen.getByText('Google')).toBeInTheDocument();
  });

  it('displays an empty state when there are no activities', async () => {
  getApplicationById.mockResolvedValue({
    id: '1',
    position: 'Backend Developer',
    company_name: 'Google',
    application_location: 'Lagos',
    status: 'Applied',
    date_applied: '2026-12-19',
  });

  getApplicationActivities.mockResolvedValue({
    data: [],
  });

  render(
    <MemoryRouter initialEntries={['/applications/1']}>
      <Routes>
        <Route path="/applications/:id" element={<ApplicationDetails />} />
      </Routes>
    </MemoryRouter>
  );

  expect(
    await screen.findByText('No activity recorded yet.')
  ).toBeInTheDocument();
  });

  it('displays an error when fetching activities fails', async () => {
    getApplicationById.mockResolvedValue({
      id: '1',
      position: 'Backend Developer',
      company_name: 'Google',
      application_location: 'Lagos',
      status: 'Applied',
      date_applied: '2026-12-19',
    });

    getApplicationActivities.mockRejectedValue(
      new Error('Error fetching application activities')
    );

    render(
      <MemoryRouter initialEntries={['/applications/1']}>
        <Routes>
          <Route path="/applications/:id" element={<ApplicationDetails />} />
        </Routes>
      </MemoryRouter>
    );

    expect(
      await screen.findByText('Backend Developer')
    ).toBeInTheDocument();

    expect(
      await screen.findByText('Error fetching application activities')
    ).toBeInTheDocument();
  });
});