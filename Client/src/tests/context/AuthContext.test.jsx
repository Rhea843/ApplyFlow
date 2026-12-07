import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { AuthProvider, useAuth } from '../../context/AuthContext';
import userEvent from '@testing-library/user-event';
import { login as loginService } from '../../services/auth';

describe('AuthContext', () => {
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
})