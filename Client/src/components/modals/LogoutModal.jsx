import { createPortal } from 'react-dom';

const LogoutModal = ({ onCancel, onConfirm }) => {
  return createPortal (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="logout-title"
        className="w-full max-w-md rounded-xl bg-[#CAD2C5] p-8 shadow-xl"
      >
        <h2 id="logout-title" className="text-2xl font-semibold text-center">
          Confirm Logout
        </h2>

        <p className="mt-4 text-sm text-gray-600 text-center ">
          Are you sure you want to log out of your account?
        </p>

        <div className="flex gap-5 justify-end mt-4">
          <button type="button" onClick={onCancel} className=" border border-[#354F52] px-4 py-2 text-[#2e2e2e] rounded-lg">Cancel</button>
          <button type="button" onClick={onConfirm} className="bg-[#FF383C] px-4 py-2 text-[#f4f4f4] rounded-lg hover:bg-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600">Logout</button> 
        </div>
      </div>
    </div>,
    document.body
  );
};

export default LogoutModal;