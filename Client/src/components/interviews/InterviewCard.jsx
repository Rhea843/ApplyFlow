const InterviewCard = ({ interview, onEdit, onScheduleAnother,  onDelete, }) => {

  const statusStyles = {
    Scheduled: 'bg-[#0088FF]/50',
    Completed: 'bg-[#34C759]/50',
    Cancelled: 'bg-[#FF383C]/50',
    Rescheduled: 'bg-[#FFCC00]/50',
  };

  return (
    <article className="bg-[#CAD2C5] border border-gray-400 rounded-md p-4 shadow-md">
      <div className="flex justify-between">

        <div className="flex flex-col gap-2">
          <h2 className="font-semibold text-lg capitalize">
            {interview.position}
          </h2>

          <p className="text-medium font-medium capitalize">
            {interview.company_name}
          </p>
        
          <p className="text-sm mt-1 font-medium">
            Date: <span className="font-normal">{interview.interview_date}</span>
          </p>

          <p className="text-sm font-medium">
            Time: <span className="font-normal">{interview.interview_time}</span>
          </p>


          {interview.location && (
            <p className="text-sm font-medium">
              Location: <span className="font-normal">{interview.location}</span> 
            </p>
          )}

          {interview.notes && (
            <p className="text-sm mt-1 font-medium">
              Notes: <span className="font-normal">{interview.notes}</span> 
            </p>
          )}
       </div>

       <div className="flex flex-col gap-2">
          <div className="flex justify-start">
            <p
            className={`inline-block rounded-full px-4 py-2 text-sm font-medium ${
              statusStyles[interview.status] || 'bg-gray-300'
              }`}
            >
              {interview.status}
            </p>
          </div>
        

          <p className="text-sm font-medium">Interview Type:
            <span className="font-normal ml-1">{interview.interview_type}</span>
          </p>

          {interview.timezone && (
            <p className="text-sm font-medium">
              Timezone: <span className="font-normal">{interview.timezone}</span> 
            </p>
          )}

          {interview.meeting_link && (
            <a
              href={interview.meeting_link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-700 underline"
            >
              Join interview
            </a>
          )}

          <div className="flex gap-2">

            {interview.status === 'Scheduled' && onEdit && (
              <button
                type="button"
                onClick={onEdit}
                className="text-sm font-medium hover:text-[#0088FF]/90"
              >
                Edit
              </button>
            )}

            {interview.status === 'Scheduled' && onDelete && (
              <button className="text-sm font-medium text-red-500 hover:text-[#0088FF]/90 "
                type="button"
                onClick={onDelete}>
                Delete
              </button>
            )}

          </div>

          <div className="flex gap-2">
            <button className="text-sm font-medium text-green-800 hover:text-[#0088FF]/90">Completed</button>
            <button className="text-sm font-medium text-red-500 hover:text-[#0088FF]/90 ">Cancelled </button>
            
        
          </div>

          <div className="flex gap-2">

            <button className="text-sm font-medium hover:text-[#0088FF]/90">Reschedule</button>
            
            {interview.status === 'Scheduled' && onScheduleAnother && (
              <button
                type="button"
                onClick={onScheduleAnother}
                className="text-sm font-medium hover:text-[#0088FF]/90"
              >
              Add Interview
              </button>
            )}
          </div>
        </div>
      </div>

      
    </article>
  );
};

export default InterviewCard;