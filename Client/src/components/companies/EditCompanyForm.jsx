import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { updateCompany } from '../../services/company';
import { ChevronDown } from 'lucide-react';

function EditCompanyForm({ company, onClose, onCompanyEdited }) {
  const [formData, setFormData] = useState({
    name: company?.name || '',
    website: company?.website || '',
    location: company?.location || '',
    industry: company?.industry ||''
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

  const industries = [
    'Technology',
    'Finance & Banking',
    'Healthcare',
    'Education',
    'Government & Public Sector',
    'Media & Entertainment',
    'Retail & E-commerce',
    'Manufacturing',
    'Telecommunications',
    'Real Estate & Construction',
    'Consulting & Professional Services',
    'Logistics & Transportation',
    'Energy & Utilities',
    'Hospitality & Tourism',
    'Agriculture',
    'Other',
  ];

  const { token } = useAuth();

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setIsSubmitting(true);
      setSubmitError('');

      const companyData = {
        ...formData,
        website: formData.website.trim() || undefined,
        location: formData.location.trim() || undefined,
      };

      await updateCompany({
        id: company.id,
        companyData,
        token,
      });

      onCompanyEdited();
      onClose();

    } catch (error) {
      setSubmitError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return(
    <div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={onClose}
          className="text-[#FF383C] text-sm"
        >
          Cancel
        </button>
      </div>
      
      <h2 className="text-2xl font-bold text-[#354F52] heading mb-4 text-center">Edit Company</h2>

      <form onSubmit={handleSubmit}>

        <label htmlFor='companyName' className="block text-sm font-medium text-[#2e2e2e] mb-1">Company Name</label>
        <input
          type="text"
          id="companyName"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder='Enter company name'
          required
          className='w-full mb-4 border border-gray-500 rounded-lg p-3'
        />

        <label htmlFor='website' className="block text-sm font-medium text-[#2e2e2e] mb-1">Website</label>
        <input
          type="url"
          id="website"
          name="website"
          value={formData.website}
          onChange={handleChange}
          placeholder='https://example.com'
          className='w-full mb-4 border border-gray-500 rounded-lg p-3'
        />

        <label htmlFor='location' className="block text-sm font-medium text-[#2e2e2e] mb-1">Location</label>
        <input
          type="text"
          id="location"
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder='e.g lagos, Nigeria'
          className='w-full mb-4 border border-gray-500 rounded-lg p-3'
        />
      
       <div className="relative">
          <select
            id="industry"
            name="industry"
            value={formData.industry}
            onChange={handleChange}
            className="w-full appearance-none mb-4 border border-gray-500 rounded-lg p-3 pr-10"
            required

            >
            <option value="">Select an industry</option>

           {industries.map((industry) => (
              <option key={industry} value={industry}>
                {industry}
              </option>
            ))}
          </select>

          <ChevronDown size={18} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-600"/>
        </div>

        {submitError && <p role="alert" className='text-red-500 text-sm'>{submitError}</p>}

        <div className='flex justify-center'>
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-[#354F52] text-[#fafafa] text-lg px-6 py-2 shadow-sm disabled:opacity-50 rounded-xl"
        >
          {isSubmitting ? 'Saving...' : 'Save Changes'}
        </button>
      </div>

      </form>

    </div>
  )

}

export default EditCompanyForm