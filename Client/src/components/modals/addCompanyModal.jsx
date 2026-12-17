import { createPortal } from 'react-dom';
import CompanyForm from '../companies/companyForm';

function CompanyModal({ onClose, onCompanyCreated }) {
  return createPortal (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white w-full max-w-lg rounded-xl p-6 shadow-xl">
       <CompanyForm
          onClose={onClose}
          onCompanyCreated={onCompanyCreated}
        />
      </div>
    </div>,
    document.body
  )
}
export default CompanyModal;
