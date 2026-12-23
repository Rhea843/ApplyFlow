import InterviewsList from '../interviews/InterviewsList';

const ScheduledInterviews = () => {
  return (
    <div>
     
      <h1 className="text-2xl font-semibold px-4 pt-2">
        Scheduled Interviews
      </h1>

      <div className='p-4'>
        <InterviewsList status="Scheduled" />
      </div>

      
    </div>
  );
};

export default ScheduledInterviews;