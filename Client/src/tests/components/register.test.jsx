import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom';
import Register from '../../components/pages/Register.jsx';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import { AuthProvider } from '../../context/AuthContext';
import { register as registerService } from '../../services/auth';

vi.mock('../../services/auth', () => ({
  login: vi.fn(),
  register: vi.fn(),
}));

describe('RegisterPage', () => {

  beforeEach(() => {
    vi.clearAllMocks();
  });
  
  it('shows name, email and password fields and a submit button', () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <Register />
        </AuthProvider>
      </MemoryRouter>
    );
    
    expect(screen.getByRole('heading', { name: /Create an account/i })).toBeInTheDocument()
    expect(screen.getByLabelText(/^name$/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/^email$/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/^password$/i)).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: /create account/i })
    ).toBeInTheDocument()
     expect(
      screen.getByRole('link', { name: /Have an account/i })
    ).toBeInTheDocument();
  });
 
  it('allows users to enter their registration details', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <AuthProvider>
          <Register />
        </AuthProvider>
      </MemoryRouter>
    );
    
    await user.type(
      screen.getByLabelText(/^email$/i),
      'test@example.com'
    );

    await user.type(
      screen.getByLabelText(/^name$/i),
      'John Doe'
    );

    await user.type(
      screen.getByLabelText(/^password$/i),
      'password123'
    );

    await user.click(
      screen.getByRole('button', { name: /create account/i })
    );


    expect(registerService).toHaveBeenCalledWith({
      name: 'John Doe',
      email: 'test@example.com',
      password: 'password123'
    });
  });

  it('displays an error message when registration fails', async () => {
    const error = 'Email already exists';

    registerService.mockRejectedValue(
      new Error(error)
    );

    render(
      <MemoryRouter>
        <AuthProvider>
          <Register />
        </AuthProvider>
      </MemoryRouter>
    );

    const user = userEvent.setup();

    await user.type(
      screen.getByLabelText(/^name$/i),
      'victoria'
    );

    await user.type(
      screen.getByLabelText(/^email$/i),
      'victoria@example.com'
    );

    await user.type(
      screen.getByLabelText(/^password$/i),
      'WrongPassword'
    );

    await user.click(
      screen.getByRole('button', { name: /Create account/i })
    );

    expect(await screen.findByRole('alert')).toHaveTextContent(error);
  });

  it('disables the submit button while registration is loading', async () => {

    const user = userEvent.setup();

    registerService.mockReturnValue(new Promise(() => {}));

    render(
      <MemoryRouter>
        <AuthProvider>
          <Register />
        </AuthProvider>
      </MemoryRouter>
    );

    await user.type(screen.getByLabelText(/^name$/i), 'Victoria');
    await user.type(screen.getByLabelText(/^email$/i), 'victoria@example.com');
    await user.type(screen.getByLabelText(/^password$/i), 'password123');

    await user.click(screen.getByRole('button', { name: /create account/i }));

    expect(screen.getByRole('button', { name: /creating account/i })).toBeDisabled();

  });

})