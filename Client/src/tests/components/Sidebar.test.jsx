import { render, screen, within } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import userEvent from '@testing-library/user-event';
import Sidebar from '../../components/layout/Sidebar';


beforeEach(() => {
  mockLogout.mockClear();
});

const mockLogout = vi.fn();

vi.mock('../../context/AuthContext', () => ({
  useAuth: () => ({
    user: {
      name: 'Test User',
      email: 'test@example.com',
    },
    logout: mockLogout,
  }),
}));

const LocationDisplay = () => {
  const location = useLocation();
  return <div data-testid="current-route">{location.pathname}</div>;
};

describe('Sidebar', () => {
  it('renders the main navigation links', () => {
    render(
      <MemoryRouter initialEntries={['/dashboard']}>
        <Sidebar
          user={{
            name: 'Test User',
            email: 'test@example.com',
          }}
        />
      </MemoryRouter>
    );

    expect(screen.getByRole('link', { name: /dashboard/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /companies/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /settings/i })).toBeInTheDocument();
  });

  it('hides application submenu items initially', () => {
    render(
      <MemoryRouter>
        <Sidebar
          user={{
            name: 'Test User',
            email: 'test@example.com',
          }}
        />
      </MemoryRouter>
    );

    expect(screen.queryByRole('link', { name: /^all$/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /^applied$/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /^interviews$/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /^offers$/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /^rejected$/i })).not.toBeInTheDocument();
  });

  it('shows application submenu items when Applications is clicked', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
       <Sidebar
          user={{
            name: 'Test User',
            email: 'test@example.com',
          }}
        />
      </MemoryRouter>
    );

    await user.click(screen.getByRole('button', { name: /applications/i }));

    expect(screen.getByRole('link', { name: /^all$/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^applied$/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^interview$/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^offer$/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^rejected$/i })).toBeInTheDocument();
  });

  it('hides application submenu items when Applications is clicked again', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Sidebar
          user={{
            name: 'Test User',
            email: 'test@example.com',
          }}
        />
      </MemoryRouter>
    );

    const applicationsButton = screen.getByRole('button', { name: /applications/i });

    await user.click(applicationsButton);
    await user.click(applicationsButton);

    expect(screen.queryByRole('link', { name: /^all$/i })).not.toBeInTheDocument();
  });

  it('hides interview submenu items until Interview is clicked', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Sidebar />
      </MemoryRouter>
    );

    await user.click(screen.getByRole('button', { name: /applications/i }));

    expect(screen.queryByRole('link', { name: /all interviews/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /^scheduled$/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /^completed$/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /^cancelled$/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /^rescheduled$/i })).not.toBeInTheDocument();
  });

  it('shows interview submenu items when Interview is clicked', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Sidebar />
      </MemoryRouter>
    );

    await user.click(screen.getByRole('button', { name: /applications/i }));
    await user.click(screen.getByRole('button', { name: /^interview$/i }));

    expect(screen.getByRole('link', { name: /all interviews/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^scheduled$/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^completed$/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^cancelled$/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^rescheduled$/i })).toBeInTheDocument();
  });

  it('hides interview submenu items when Interview is clicked again', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Sidebar />
      </MemoryRouter>
    );

    await user.click(screen.getByRole('button', { name: /applications/i }));

    const interviewButton = screen.getByRole('button', { name: /^interview$/i });

    await user.click(interviewButton);
    await user.click(interviewButton);

    expect(screen.queryByRole('link', { name: /all interviews/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /^scheduled$/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /^completed$/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /^cancelled$/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /^rescheduled$/i })).not.toBeInTheDocument();
  });

  it('opens the logout confirmation modal when Logout is clicked', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Sidebar />
      </MemoryRouter>
    );

    await user.click(screen.getByRole('button', { name: /logout/i }));

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText(/are you sure you want to log out/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /cancel/i })).toBeInTheDocument();
  });

  it('closes the logout modal when Cancel is clicked', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Sidebar />
      </MemoryRouter>
    );

    await user.click(screen.getByRole('button', { name: /logout/i }));

    await user.click(screen.getByRole('button', { name: /cancel/i }));

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(mockLogout).not.toHaveBeenCalled();
  });

  it('logs out and redirects to login when logout is confirmed', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={['/dashboard']}>
        <Sidebar />
        <LocationDisplay />
      </MemoryRouter>
    );

    await user.click(screen.getByRole('button', { name: /^logout$/i }));

    await user.click(
     within(screen.getByRole('dialog')).getByRole('button', { name: /^logout$/i })
    );

    expect(mockLogout).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('current-route')).toHaveTextContent('/login');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('applies active styling to Dashboard when its route is active', () => {
    render(
      <MemoryRouter initialEntries={['/dashboard']}>
        <Sidebar />
      </MemoryRouter>
    );

    const dashboardLink = screen.getByRole('link', { name: /dashboard/i });

    expect(dashboardLink.firstChild).toHaveClass('font-semibold');
  });

  it('applies active styling to Companies when its route is active', () => {
    render(
      <MemoryRouter initialEntries={['/dashboard/companies']}>
        <Sidebar />
      </MemoryRouter>
    );

    const companiesLink = screen.getByRole('link', { name: /companies/i });

    expect(companiesLink.firstChild).toHaveClass('font-semibold');
  });

  it('does not apply active styling to Dashboard on a nested route', () => {
    render(
      <MemoryRouter initialEntries={['/dashboard/companies']}>
        <Sidebar />
      </MemoryRouter>
    );

    const dashboardLink = screen.getByRole('link', { name: /dashboard/i });

    expect(dashboardLink.firstChild).toHaveClass('font-normal');
  });
});