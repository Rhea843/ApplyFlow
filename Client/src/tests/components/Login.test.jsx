import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import Login from '../../components/pages/LoginPage.jsx'
import App from '../../App.jsx';

describe('Login', () => {
  it('renders the login page for an unauthenticated user', () => {

    render(
      <MemoryRouter>
        <Login />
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

  it('calls onLogin with the entered credentials', async () => {
    const onLogin = vi.fn();
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Login onLogin={onLogin} />
      </MemoryRouter>
    );

    await user.type(
      screen.getByLabelText(/^email$/i),
      'test@example.com'
    );

    await user.type(
      screen.getByLabelText(/^password$/i),
      'password123'
    );

    await user.click(
      screen.getByRole('button', { name: /sign in/i })
    );

    expect(onLogin).toHaveBeenCalledWith({
      email: 'test@example.com',
      password: 'password123'
  });
  });

  it('Displays error messages for invalid email or password', () => {
    const error = 'invalid email or password';

    render(
      <MemoryRouter>
        <Login error={error}/>
      </MemoryRouter>
    );

    expect(screen.getByRole('alert')).toHaveTextContent(error);

  })
})