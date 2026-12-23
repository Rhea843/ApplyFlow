import { Link } from 'react-router-dom';

function ApplicationCard({application, onEdit, onDelete, onSchedule, hasInterviews = false,}) {

  const statusStyles = {
    Applied: 'bg-[#0088FF]',
    Interview: 'bg-[#FFCC00]',
    Offer: 'bg-[#34C759]',
    Rejected: 'bg-[#FF383C]',
  };

  return (
  
    <div className='relative flex justify-between bg-[#CAD2C5] border border-gray-400 rounded-md p-4 shadow-md'>

      <Link
        to={`/applications/${application.id}`}
        className="absolute inset-0 rounded-md"
        aria-label={`View details for ${application.position} at ${application.company_name}`}
      />
      
      <div className='flex flex-col gap-1.5'>
        <h2 className='font-semibold text-lg capitalize'>{application.position}</h2>
        <p className='text-sm font-medium capitalize'>{application.company_name}</p>
        <p className='text-sm font-medium capitalize'>{application.application_location}</p>
        <p className='text-sm'>{application.date_applied}</p>
      </div>

      <div className="relative z-10">

        <div className="flex justify-end">
          <p className={`inline-block rounded-full px-4 py-2 text-sm font-medium ${statusStyles[application.status]}`}>
            {application.status}
          </p>
        </div>
        
        <div className='flex gap-3 mt-3 justify-end'>

          

          <button className='text-sm font-medium'  onClick={() => onEdit(application)}>Edit</button>

          <button className='text-sm text-red-500 font-medium' onClick={() => onDelete(application)}>Delete</button>
        </div>

        {application.status === 'Interview' && (
            <button className='text-sm font-medium mt-2' onClick={() => onSchedule(application)}>
              {hasInterviews ? 'Add Interview' : 'Schedule Interview'}
            </button>
          )}
      </div>

    </div>
       
   
  )
}

export default ApplicationCard
