import { render, screen } from '@testing-library/react';
import { MemoryRouter, useLocation, Route, Routes } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import { ProtectedRoute } from '../../components/protectedRoute';

function LocationDisplay() {
  const location = useLocation();

  return <p data-testid="current-location">{location.pathname}</p>;
}

describe('ProtectedRoute', () => {
  it('renders the matched child route when the user is authenticated', () => {

    const token = 'test-token';

    render(
     <MemoryRouter initialEntries={['/dashboard']}>
        <Routes>
          <Route element={<ProtectedRoute token={token} />}>
            <Route
              path="/dashboard"
              element={<h1>Dashboard</h1>}
            />
          </Route>
        </Routes>
      </MemoryRouter>
    );
  
    expect(screen.getByText('Dashboard')).toBeInTheDocument();
  });

  it('redirects to login when the user is not authenticated', () => {


    render(
     <MemoryRouter initialEntries={['/dashboard']}>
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

        <LocationDisplay />
      </MemoryRouter>
    );
  
    expect(screen.queryByText('Dashboard')).not.toBeInTheDocument();
    expect(screen.getByTestId('current-location')).toHaveTextContent('/login');
  });
});