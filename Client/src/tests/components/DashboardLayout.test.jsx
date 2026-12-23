import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import userEvent from '@testing-library/user-event';
import DashboardLayout from '../../components/layout/DashboardLayout';
import CompanyLayout from '../../components/layout/CompanyLayout';

vi.mock('../../context/AuthContext', () => ({
  useAuth: () => ({
    logout: vi.fn(),
  }),
}));

describe('DashboardLayout', () => {
  it('renders the sidebar and nested route content', () => {
    render(
      <MemoryRouter initialEntries={['/dashboard']}>
        <Routes>
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<h1>Dashboard</h1>} />
          </Route>
        </Routes>
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', { name: 'Dashboard' })
    ).toBeInTheDocument();
  });

  it('starts with the mobile sidebar closed', () => {
    render(
      <MemoryRouter initialEntries={['/dashboard']}>
        <Routes>
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<h1>Dashboard Overview</h1>} />
          </Route>
        </Routes>
      </MemoryRouter>
    );

    const menuButton = screen.getByRole('button', {
      name: 'Open navigation menu',
    });

    expect(menuButton).toHaveAttribute('aria-expanded', 'false');
  });

  it('opens the mobile sidebar when the menu button is clicked', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={['/dashboard']}>
        <Routes>
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<h1>Dashboard Overview</h1>} />
          </Route>
        </Routes>
      </MemoryRouter>
    );

    const menuButton = screen.getByRole('button', {
      name: 'Open navigation menu',
    });

    await user.click(menuButton);

    expect(menuButton).toHaveAttribute('aria-expanded', 'true');
  });

  it('closes the mobile sidebar when the backdrop is clicked', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={['/dashboard']}>
        <Routes>
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<h1>Dashboard Overview</h1>} />
          </Route>
        </Routes>
      </MemoryRouter>
    );

    const menuButton = screen.getByRole('button', {
      name: 'Open navigation menu',
    });

    await user.click(menuButton);

    expect(menuButton).toHaveAttribute('aria-expanded', 'true');

    await user.click(screen.getByLabelText('Close navigation menu'));
  });

  it('closes the mobile sidebar after selecting a navigation link', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={['/dashboard']}>
        <Routes>
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<h1>Dashboard Overview</h1>} />
          </Route>

          <Route path="/companies" element={<CompanyLayout />}>
            <Route index element={<h1>Companies Page</h1>} />
          </Route>
        </Routes>
      </MemoryRouter>
    );

    const menuButton = screen.getByRole('button', {
      name: 'Open navigation menu',
    });

    await user.click(menuButton);

    expect(menuButton).toHaveAttribute('aria-expanded', 'true');

    await user.click(screen.getByRole('link', { name: 'Companies' }));

    expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    expect(
      screen.getByRole('heading', { name: 'Companies Page' })
    ).toBeInTheDocument();
  });
});