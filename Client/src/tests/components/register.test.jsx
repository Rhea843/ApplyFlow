import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom';
import Register from '../../components/pages/Register.jsx';

describe('RegisterPage', () => {
  it('shows name, email and password fields and a submit button', () => {
    render(   
      <MemoryRouter>
        <Register />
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
  })
})