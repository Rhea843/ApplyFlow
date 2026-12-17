import { describe, it, expect, vi, beforeEach } from 'vitest';
import { createCompany, deleteCompany, updateCompany } from '../../services/company';

beforeEach(() => {
  vi.resetAllMocks();
});

describe('createCompany', () => {
  it('should create a company successfully', async() => {
    const mockResponse = {
      data: {
        id: 1,
        name: 'Test Company',
      },
    };

    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      json: vi.fn().mockResolvedValue(mockResponse),
      ok: true,
    }));

    const result = await createCompany({
      companyData: { name: 'Test Company' },
      token: 'test-token',
    });

      expect(result).toEqual(mockResponse.data);
      expect(fetch).toHaveBeenCalledWith('/api/companies', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer test-token`,
        },
        body: JSON.stringify({ name: 'Test Company' }),
      });
  })

  it('should throw an error if the response is not ok', async() => {
    const mockResponse = {
     message: 'Company name already exists'
    };

    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      json: vi.fn().mockResolvedValue(mockResponse),
      ok: false,
    }));

    await expect(createCompany({
      companyData: { name: 'Test Company' },
      token: 'test-token',
    })).rejects.toThrow('Company name already exists');
  });

})

describe('deleteCompany', () => {
  it('should delete a company successfully', async() => {

    const mockId = 1;

    const mockResponse = {
      data: {
        id: mockId,
        name: 'Test Company',
      },
    };

    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      json: vi.fn().mockResolvedValue(mockResponse),
      ok: true,
    }));

    const result = await deleteCompany( mockId, 'test-token');

    expect(result).toEqual(mockResponse);
    expect(fetch).toHaveBeenCalledWith(`/api/companies/${mockId}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer test-token`,
      }
    });
  })

  it('should reject deleting company with existing application', async() => {
   const mockToken = 'test-token';
   const mockId = '123';
   const mockErrorResponse = { message: 'Cannot delete company because it has existing applications' };
    
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: false,
      json: vi.fn().mockResolvedValue(mockErrorResponse),
    }));
    
    await expect(deleteCompany(mockId, mockToken)).rejects.toThrow('Cannot delete company because it has existing applications')
  })

  it('should reject deleting a company that does not exist', async() => {
    const mockToken = 'test-token';
   const mockId = '123';
   const mockErrorResponse = { message: 'Company not found' };
    
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: false,
      json: vi.fn().mockResolvedValue(mockErrorResponse),
    }));
    
    await expect(deleteCompany(mockId, mockToken)).rejects.toThrow('Company not found')
  })
})

describe('updateCompany', () => {
  it('should edit a company successfully', async() => {
    const mockId = 1;

    const mockResponse = {
      data: {
        id: mockId,
        name: 'Test Company',
      },
    };

    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      json: vi.fn().mockResolvedValue(mockResponse),
      ok: true,
    }));

    const result = await updateCompany({
      id: mockId,
      companyData: { name: 'Test Company' },
      token: 'test-token',
    });

    expect(result).toEqual(mockResponse.data);
    expect(fetch).toHaveBeenCalledWith(`/api/companies/${mockId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer test-token`,
      },
      body: JSON.stringify({ name: 'Test Company' }),
    });
  })

  it('should throw an error if updating a company fails', async () => {
    const mockId = 1;

    const mockResponse = {
     message: 'Company not found'
    };

    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      json: vi.fn().mockResolvedValue(mockResponse),
      ok: false,
    }));

    await expect(updateCompany({
      id: mockId,
      companyData: { name: 'Test Company' },
      token: 'test-token',
    })).rejects.toThrow('Company not found');
  
  });
});