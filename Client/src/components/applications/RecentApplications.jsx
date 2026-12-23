import { Link } from 'react-router-dom';
import ApplicationCard from './ApplicationCard';

function RecentApplications({ applications, isLoading, error, searchTerm, onSearchChange, onDelete, onEdit, onSchedule, onHasInterviews, }) {

  return (
    <section>
      <div className="flex justify-between p-4 ">
        <input
          type="search"
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search applications..."
          className="outline-none text-sm border pl-2 border-gray-500 w-80 h-10 rounded-lg"
        />
     
        <Link
        to="/applications"
          className="text-gray-500 text-sm font-medium hover:underline"
        >
          View All
        </Link>
      </div>


      {isLoading ? (
        <p>Recent applications loading...</p>
      ) : error ? (
        <p className="text-red-500">{error}</p>
      ) : applications.length === 0 ? (
        <p className='text-gray-500 text-center p-4'>No applications available.</p>
      ) : (
        <div className="space-y-3 px-2 pb-2">
          {applications.map((application) => (
            <ApplicationCard
              key={application.id}
              application={application}
              onEdit={onEdit}
              onDelete={onDelete}
              onSchedule={onSchedule}
              hasInterviews={onHasInterviews(application.id)}
            />
          ))}
        </div>

      )}      

      
    </section>
  );
}

export default RecentApplications;