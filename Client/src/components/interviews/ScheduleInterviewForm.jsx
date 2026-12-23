import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { createInterview, updateInterview} from '../../services/interview';

function ScheduleInterviewForm({ application, interview, onClose, onInterviewScheduled }) {
  const { token } = useAuth();

  const [formData, setFormData] = useState({
    interview_date: interview?.interview_date?.slice(0, 10) || '',
    interview_time: interview?.interview_time?.slice(0, 5) || '',
    timezone: interview?.timezone || 'Africa/Lagos',
    interview_type: interview?.interview_type || '',
    location: interview?.location || '',
    meeting_link: interview?.meeting_link || '',
    notes: interview?.notes || '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setIsSubmitting(true);
      setSubmitError('');

      const interviewData = {
        ...formData,
        location: formData.location || null,
        meeting_link: formData.meeting_link || null,
        notes: formData.notes || null,
      };

      if (interview) {
        await updateInterview({
          id: interview.id,
          interviewData,
          token,
        });
      } else {
        await createInterview({
          interviewData: {
            ...interviewData,
            application_id: application.id,
          },
          token,
        });
      }

      await onInterviewScheduled();
      onClose();

    } catch (error) {
      setSubmitError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={onClose}
          className="text-[#FF383C] text-sm"
        >
          Cancel
        </button>
      </div>

      <h2 className="text-2xl font-bold text-[#354F52] heading mb-4 text-center">
       {interview ? 'Edit Interview' : 'Schedule Interview'}
      </h2>


      <div>
        <label
          htmlFor="interview_date"
          className="block text-sm font-medium mb-1"
        >
          Interview Date
        </label>

        <input
          type="date"
          id="interview_date"
          name="interview_date"
          value={formData.interview_date}
          onChange={handleChange}
          required
          className="w-full mb-4 border border-gray-500 rounded-lg p-3"
        />
      </div>

      <div>
        <label
          htmlFor="interview_time"
          className="block text-sm font-medium mb-1"
        >
          Interview Time
        </label>

        <input
          type="time"
          id="interview_time"
          name="interview_time"
          value={formData.interview_time}
          onChange={handleChange}
          required
          className="w-full mb-4 border border-gray-500 rounded-lg p-3"
        />
      </div>

      <div>
        <label
          htmlFor="timezone"
          className="block text-sm font-medium mb-1"
        >
          Timezone
        </label>

        <select
          id="timezone"
          name="timezone"
          value={formData.timezone}
          onChange={handleChange}
          required
          className="w-full mb-4 border border-gray-500 rounded-lg p-3"
        >
          <option value="Africa/Lagos">Africa/Lagos (WAT)</option>
          <option value="Europe/Berlin">Europe/Berlin (CET/CEST)</option>
          <option value="Europe/London">Europe/London (GMT/BST)</option>
          <option value="America/New_York">America/New_York (ET)</option>
          <option value="Asia/Dubai">Asia/Dubai (GST)</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="interview_type"
          className="block text-sm font-medium mb-1"
        >
          Interview Type
        </label>

        <select
          id="interview_type"
          name="interview_type"
          value={formData.interview_type}
          onChange={handleChange}
          required
          className="w-full mb-4 border border-gray-500 rounded-lg p-3"
        >
          <option value="">Select interview type</option>
          <option value="Gneral">General</option>
          <option value="HR/Screening">HR/Screening</option>
          <option value="Panel">Panel</option>
          <option value="Technical">Technical</option>
          <option value="Others">Others</option>
        </select>
      </div>

      <div>
        <label htmlFor="location" className="block text-sm font-medium mb-1">
          Location (Optional)
        </label>

        <input
          type="text"
          id="location"
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="e.g. Victoria Island, Lagos"
          className="w-full mb-4 border border-gray-500 rounded-lg p-3"
        />
      </div>

      <div>
        <label htmlFor="meeting_link" className="block text-sm font-medium mb-1">
          Meeting Link (Optional)
        </label>

        <input
          type="url"
          id="meeting_link"
          name="meeting_link"
          value={formData.meeting_link}
          onChange={handleChange}
          placeholder="https://meet.google.com/..."
          className="w-full mb-4 border border-gray-500 rounded-lg p-3"
        />
      </div>

      <div>
        <label htmlFor="notes" className="block text-sm font-medium mb-1">
          Notes (Optional)
        </label>

        <textarea
          id="notes"
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          placeholder="Add interview preparation notes..."
          rows={3}
          className="w-full mb-4 border border-gray-500 rounded-lg p-3"
        />
      </div>


      {submitError && (
        <p role="alert" className="text-red-500 text-sm mb-4">
          {submitError}
        </p>
      )}

    <div className="flex justify-center">
      
      <button
        type="submit"
        disabled={isSubmitting}
        className="bg-[#354F52] text-white px-5 py-2 rounded-lg disabled:opacity-50"
      >
        {isSubmitting
          ? interview ? 'Saving...' : 'Scheduling...'
          : interview ? 'Save Changes' : 'Schedule Interview'
        }
      </button>
    </div>
    </form>
  );
}

export default ScheduleInterviewForm;