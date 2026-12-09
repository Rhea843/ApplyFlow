import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, useLocation, useNavigate, Route, Routes } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import { ProtectedRoute } from '../../components/protectedRoute';
import { AuthProvider } from '../../context/AuthContext';
import { vi } from 'vitest';
import { useAuth } from '../../context/AuthContext';
import { login as loginService } from '../../services/auth';
import userEvent from '@testing-library/user-event';

vi.mock('../../services/auth', () => ({
  login: vi.fn(),
  register: vi.fn(),
}));

function LocationDisplay() {
  const location = useLocation();

  return <p data-testid="current-location">{location.pathname}</p>;
}

function LoginHelper() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async () => {
    await login({
      email: 'test@example.com',
      password: 'password123',
    });

    navigate('/dashboard');
  };

  return (
    <button onClick={handleLogin}>
      Authenticate
    </button>
  );
}

describe('ProtectedRoute', () => {
  it('renders the matched child route when the user is authenticated', async () => {

    loginService.mockResolvedValue({
      token: 'test-token',
      user: {
        id: 1,
        name: 'Victoria',
        email: 'test@example.com',
      },
    });

    render(
     <MemoryRouter initialEntries={['/login']}>
       <AuthProvider>
        <LoginHelper />
         <Routes>
           <Route path="/login" element={<h1>Login</h1>} />

            <Route element={<ProtectedRoute />}>
              <Route path="/dashboard" element={<h1>Dashboard</h1>} />
            </Route>
          </Routes>
        </AuthProvider>
      </MemoryRouter>
    );

    const user = userEvent.setup();

    await user.click(screen.getByRole('button', { name: /authenticate/i }));
    expect(loginService).toHaveBeenCalledWith({
      email: 'test@example.com',
      password: 'password123',
    });

    expect(loginService).toHaveBeenCalledTimes(1);
  
    expect(await screen.findByText('Dashboard')).toBeInTheDocument();
  });

  it('redirects to login when the user is not authenticated', () => {


    render(
     <MemoryRouter initialEntries={['/dashboard']}>
      <AuthProvider>
         <Routes>
          <Route element={<ProtectedRoute token={null} />}>
            <Route
              path="/dashboard"
              element={<h1>Dashboard</h1>}
            />
          </Route>

          <Route
            path="/login"
            element={<h1>Login</h1>}
          />
        </Routes>
      </AuthProvider>
        <LocationDisplay />
      </MemoryRouter>
    );
  
    expect(screen.queryByText('Dashboard')).not.toBeInTheDocument();
    expect(screen.getByTestId('current-location')).toHaveTextContent('/login');
  });
});