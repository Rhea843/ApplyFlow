
import { createPortal } from 'react-dom';
import ScheduleInterviewForm from '../interviews/ScheduleInterviewForm';

function EditScheduleInterviewModal({ interview, onClose, onInterviewUpdated }) {
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-xl p-6 shadow-xl">
        <ScheduleInterviewForm
          interview={interview}
          onClose={onClose}
          onInterviewScheduled={onInterviewUpdated}
        />
      </div>
    </div>,
    document.body
  );
}

export default EditScheduleInterviewModal;
