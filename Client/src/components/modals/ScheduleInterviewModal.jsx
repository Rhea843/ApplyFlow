import { createPortal } from 'react-dom';
import ScheduleInterviewForm from '../interviews/ScheduleInterviewForm';

function ScheduleInterviewModal({
  application,
  onClose,
  onInterviewScheduled,
}) {
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-xl p-6 shadow-xl">
        <ScheduleInterviewForm
          application={application}
          onClose={onClose}
          onInterviewScheduled={onInterviewScheduled}
        />
      </div>
    </div>,
    document.body
  );
}

export default ScheduleInterviewModal;