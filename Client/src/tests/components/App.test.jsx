import { render, screen } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { vi } from 'vitest';
import { login } from '../../services/auth.js';
import userEvent from '@testing-library/user-event';
import App from '../../App.jsx';

vi.mock('../../services/auth.js', () => ({
  login: vi.fn(),
}));

function LocationDisplay() {
  const location = useLocation();

  return <p data-testid="current-location">{location.pathname}</p>;
}

describe('App routing', () => {
  it('renders the login page at /login', () => {
    render(
      <MemoryRouter initialEntries={['/login']}>
        <App />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', { name: /Welcome back/i })
    ).toBeInTheDocument();
  });

  it('navigates from login to register when the link is clicked', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={['/login']}>
        <App />
      </MemoryRouter>
    );

    // Find the Register link and click it
    expect(
    screen.getByRole('link', { name: /don't have an account/i })
    ).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: /don't have an account/i }))

    // Assert that the registration heading appears
    expect(screen.getByRole('heading', { name: /Create an account/i })).toBeInTheDocument()
  });
});

describe('App routing', () => {
  it('renders the login page at /register', () => {
    render(
      <MemoryRouter initialEntries={['/register']}>
        <App />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', { name: /Create an account/i })
    ).toBeInTheDocument();
  });

  it('navigates from register to login when the link is clicked', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={['/register']}>
        <App />
      </MemoryRouter>
    );

    // Find the Register link and click it
    expect(
    screen.getByRole('link', { name: /Have an account/i })
    ).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: /Have an account/i }))

    // Assert that the registration heading appears
    expect(screen.getByRole('heading', { name: /Welcome back/i })).toBeInTheDocument()
  });
});

describe('Default route', () => {
  it('renders the login page by default', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
        <LocationDisplay />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', { name: /Welcome back/i })
    ).toBeInTheDocument();

    expect(screen.getByTestId('current-location')).toHaveTextContent('/login');
  });
})

describe('Unknown route', () => {
  it('renders the Not Found page for unknown routes', () => {
    render(
      <MemoryRouter initialEntries={['/something-invalid']}>
        <App />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', { name: /Page not found/i })
    ).toBeInTheDocument();
  });

  
})

describe('once the login is succesful redirect to dashboard page', () => {

  it('redirects to the dashboard after successful login', async () => {
    const user = userEvent.setup();

    login.mockResolvedValue({
      message: 'Login successful',
      token: 'jwt-token-here',
      user: {
        id: 'user-id',
        name: 'Victoria',
        email: 'victoria@example.com',
      },
    });

    render(
      <MemoryRouter initialEntries={['/login']}>
        <App />
      </MemoryRouter>
    );

    await user.type(
      screen.getByLabelText(/^email$/i),
      'victoria@example.com'
    );

    await user.type(
      screen.getByLabelText(/^password$/i),
      'password123'
    );

    await user.click(
      screen.getByRole('button', { name: /sign in/i })
    );

    expect(
      await screen.findByRole('heading', { name: /dashboard/i })
    ).toBeInTheDocument();

    expect(login).toHaveBeenCalledWith({
      email: 'victoria@example.com',
      password: 'password123',
    });
  });

})

describe('failed login', () => {

  it('displays an error message for invalid credentials', async () => {
    const user = userEvent.setup();
    const errorMessage = 'Invalid email or password';

    login.mockRejectedValue(new Error(errorMessage));

    render(
      <MemoryRouter initialEntries={['/login']}>
        <App />
      </MemoryRouter>
    );

    await user.type(
      screen.getByLabelText(/^email$/i),
      'victoria@example.com'
    );

    await user.type(
      screen.getByLabelText(/^password$/i),
      'wrongpassword'
    );

    await user.click(
      screen.getByRole('button', { name: /sign in/i })
    );

    expect(await screen.findByRole('alert')).toHaveTextContent(errorMessage);
  });

})

describe('loading state', () => {
  it('shows a loading state while login is pending', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );

    let resolveLogin;

    const pendingLogin = new Promise((resolve) => {
      resolveLogin = resolve;
    });

    login.mockReturnValue(pendingLogin);

     await user.type(
      screen.getByLabelText(/^email$/i),
      'victoria@example.com'
    );

    await user.type(
      screen.getByLabelText(/^password$/i),
      'password123'
    );

    await user.click(
      screen.getByRole('button', { name: /sign in/i })
    );

    expect(login).toHaveBeenCalledWith({email: 'victoria@example.com', password: 'password123'});

    expect(screen.getByRole('button', { name: /signing in/i })).toHaveTextContent('Signing in...');

    expect(screen.getByRole('button', { name: /signing in/i })).toBeDisabled();

    resolveLogin({ token: 'token', user: { name: 'Victoria' } });

    expect(await screen.findByRole('heading', { name: /dashboard/i }))
    .toBeInTheDocument();
  })

  it('resets the loading state after login fails', async () => {
    const user = userEvent.setup();
    const errorMessage = 'Invalid email or password';

    login.mockRejectedValue(new Error(errorMessage));

    // Render App inside MemoryRouter
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );

     await user.type(
      screen.getByLabelText(/^email$/i),
      'victoria@example.com'
    );

    await user.type(
      screen.getByLabelText(/^password$/i),
      'wrongPassword'
    );

    await user.click(
      screen.getByRole('button', { name: /sign in/i })
    );

    expect(await screen.findByRole('alert')).toHaveTextContent(errorMessage);
    expect(screen.getByRole('button', { name: /sign in/i }))
    expect(screen.getByRole('button', { name: /sign in/i })).toBeEnabled();
  });
})

      

   


