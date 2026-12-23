import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getApplicationById, getApplicationActivities, } from '../../services/application';
import { getInterviews, deleteInterview } from '../../services/interview';
import InterviewCard from '../interviews/InterviewCard';
import ScheduleInterviewModal from '../modals/ScheduleInterviewModal';
import EditScheduleInterviewModal from '../modals/EditScheduleInterviewModal';
import ConfirmDeleteModal from '../modals/ConfirmDeleteModal';

const ApplicationDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { token } = useAuth();

  const [application, setApplication] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const [activities, setActivities] = useState([]);
  const [isActivitiesLoading, setIsActivitiesLoading] = useState(true);
  const [activitiesError, setActivitiesError] = useState('');
  const [interviews, setInterviews] = useState([]);
  const [isInterviewsLoading, setIsInterviewsLoading] = useState(true);
  const [interviewsError, setInterviewsError] = useState('');

  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [interviewRefreshKey, setInterviewRefreshKey] = useState(0);
  const [selectedInterview, setSelectedInterview] = useState(null);

  const [interviewToDelete, setInterviewToDelete] = useState(null); 

  const handleDeleteInterview = async () => {
  try {
    await deleteInterview({
      id: interviewToDelete.id,
      token,
    });

    setInterviewToDelete(null);
    setInterviewRefreshKey((prevKey) => prevKey + 1);
  } catch (error) {
    setInterviewsError(error.message);
    setInterviewToDelete(null);
  }
};

  useEffect(() => {
    const fetchApplication = async () => {
      try {
        setIsLoading(true);
        setError('');

        const data = await getApplicationById(id, token);
        setApplication(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }

      try {
        setIsActivitiesLoading(true);
        setActivitiesError('');

        const activityData = await getApplicationActivities(id, token);
        setActivities(activityData.data);
      } catch (error) {
        setActivitiesError(error.message);
      } finally {
        setIsActivitiesLoading(false);
      }

      try {
        setIsInterviewsLoading(true);
        setInterviewsError('');

        const interviewData = await getInterviews(token);

        const applicationInterviews = interviewData.data.filter(
          (interview) => interview.application_id === id
        );

        setInterviews(applicationInterviews);
      } catch (error) {
        setInterviewsError(error.message);
      } finally {
        setIsInterviewsLoading(false);
      }
    };

    if (token && id) {
      fetchApplication();
    }
  }, [id, token, interviewRefreshKey]);

  if (isLoading) {
    return <p className="p-6">Loading application details...</p>;
    }

    if (error) {
      return <p className="p-6 text-red-500">{error}</p>;
    }

    if (!application) {
      return <p className="p-6">Application not found.</p>;
  }

  const statusStyles = {
    Applied: 'text-[#0088FF]',
    Interview: 'text-[#FFCC00]',
    Offer: 'text-[#34C759]',
    Rejected: 'text-[#FF383C]',
  };


  return (
    <section className="p-6">
      
      <button
        onClick={() => navigate(-1)}
        className="text-gray-600 hover:text-gray-900 transition-colors"
      >
        ← Back
      </button>

      <div className="bg-[#fafafa] border border-gray-600 rounded-md p-6 space-y-4 mt-2 shadow-md">

        <h1 className="text-xl font-semibold">
           Application Details
         </h1>

        <div className='flex justify-between bg-[#CAD2C5] border border-gray-400 rounded-md p-4 shadow-md'>

          <div className='flex flex-col gap-3'>
            
            <div>
              <p className="text-sm text-gray-600 font-semibold">Position</p>
              <h2 className="text-medium">
                {application.position}
              </h2>
            </div>

            <div className='flex flex-col gap-1'>
              <p className="text-sm text-gray-600 font-semibold">Company</p>
              <p>{application.company_name}</p>
            </div>

            <div>
              <p className="text-sm text-gray-600 font-semibold">Location</p>
              <p>{application.application_location}</p>
            </div>

          </div>

          <div className='flex flex-col gap-3'>

            <div>
              <p className="text-sm text-gray-600 font-semibold">
                Status
              </p>
              <p
              className={`text-base font-semibold ${statusStyles[application.status]}`}>{application.status}</p>
            </div>

            <div>
              <p className="text-sm text-gray-600 font-semibold">Date Applied</p>
              <p>{application.date_applied}</p>
            </div>

          </div>

        </div>

       

      </div>
      
      
      <div className="bg-[#fafafa] border border-gray-600 rounded-md p-6 space-y-4 mt-2 shadow-md">

        <h2 className="text-lg font-semibold">
         Activity History
       </h2>
       <div className="bg-[#CAD2C5] border border-gray-400 rounded-md p-4 shadow-md">
          {isActivitiesLoading && (
            <p className="text-sm text-gray-500">
              Loading activity history...
            </p>
          )}

          {activitiesError && (
            <p className="text-sm text-red-500">
              {activitiesError}
            </p>
          )}

          {!isActivitiesLoading && !activitiesError && activities.length === 0 && (
            <p className="text-sm text-gray-500 text-center">
              No activity recorded yet.
            </p>
          )}

          {!isActivitiesLoading && !activitiesError && activities.length > 0 && (
            <div className="space-y-6">
              {activities.map((activity) => (
                <div key={activity.id} className="flex gap-4">
                  <div className="mt-2 h-1 w-1 rounded-full bg-black shrink-0" />

                  <div>
                    <p className="font-medium text-gray-800">
                      {activity.description}
                    </p>

                    <p className="text-sm text-gray-500 mt-1">
                      {new Date(activity.created_at).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
       </div>
        
      </div>

      <div className="bg-[#fafafa] border border-gray-600 rounded-md p-6 space-y-4 mt-2 shadow-md">
        <h2 className="text-lg font-semibold p-2">
          Interview Details
        </h2>

        {isInterviewsLoading && (
          <p className="text-sm text-gray-500 text-center">
            Loading interview details...
          </p>
        )}

        {interviewsError && (
          <p className="text-sm text-red-500 text-center">
            {interviewsError}
          </p>
        )}

        {!isInterviewsLoading && !interviewsError && interviews.length === 0 && (
          <p className="text-sm text-gray-500 text-center ">
            No interviews scheduled for this application yet.
          </p>
        )}

        {!isInterviewsLoading && !interviewsError && interviews.length > 0 && (
          <div className="space-y-4">
            {interviews.map((interview) => (
              <InterviewCard
                key={interview.id}
                interview={interview}
                onEdit={() => setSelectedInterview(interview)}
                onScheduleAnother={() => setIsScheduleModalOpen(true)}
                onDelete={() => setInterviewToDelete(interview)}
              />
            ))}
          </div>
        )}

        {isScheduleModalOpen && (
          <ScheduleInterviewModal
            application={application}
            onClose={() => setIsScheduleModalOpen(false)}
            onInterviewScheduled={() => {
              setIsScheduleModalOpen(false);
              setInterviewRefreshKey((prevKey) => prevKey + 1);
            }}
          />
        )}

        {selectedInterview && (
          <EditScheduleInterviewModal
            interview={selectedInterview}
            onClose={() => setSelectedInterview(null)}
            onInterviewUpdated={() => {
              setSelectedInterview(null);
              setInterviewRefreshKey((prevKey) => prevKey + 1);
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
      </div>

     
    </section>
  );
};

export default ApplicationDetails;