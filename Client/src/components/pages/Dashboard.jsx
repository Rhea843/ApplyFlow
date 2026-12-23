import MetricCard from "../dashboard/MetricCard";
import { useState, useEffect, useCallback } from "react";
import { useAuth } from '../../context/AuthContext';
import { getDashboardStats } from '../../services/dashboard';
import ApplicationModal from '../modals/addAplicationModal';
import { getApplications, deleteApplication } from "../../services/application";
import RecentApplications from "../applications/RecentApplications";
import CompanyModal from '../modals/addCompanyModal';
import ConfirmDeleteModal from '../modals/ConfirmDeleteModal';
import EditApplicationModal from "../modals/EditApplicationModal";
import { getInterviews } from '../../services/interview';
import ScheduleInterviewModal from '../modals/ScheduleInterviewModal';
import {
  BriefcaseBusiness,
  CalendarDays,
  ChartNoAxesCombined
} from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('')
  const [searchTerm, setSearchTerm] = useState('');

  const [isApplicationModalOpen, setIsApplicationModalOpen] = useState(false);
  const [isCompanyModalOpen, setIsCompanyModalOpen] = useState(false);

  const [applications, setApplications] = useState([]);
  const [isApplicationsLoading, setIsApplicationsLoading] = useState(true);
  const [applicationsError, setApplicationsError] = useState('');
  const [deleteError, setDeleteError] = useState('');
  const [applicationToDelete, setApplicationToDelete] = useState(null);
  const [applicationToEdit, setApplicationToEdit] = useState(null);
  const [interviews, setInterviews] = useState([]);
  const [applicationToSchedule, setApplicationToSchedule] = useState(null);

  const { token } = useAuth();

  const fetchApplications = useCallback (async () =>{

    try{
      setIsApplicationsLoading(true);

      setApplicationsError('');

      const [applicationsResponse, interviewsResponse] = await Promise.all([
        getApplications(token, {
          page: 1,
          limit: 8,
          search: searchTerm,
        }),
        getInterviews(token),
      ]);

      setApplications(applicationsResponse.data);
      setInterviews(interviewsResponse.data);

    }catch(error){
      setApplicationsError(error.message)

      }finally{
      setIsApplicationsLoading(false)
    };
  }, [token, searchTerm]);

  useEffect(() => {
    if (!token) {
      setIsApplicationsLoading(false);
      return;
    }
   
    fetchApplications()
      
  }, [fetchApplications]);

  const fetchStats = useCallback (async () =>{

    try{
      setIsLoading(true);

      setError('');

      const data = await getDashboardStats(token);

      setStats(data);

    }catch(error){
      setError(error.message)

      }finally{
      setIsLoading(false)
    };
  }, [token])

  useEffect(() => {
    if (!token) {
      setIsLoading(false);
      return;
    }
   
    fetchStats()
      
  
  }, [fetchStats]);


  const handleDeleteApplication = async (id) => {

    if (!applicationToDelete) return;

    try {
      setDeleteError('');

      await deleteApplication(applicationToDelete.id, token);
      
      setApplicationToDelete(null);
      await fetchApplications();
      await fetchStats();
    } catch (error) {
      setApplicationToDelete(null);
      setDeleteError(error.message);
    }
 };

  if (isLoading) {
   return <p>Loading dashboard...</p>;
  }

 if (error) {
    return <p>{error}</p>;
 }

  return (
    <div>
      <div className="flex justify-between items-center p-2">
        <h1 className="heading text-xl font-semibold p-2 -mb-2">Dashboard</h1>
        <button
          onClick={() => setIsApplicationModalOpen(true)}
          className="bg-[#354F52] p-2 text-[#f4f4f4] text-md rounded-md shadow-2xl"
        >
          Add Application
        </button>
      </div>

      {isApplicationModalOpen && (
        <ApplicationModal
          onClose={() => setIsApplicationModalOpen(false)}
          onCreateCompany={() => {
            setIsApplicationModalOpen(false);
            setIsCompanyModalOpen(true);
          }}
          onApplicationCreated={async () => {
            setIsApplicationModalOpen(false);
            await fetchApplications();
          }}
        />
      )}

      {isCompanyModalOpen && (
        <CompanyModal
          onClose={() => setIsCompanyModalOpen(false)}
          onCompanyCreated={() => {
            setIsCompanyModalOpen(false);
          }}
        />
      )}

      {applicationToEdit && (
        <EditApplicationModal
          application={applicationToEdit}
          onClose={() => setApplicationToEdit(null)}
          onApplicationEdited={async () => {
            setApplicationToEdit(null);
            await fetchApplications();
            await fetchStats();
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
            await fetchStats();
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
      
      {/* metric card */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-2">
        <MetricCard
          icon={<BriefcaseBusiness size={22} />}
          title="Active Applications"
          value={stats.activeApplications}
          description="Applications currently in progress" 
        />
        <MetricCard 
          icon={<CalendarDays size={22} />}
          title="Scheduled Applications"
          value={stats.scheduledInterviews}
          description="Interviews scheduled for upcoming dates" 
        />
        <MetricCard
          icon={<ChartNoAxesCombined size={22} />}
          title="Success Rate"
          value={`${stats.successRate}%`}
          description="Percentage of applications resulting in offers"
        />
      </div>

      {/* recent applications */}

      <h2 className="text-xl font-semibold heading ml-4 my-3">Recent Application</h2>

      {deleteError && (
        <p className="text-red-500 text-sm mx-4 mb-2">
          {deleteError}
        </p>
      )}

      <div className="bg-[#fafafa] border border-[#354F52] mx-4 rounded-md">
        <RecentApplications
          applications={applications}
          isLoading={isApplicationsLoading}
          error={applicationsError}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          onDelete={(application) => setApplicationToDelete(application)}
          onEdit={(application) => setApplicationToEdit(application)}
          onSchedule={(application) => setApplicationToSchedule(application)}
          onHasInterviews={(applicationId) =>
            interviews.some((interview) => interview.application_id === applicationId)
          }
        />
      </div>
    </div>
  );
};

export default Dashboard;