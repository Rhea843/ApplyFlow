import { createPortal } from 'react-dom';
import EditApplicationForm from '../applications/EditApplicationForm';

function EditApplicationModal({ onClose, application, onApplicationEdited, onCreateCompany }) {
  return createPortal (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white w-full max-w-lg rounded-xl p-6 shadow-xl">
       <EditApplicationForm
          application={application}
          onClose={onClose}
          onApplicationEdited={onApplicationEdited}
          onCreateCompany={onCreateCompany}
        />
      </div>
    </div>,
    document.body
  )
}
export default EditApplicationModal;
