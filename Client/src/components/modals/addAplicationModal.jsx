import { createPortal } from 'react-dom';
import ApplicationForm from '../applications/ApplicationForm';

function ApplicationModal({ onClose, onApplicationCreated, onCreateCompany }) {
  return createPortal (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white w-full max-w-lg rounded-xl p-6 shadow-xl">
       <ApplicationForm
          onClose={onClose}
          onApplicationCreated={onApplicationCreated}
          onCreateCompany={onCreateCompany}
        />
      </div>
    </div>,
    document.body
  )
}
export default ApplicationModal;
