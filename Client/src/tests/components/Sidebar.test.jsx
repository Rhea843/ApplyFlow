import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import userEvent from '@testing-library/user-event';
import Sidebar from '../../components/layout/Sidebar';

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

    expect(screen.getByRole('link', { name: /overview/i })).toBeInTheDocument();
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
    expect(screen.getByRole('link', { name: /^interviews$/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^offers$/i })).toBeInTheDocument();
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
});