import { AuthProvider } from '../../context/AuthContext';
import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import Login from '../../components/pages/LoginPage.jsx'
import {login as loginService,} from '../../services/auth';

vi.mock('../../services/auth', () => ({
  login: vi.fn(),
  register: vi.fn(),
}));


describe('Login', () => {

  it('renders the login page for an unauthenticated user', () => {

    render(
      <MemoryRouter>
        <AuthProvider>
          <Login />
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: /Welcome back/i })).toBeInTheDocument()
    expect(screen.getByLabelText(/^email$/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/^password$/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Sign In/i })).toBeInTheDocument()
     expect(
      screen.getByRole('link', { name: /don't have an account/i })
    ).toBeInTheDocument();
  })

  it('verify the login service has been called', async () => {
    const loginResponse = {
      message: 'Login successful',
      token: 'test-token',
      user: {
        id: 1,
        name: 'Victoria',
        email: 'victoria@example.com',
      },
    }

    loginService.mockResolvedValue(loginResponse);

    const userActions = userEvent.setup();

    render(
      <MemoryRouter>
        <AuthProvider>
          <Login />
        </AuthProvider>
      </MemoryRouter>
    );

    await userActions.type(
      screen.getByLabelText(/^email$/i),
      'victoria@example.com'
    );

    await userActions.type(
      screen.getByLabelText(/^password$/i),
      'password123'
    );

    await userActions.click(
      screen.getByRole('button', { name: /Sign In/i })
    );

    expect(loginService).toHaveBeenCalledWith({
      email: 'victoria@example.com',
      password: 'password123',
    });
  });

  it('displays an error message when login fails', async () => {

    const error = 'Invalid email or password';

    loginService.mockRejectedValue(
     new Error(error)
    );

    const userActions = userEvent.setup();

    render(
      <MemoryRouter>
        <AuthProvider>
          <Login />
        </AuthProvider>
      </MemoryRouter>
    );

    await userActions.type(
      screen.getByLabelText(/^email$/i),
      'victoria@example.com'
    );

    await userActions.type(
      screen.getByLabelText(/^password$/i),
      'WrongPassword'
    );

    await userActions.click(
      screen.getByRole('button', { name: /Sign In/i })
    );

    expect(await screen.getByRole('alert')).toHaveTextContent(error);

  })
})