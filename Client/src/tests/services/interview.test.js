
import { describe, it, expect, vi, afterEach } from 'vitest';
import { getInterviews } from '../../services/interview';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('getInterviews', () => {
  it('should fetch interviews successfully', async () => {
    const mockToken = 'test-token';

    const mockResponse = {
      message: 'Interviews retrieved successfully',
      data: [
        {
          id: 'interview-123',
          application_id: 'application-123',
          interview_date: '2026-12-22',
          interview_time: '10:00:00',
          timezone: 'Africa/Lagos',
          interview_type: 'Technical',
          status: 'Scheduled',
        },
      ],
    };

    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue(mockResponse),
    }));

    const result = await getInterviews(mockToken);

    expect(fetch).toHaveBeenCalledWith('/api/interviews', {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${mockToken}`,
      },
    });

    expect(result).toEqual(mockResponse);
  });

  it('should throw an error if fetching interviews fails', async () => {
    const mockToken = 'test-token';

    const mockErrorResponse = {
      message: 'Internal server error',
    };

    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: false,
      json: vi.fn().mockResolvedValue(mockErrorResponse),
    }));

    await expect(getInterviews(mockToken))
      .rejects.toThrow('Internal server error');
  });
});
