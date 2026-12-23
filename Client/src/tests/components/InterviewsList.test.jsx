import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import InterviewsList from '../../components/interviews/InterviewsList';
import { getInterviews } from '../../services/interview';

vi.mock('../../services/interview', () => ({
  getInterviews: vi.fn(),
}));

vi.mock('../../context/AuthContext', () => ({
  useAuth: () => ({ token: 'test-token' }),
}));

describe('InterviewsList', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('fetches and displays interviews', async () => {
    getInterviews.mockResolvedValue({
      data: [
        {
          id: '1',
          interview_date: '2026-12-22',
          interview_time: '10:00:00',
          interview_type: 'Technical',
          status: 'Scheduled',
          position: 'Backend Developer',
          company_name: 'Google',
        },
      ],
    });

    render(<InterviewsList />);

    expect(await screen.findByText('Technical')).toBeInTheDocument();
    expect(screen.getByText('Backend Developer')).toBeInTheDocument();
    expect(screen.getByText('Google')).toBeInTheDocument();
    expect(getInterviews).toHaveBeenCalledWith('test-token');
  });

  it('displays an empty state when no interviews exist', async () => {
    getInterviews.mockResolvedValue({ data: [] });

    render(<InterviewsList />);

    expect(
      await screen.findByText('No interviews available.')
    ).toBeInTheDocument();
  });

  it('displays an error when fetching interviews fails', async () => {
    getInterviews.mockRejectedValue(
      new Error('Error fetching interviews')
    );

    render(<InterviewsList />);

    expect(
      await screen.findByText('Error fetching interviews')
    ).toBeInTheDocument();
  });

  it('displays only interviews matching the selected status', async () => {
    getInterviews.mockResolvedValue({
      data: [
        {
          id: '1',
          interview_type: 'Technical',
          status: 'Scheduled',
        },
        {
          id: '2',
          interview_type: 'HR',
          status: 'Completed',
        },
      ],
    });

    render(<InterviewsList status="Scheduled" />);

    expect(await screen.findByText('Technical')).toBeInTheDocument();
    expect(screen.getByText('Scheduled')).toBeInTheDocument();
    expect(screen.queryByText('HR')).not.toBeInTheDocument();
  });

  it('displays the interview date, time and location', async () => {
    getInterviews.mockResolvedValue({
      data: [
        {
          id: '3',
          interview_type: 'Technical',
          status: 'Scheduled',
          interview_date: '2026-12-22',
          interview_time: '10:00:00',
          location: 'Lagos',
        },
      ],
    });

    render(<InterviewsList />);

    expect(await screen.findByText(/2026-12-22/)).toBeInTheDocument();
    expect(screen.getByText(/10:00:00/)).toBeInTheDocument();
    expect(screen.getByText(/Lagos/)).toBeInTheDocument();
  });

  it('displays a meeting link when one is provided', async () => {
    getInterviews.mockResolvedValue({
      data: [
        {
          id: '4',
          interview_type: 'Technical',
          status: 'Scheduled',
          interview_date: '2026-12-22',
          interview_time: '10:00:00',
          meeting_link: 'https://meet.google.com/example',
        },
      ],
    });

    render(<InterviewsList />);

    const meetingLink = await screen.findByRole('link', {
      name: 'Join interview',
    });

    expect(meetingLink).toHaveAttribute(
      'href',
      'https://meet.google.com/example'
    );
  });

  it('displays interview notes and timezone', async () => {
    getInterviews.mockResolvedValue({
      data: [
        {
          id: '5',
          interview_type: 'Technical',
          status: 'Scheduled',
          interview_date: '2026-12-22',
          interview_time: '10:00:00',
          timezone: 'Africa/Lagos',
          notes: 'Prepare for the system design discussion.',
        },
      ],
    });

    render(<InterviewsList />);

    expect(
      await screen.findByText(/Africa\/Lagos/)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/Prepare for the system design discussion\./)
    ).toBeInTheDocument();
  });
});