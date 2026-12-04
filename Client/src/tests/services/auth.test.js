
import { describe, it, expect, vi, afterEach } from 'vitest';
import { login, register } from '../../services/auth.js';

describe('login service', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('sends the credentials to the backend and returns the complete response', async () => {
    const mockResponse = {
      message: 'Login successful',
      token: 'jwt-token-here',
      user: {
        id: 'user-id',
        name: 'Victoria',
        email: 'victoria@example.com',
      },
    };

    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => mockResponse,
    });

    const credentials = {
      email: 'victoria@example.com',
      password: 'password123',
    };

    const result = await login(credentials);

    expect(fetchMock).toHaveBeenCalledWith('/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });

    expect(result).toEqual(mockResponse);
  });


  it('throws the backend error message when login fails', async () => {
    const mockResponse = {
      message: 'Invalid email or password',
    };

    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
      status: 401,
      json: async () => mockResponse,
    });

    await expect(
      login({
        email: 'wrong@example.com',
        password: 'wrongpassword',
      })
    ).rejects.toThrow('Invalid email or password');
  });

});

describe('registration service', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('checks for successful registration', async () => {
    const mockResponse = {
      message: 'User registered successfully',
      token: 'jwt-token-here',
      user: {
        id: 'user-id',
        name: 'Victoria',
        email: 'victoria@example.com',
      },
    };
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => mockResponse,
    });
  
    const credentials = {
      name: 'Victoria',
      email: 'victoria@example.com',
      password: 'password123',
    };

    const result = await register(credentials);
    
    expect(fetchMock).toHaveBeenCalledWith('/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });
  
    expect(result).toEqual(mockResponse);
    
  });

  it('handles registration error', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
      json: async () => ({ message: 'Registration failed' }), 
    });

    const credentials = {
      name: 'Victoria',
      email: 'victoria@example.com',
      password: 'password123',
    };

    await expect(register(credentials)).rejects.toThrow('Registration failed');

    expect(fetchMock).toHaveBeenCalledWith('/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });

  });



});
