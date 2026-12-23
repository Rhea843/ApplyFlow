import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getCompanies } from '../../services/company';
import { ChevronDown } from 'lucide-react';
import  { getApplicationById, updateApplication } from '../../services/application'


function EditApplicationForm({ onClose, application, onApplicationEdited, onCreateCompany }) {
  const [formData, setFormData] = useState({
    companyid: '',
    position: '',
    location: '',
    dateapplied: '',
    status: 'Applied',
  });
  
  const [isApplicationLoading, setIsApplicationLoading] = useState(true);
  const [companies, setCompanies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const { token } = useAuth();

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const data = await getCompanies(token);
        setCompanies(data);
      } catch (error) {
        console.error(error.message);
      } finally {
        setIsLoading(false);
      }
    };

    if (token) {
      fetchCompanies();
    } else {
      setIsLoading(false);
    }
  }, [token]);


  useEffect(() => {
    const fetchApplication = async () => {
      try {
        const data = await getApplicationById(application.id, token);

        setFormData({
          companyid: data.companyid,
          position: data.position,
          location: data.location,
          dateapplied: data.dateapplied,
          status: data.status,
        });

      } catch (error) {
        setSubmitError(error.message);
      } finally {
        setIsApplicationLoading(false);
      }
    };

    if (token && application?.id) {
      fetchApplication();
    }
  }, [application, token]);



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

      await updateApplication({
        id: application.id,
        applicationData: formData,
        token,
      });

      onApplicationEdited();
      onClose();

    } catch (error) {
      setSubmitError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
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
        
        <h2 className="text-2xl font-bold text-[#354F52] heading mb-4 text-center">Edit Application</h2>
          
        <label htmlFor='companyName' className="block text-sm font-medium text-[#2e2e2e] mb-1">Company</label>
        <div className="relative">
          <select 
            id='companyName' 
            name='companyid' 
            value={formData.companyid} 
            onChange={handleChange}
            className="w-full appearance-none mb-4 border border-gray-500 rounded-lg p-3 pr-10"
            required
          >
            <option value="">Select a company</option>

            {isLoading ? (
              <option value="" disabled>Loading companies...</option>
            ) : companies.length === 0 ? (
              <option value="" disabled>
                No companies available. Add a company first.
              </option>
            ) : (
              companies.map((company) => (
                <option key={company.id} value={company.id}>
                  {company.name} - {company.location}
                </option>
              ))
            )}
          </select>

          <ChevronDown size={18} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-600"/>
        </div>
        <p className='text-gray-500 text-sm text-right'>
          Not an existing company? 
          <button
            type="button"
            onClick={onCreateCompany}
            className="font-semibold text-[#0088FF] hover:underline"
          >
            Create company
          </button>
        </p>

        <label htmlFor='role' className="block text-sm font-medium text-[#2e2e2e] mb-1">Role</label>
        <input
          type="text"
          id="role"
          name="position"
          value={formData.position}
          onChange={handleChange}
          placeholder='Enter role e.g product designer'
          required
          className='w-full mb-4 border border-gray-500 rounded-lg p-3'
        />

        <label htmlFor='location' className="block text-sm font-medium text-[#2e2e2e] mb-1">Location</label>
        <input
          type="text"
          id="location"
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder = 'Enter job location e.g. Lagos or Remote.'
          required
          className='w-full mb-4 border border-gray-500 rounded-lg p-3'
        />

        <label htmlFor="dateapplied" className="block text-sm font-medium text-[#2e2e2e] mb-1">Date</label>
        <input
          type="date"
          id="dateapplied"
          name="dateapplied"
          value={formData.dateapplied}
          onChange={handleChange}
          required
          className="w-full mb-4 border border-gray-500 rounded-lg p-3"
        />

        <label htmlFor="status" className="block text-sm font-medium text-[#2e2e2e] mb-1">Status</label>
        <div className="relative">

          <select 
            id='status' 
            name='status' 
            value={formData.status} 
            onChange={handleChange}
            className="w-full appearance-none mb-4 border border-gray-500 rounded-lg p-3 pr-10"
          >
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Offer">Offer</option>
            <option value="Rejected">Rejected</option>
          </select>

          <ChevronDown size={18} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-600"/>
        </div>

        {submitError && <p role="alert" className='text-red-500 text-sm'>{submitError}</p>}

        <div className='flex justify-center'>
          <button
            type="submit"
            disabled={isSubmitting || isLoading || isApplicationLoading || companies.length === 0 || Boolean(submitError) }
            className="bg-[#354F52] text-[#fafafa] text-lg px-6 py-2 shadow-sm disabled:opacity-50 rounded-xl"
          >
            {isSubmitting ? 'Saving edit...' : 'Save Edit'}
          </button>
        </div>

      </form>
   </>
   
    
  );
}

export default EditApplicationForm;