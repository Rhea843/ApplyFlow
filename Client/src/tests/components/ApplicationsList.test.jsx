import userEvent from '@testing-library/user-event';
import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import ApplicationsList from '../../components/applications/ApplicationsList';
import { getApplications } from '../../services/application';

vi.mock('../../services/application', () => ({
  getApplications: vi.fn(),
}));

vi.mock('../../context/AuthContext', () => ({
  useAuth: () => ({ token: 'test-token' }),
}));

describe('ApplicationsList', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('displays applications returned by the API', async () => {
    getApplications.mockResolvedValue({
      data: [
        {
          id: '1',
          position: 'Backend Developer',
          company_name: 'Tech Company',
          application_location: 'Lagos',
          date_applied: '2026-12-15',
          status: 'Applied',
        },
      ],
      pagination: {
        totalApplications: 1,
        currentPage: 1,
        limit: 10,
        totalPages: 1,
        hasNextPage: false,
        hasPreviousPage: false,
      },
    });

    render(
      <MemoryRouter>
        <ApplicationsList />
      </MemoryRouter>
    );

    expect(
      await screen.findByText('Backend Developer')
    ).toBeInTheDocument();

    expect(screen.getByText('Tech Company')).toBeInTheDocument();

    expect(getApplications).toHaveBeenCalledWith(
      'test-token',
      expect.objectContaining({
        page: 1,
        limit: 10,
      })
    );
  });

  it('displays a loading message while fetching applications', () => {
    getApplications.mockReturnValue(new Promise(() => {}));

    render(
      <MemoryRouter>
        <ApplicationsList />
      </MemoryRouter>
    );

    expect(screen.getByText('Loading applications...')).toBeInTheDocument();
  });

  it('displays an error message when fetching applications fails', async () => {
    getApplications.mockRejectedValue(
      new Error('Failed to fetch applications')
    );

    render(
      <MemoryRouter>
        <ApplicationsList />
      </MemoryRouter>
    );

    expect(
      await screen.findByText('Failed to fetch applications')
    ).toBeInTheDocument();
  });

  it('fetches applications using the supplied status', async () => {
    getApplications.mockResolvedValue({
      data: [],
      pagination: {
        totalApplications: 0,
        currentPage: 1,
        limit: 10,
        totalPages: 0,
        hasNextPage: false,
        hasPreviousPage: false,
      },
    });

    render(
      <MemoryRouter>
        <ApplicationsList status="Interview" />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(getApplications).toHaveBeenCalledWith(
        'test-token',
        expect.objectContaining({
          page: 1,
          limit: 10,
          status: 'Interview',
        })
      );
    });
  });

  it('passes the search term to the API', async () => {
    getApplications.mockResolvedValue({
      data: [],
      pagination: {
        totalApplications: 0,
        currentPage: 1,
        limit: 10,
        totalPages: 0,
        hasNextPage: false,
        hasPreviousPage: false,
      },
    });

    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <ApplicationsList status="Applied" />
      </MemoryRouter>
    );

    const searchInput = screen.getByPlaceholderText(
      'Search applications...'
    );

    await user.type(searchInput, 'Backend Developer');

    await waitFor(() => {
      expect(getApplications).toHaveBeenLastCalledWith(
        'test-token',
        expect.objectContaining({
          page: 1,
          limit: 10,
          status: 'Applied',
          search: 'Backend Developer',
        })
      );
    });
  });

  it('passes the company name to the API when a company is supplied', async () => {
    getApplications.mockResolvedValue({
      data: [],
      pagination: {
        totalApplications: 0,
        currentPage: 1,
        limit: 10,
        totalPages: 0,
        hasNextPage: false,
        hasPreviousPage: false,
      },
    });

    render(
      <MemoryRouter>
        <ApplicationsList title="Company Applications" company="Google" />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(getApplications).toHaveBeenCalledWith('test-token', {
        page: 1,
        limit: 10,
        company: 'Google',
      });
    });
  });
});