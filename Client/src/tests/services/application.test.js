import { describe, it, expect, vi, afterEach } from 'vitest';
import { deleteApplication, updateApplication, getApplicationById, getApplicationActivities } from '../../services/application';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('deleteApplication',() => {
  it('should delete an application and return data', async () => {

    const mockResponse = { message: 'Application deleted successfully' };
    const mockToken = 'test-token';
    const mockId = '123';

    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue(mockResponse),
    }));

    const result = await deleteApplication(mockId, mockToken);

    expect(fetch).toHaveBeenCalledWith(`/api/applications/${mockId}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${mockToken}`,
      },
    });

    expect(result).toEqual(mockResponse);
  });

  it('should throw an error if the response is not successful', async () => {
    const mockToken = 'test-token';
    const mockId = '123';
    const mockErrorResponse = { message: 'Application not found' };

    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: false,
      json: vi.fn().mockResolvedValue(mockErrorResponse),
    }));

    await expect(deleteApplication(mockId, mockToken)).rejects.toThrow('Application not found');

  });
})

describe('updateApplication', () => {
  it('should update an application successfully', async () => {
    const mockId = '123';
    const mockToken = 'test-token';

    const mockApplicationData = {
      status: 'Interview',
    };

    const mockResponse = {
      id: mockId,
      position: 'Backend Developer',
      status: 'Interview',
    };

    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue(mockResponse),
    }));

    const result = await updateApplication({
      id: mockId,
      applicationData: mockApplicationData,
      token: mockToken,
    });

    expect(fetch).toHaveBeenCalledWith(`/api/applications/${mockId}`, {
      method: 'PATCH',
      headers: {
       'Content-Type': 'application/json',
        Authorization: `Bearer ${mockToken}`,
      },
      body: JSON.stringify(mockApplicationData),
    });

    expect(result).toEqual(mockResponse);

    
  });

  it('should throw an error if the update fails', async () => {
    const mockId = '123';
    const mockToken = 'test-token';

    const mockApplicationData = {
      status: 'Interview',
    };

    const mockErrorResponse = {
      message: 'Application not found',
    };

    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: false,
      json: vi.fn().mockResolvedValue(mockErrorResponse),
    }));

    await expect(updateApplication({id:mockId, applicationData:mockApplicationData, token:mockToken})).rejects.toThrow('Application not found');
  });
});

describe('getApplicationById', () => {
  it('should fetch an application by ID successfully', async () => {
    const mockId = '123';
    const mockToken = 'test-token';


    const mockResponse = {
      id: mockId,
      companyid: 'company-123',
      position: 'Backend Developer',
      location: 'Lagos',
      dateapplied: '2026-12-15',
      status: 'Interview',
    };

    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue(mockResponse),
    }));

    const result = await getApplicationById(mockId, mockToken);

    expect(fetch).toHaveBeenCalledWith(`/api/applications/${mockId}`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${mockToken}`,
      },
    });

    expect(result).toEqual(mockResponse);
  });

  it('should throw an error if fetching application fails', async () => {
    const mockId = '123';
    const mockToken = 'test-token';


    const mockErrorResponse = {
      message: 'Application not found',
    };

    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: false,
      json: vi.fn().mockResolvedValue(mockErrorResponse),
    }));

    await expect(getApplicationById(mockId, mockToken)).rejects.toThrow('Application not found');
  });
});


describe('getApplicationActivities', () => {
  it('should fetch application activities successfully', async () => {
    const mockId = '123';
    const mockToken = 'test-token';

    const mockResponse = {
      data: [
        {
          id: 'activity-1',
          application_id: mockId,
          activity_type: 'status_changed',
          description: 'Application status changed from Applied to Interview',
          metadata: {
            oldStatus: 'Applied',
            newStatus: 'Interview',
          },
          created_at: '2026-12-20T10:00:00.000Z',
        },
      ],
    };

    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue(mockResponse),
    }));

    const result = await getApplicationActivities(mockId, mockToken);

    expect(fetch).toHaveBeenCalledWith(
      `/api/applications/${mockId}/activities`,
      {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${mockToken}`,
        },
      }
    );

    expect(result).toEqual(mockResponse);
  });

  it('should throw an error if fetching activities fails', async () => {
    const mockId = '123';
    const mockToken = 'test-token';

    const mockErrorResponse = {
      message: 'Application not found',
    };

    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: false,
      json: vi.fn().mockResolvedValue(mockErrorResponse),
    }));

    await expect(
      getApplicationActivities(mockId, mockToken)
    ).rejects.toThrow('Application not found');
  });
});
