import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { AuthProvider, useAuth } from '../../context/AuthContext';
import userEvent from '@testing-library/user-event';
import { login as loginService, register as registerService } from '../../services/auth';

vi.mock('../../services/auth', () => ({
  login: vi.fn(),
  register: vi.fn(),
}));

describe('AuthContext', () => {

  const TestLoginComponent = () => {
    const { user, token, login } = useAuth();

    const handleLogin = async () => {
    try {
      await login({
        email: 'victoria@example.com',
        password: 'password123',
      });
    } catch (error) {
      // Intentionally catch the error for this test component.
    }
  };

    return (
      <>
        <button onClick={handleLogin}>Login</button>
        <div data-testid="user">{user?.name}</div>
        <div data-testid="token">{token}</div>
      </>
    );
  };

  const TestRegisterComponent = () => {
    const { user, token, register } = useAuth();

    const handleRegister = async () => {
      await register({
        name: 'Victoria',
        email: 'victoria@example.com',
        password: 'password123',
      });
    };

    return (
      <>
        <button onClick={handleRegister}>Register</button>
        <div data-testid="user">{user?.name}</div>
        <div data-testid="token">{token}</div>
      </>
    );
  };
  
  it('renders its children', () => {
    const TestComponent = () => <div>Test Component</div>;

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    expect(screen.getByText('Test Component')).toBeInTheDocument();
  });

  it('provides null user and token initially', () => {

    const TestComponent = () => {
      const auth = useAuth();

      return (
        <>
          <div data-testid="user">{auth.user}</div>
          <div data-testid="token">{auth.token}</div>
        </>
      );
    };

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );
      
    expect(screen.getByTestId('user')).toBeEmptyDOMElement();
    expect(screen.getByTestId('token')).toBeEmptyDOMElement();
  });

  it('updates user and token after successful login', async () => {
    const user = {
      id: 1,
      name: 'Victoria',
      email: 'victoria@example.com',
    };

    const token = 'test-jwt-token';

    loginService.mockResolvedValue({
      user,
      token,
    });

    const userActions = userEvent.setup();

    render(
      <AuthProvider>
        <TestLoginComponent />
      </AuthProvider>
    );

    await userActions.click(screen.getByRole('button', { name: 'Login' }));

    expect(screen.getByTestId('user')).toHaveTextContent('Victoria');
    expect(screen.getByTestId('token')).toHaveTextContent('test-jwt-token');
  });

  it('propagates login errors when authentication fails', async () => {
    loginService.mockRejectedValue(
      new Error('Invalid credentials')
    );

    const userActions = userEvent.setup();

    render(
      <AuthProvider>
        <TestLoginComponent />
      </AuthProvider>
    );

    await userActions.click(screen.getByRole('button', { name: 'Login' }));

    expect(loginService).toHaveBeenCalledWith({
      email: 'victoria@example.com',
      password: 'password123',
    });

    expect(screen.getByTestId('user')).toBeEmptyDOMElement();
    expect(screen.getByTestId('token')).toBeEmptyDOMElement();
  });

  it('registers a user without authenticating them', async () => {
    const registrationResponse = {
      message: 'Registration successful',
      user: {
        id: 1,
        name: 'Victoria',
        email: 'victoria@example.com',
      },
    };

    registerService.mockResolvedValue(registrationResponse);

    const userActions = userEvent.setup();

    render(
      <AuthProvider>
        <TestRegisterComponent />
      </AuthProvider>
    );

    await userActions.click(
      screen.getByRole('button', { name: 'Register' })
    );

    expect(registerService).toHaveBeenCalledWith({
      name: 'Victoria',
      email: 'victoria@example.com',
      password: 'password123',
    });

    expect(screen.getByTestId('user')).toBeEmptyDOMElement();
    expect(screen.getByTestId('token')).toBeEmptyDOMElement();
  });
})