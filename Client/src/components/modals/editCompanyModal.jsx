import { createPortal } from 'react-dom';
import EditCompanyForm from '../companies/EditCompanyForm';

function EditCompanyModal({ onClose, company, onCompanyEdited }) {
  return createPortal (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white w-full max-w-lg rounded-xl p-6 shadow-xl">
       <EditCompanyForm
          company={company}
          onClose={onClose}
          onCompanyEdited={onCompanyEdited}
        />
      </div>
    </div>,
    document.body
  )
}
export default EditCompanyModal;
