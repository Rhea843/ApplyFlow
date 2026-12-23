import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getInterviews, deleteInterview } from '../../services/interview';
import InterviewCard from './InterviewCard';
import EditScheduleInterviewModal from '../modals/EditScheduleInterviewModal';
import ScheduleInterviewModal from '../modals/ScheduleInterviewModal';
import ConfirmDeleteModal from '../modals/ConfirmDeleteModal';

const InterviewsList = ({ status }) => {
  const { token } = useAuth();

  const [interviews, setInterviews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const [selectedInterview, setSelectedInterview] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [interviewToDelete, setInterviewToDelete] = useState(null);

  const handleDeleteInterview = async () => {
  try {
    await deleteInterview({
      id: interviewToDelete.id,
      token,
    });

    setInterviewToDelete(null);
    setRefreshKey((prevKey) => prevKey + 1);
  } catch (error) {
    setError(error.message);
    setInterviewToDelete(null);
  }
};

  useEffect(() => {
    const fetchInterviews = async () => {
      try {
        setIsLoading(true);
        setError('');

        const response = await getInterviews(token);
        setInterviews(response.data);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };

    if (token) {
      fetchInterviews();
    }
  }, [token, refreshKey]);

  if (isLoading) {
    return <p>Loading interviews...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  const filteredInterviews = status
    ? interviews.filter((interview) => interview.status === status)
    : interviews;

  if (filteredInterviews.length === 0) {
    return <p>No interviews available.</p>;
  }

  return (
  <section>
    <div className="space-y-3">
      {filteredInterviews.map((interview) => (
        <InterviewCard
          key={interview.id}
          interview={interview}
          onEdit={() => setSelectedInterview(interview)}
          onScheduleAnother={() =>
            setSelectedApplication({ id: interview.application_id })
          }
          onDelete={() => setInterviewToDelete(interview)}
        />
      ))}
    </div>

    {selectedInterview && (
      <EditScheduleInterviewModal
        interview={selectedInterview}
        onClose={() => setSelectedInterview(null)}
        onInterviewUpdated={() => {
          setSelectedInterview(null);
          setRefreshKey((prevKey) => prevKey + 1);
        }}
      />
    )}

    {selectedApplication && (
      <ScheduleInterviewModal
        application={selectedApplication}
        onClose={() => setSelectedApplication(null)}
        onInterviewScheduled={() => {
          setSelectedApplication(null);
          setRefreshKey((prevKey) => prevKey + 1);
        }}
      />
    )}

    {interviewToDelete && (
      <ConfirmDeleteModal
        itemName={interviewToDelete.position}
        itemType="Interview"
        onCancel={() => setInterviewToDelete(null)}
        onConfirm={handleDeleteInterview}
      />
    )}
  </section>
);
};

export default InterviewsList;