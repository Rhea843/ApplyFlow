import { useEffect, useState, useCallback } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getApplications } from '../../services/application';
import ApplicationCard from './ApplicationCard';
import { deleteApplication } from '../../services/application';
import ConfirmDeleteModal from '../modals/ConfirmDeleteModal';
import EditApplicationModal from '../modals/EditApplicationModal';
import CompanyModal from '../modals/addCompanyModal';
import ScheduleInterviewModal from '../modals/ScheduleInterviewModal';
import { getInterviews } from '../../services/interview';

const ApplicationsList = ({ status, title, company }) => {
  const { token } = useAuth();

  const [applications, setApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [applicationToEdit, setApplicationToEdit] = useState(null);
  const [applicationToDelete, setApplicationToDelete] = useState(null);
  const [deleteError, setDeleteError] = useState('');
  const [isCompanyModalOpen, setIsCompanyModalOpen] = useState(false);
  const [applicationToSchedule, setApplicationToSchedule] = useState(null);
  const [interviews, setInterviews] = useState([]);

  const handleScheduleInterview = (application) => {
    setApplicationToSchedule(application);
  };


  const fetchApplications = useCallback(async () => {
  try {
    setIsLoading(true);
    setError('');

    const [applicationsResponse, interviewsResponse] = await Promise.all([
      getApplications(token, {
        page: 1,
        limit: 10,
        ...(status && { status }),
        ...(searchTerm && { search: searchTerm }),
        ...(company && { company }),
      }),
      getInterviews(token),
    ]);

  setApplications(applicationsResponse.data);
  setInterviews(interviewsResponse.data);

    setApplications(applicationsResponse.data);

    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  }, [token, status, searchTerm, company]);

  useEffect(() => {
    if (token) {
      fetchApplications();
    }
  }, [token, fetchApplications]);

  const handleDeleteApplication = async () => {
    if (!applicationToDelete) return;

    try {
      setDeleteError('');

      await deleteApplication(applicationToDelete.id, token);

      setApplicationToDelete(null);
      await fetchApplications();
    } catch (error) {
      setDeleteError(error.message);
    }
  };

  const handleEditApplication = (application) => {
    setApplicationToEdit(application);
  };

  return (
    <section>
      <div className="flex justify-between items-center p-4">
        <h1 className="heading text-xl font-semibold">
          {title}
        </h1>

        <input
          type="search"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="Search applications..."
          className="outline-none text-sm border pl-2 border-gray-500 w-80 h-10 rounded-lg"
        />
      </div>

      <div className="bg-[#fafafa] border border-[#354F52] mx-4 rounded-md p-4">
        {isLoading ? (
          <p>Loading applications...</p>
        ) : error ? (
          <p>{error}</p>
        ) : applications.length === 0 ? (
          <p>No applications available.</p>
        ) : (
          <div className="space-y-3">
            {applications.map((application) => (
              <ApplicationCard
                key={application.id}
                application={application}
                onEdit={handleEditApplication}
                onDelete={(application) => setApplicationToDelete(application)}
                onSchedule={handleScheduleInterview}
                hasInterviews={interviews.some(
                  (interview) => interview.application_id === application.id
                )}
              />
            ))}
          </div>
       )}
     </div>

     {applicationToEdit && (
        <EditApplicationModal
          application={applicationToEdit}
          onClose={() => setApplicationToEdit(null)}
          onApplicationEdited={async () => {
            setApplicationToEdit(null);
            await fetchApplications();
          }}
          onCreateCompany={() => {
            setApplicationToEdit(null);
            setIsCompanyModalOpen(true);
          }}
        />
      )}

      {applicationToSchedule && (
        <ScheduleInterviewModal
          application={applicationToSchedule}
          onClose={() => setApplicationToSchedule(null)}
          onInterviewScheduled={async () => {
            setApplicationToSchedule(null);
            await fetchApplications();
          }}
        />
      )}


      {applicationToDelete && (
        <ConfirmDeleteModal
          itemName={applicationToDelete.position}
          itemType="application"
          onCancel={() => setApplicationToDelete(null)}
          onConfirm={handleDeleteApplication}
        />
      )}

      {isCompanyModalOpen && (
        <CompanyModal
          onClose={() => setIsCompanyModalOpen(false)}
          onCompanyCreated={() => setIsCompanyModalOpen(false)}
        />
      )}

      {deleteError && (
        <p className="text-red-500 text-sm mx-4 mb-2">
          {deleteError}
        </p>
      )}
            
    </section>
  );
};

export default ApplicationsList;