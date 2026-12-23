import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getCompanies, deleteCompany } from '../../services/company';
import { Link } from 'react-router-dom';
import CompanyModal from '../modals/addCompanyModal';
import EditCompanyModal from '../modals/editCompanyModal';
import ConfirmDeleteModal from '../modals/ConfirmDeleteModal';


function Companies() {
  const [companies, setCompanies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [isCompanyModalOpen, setIsCompanyModalOpen] = useState(false);
  const [companyToDelete, setCompanyToDelete] = useState(null);
  const [companyToEdit, setCompanyToEdit] = useState(null);
  const [deleteError, setDeleteError] = useState('');

  const { token } = useAuth();

  const fetchCompanies = useCallback (async () =>{
    
    try{
      setIsLoading(true);

      setError('');

      const data = await getCompanies(token);

      setCompanies(data);

    }catch(error){
      setError(error.message)

      }finally{
      setIsLoading(false)
    };
  }, [token])

  useEffect(() => {
    if (!token) {
      setIsLoading(false);
      return;
    }

    fetchCompanies();

  }, [fetchCompanies]);

  const handleDeleteCompany = async () => {
    if (!companyToDelete) return;

    try {
      setDeleteError('');
      await deleteCompany(companyToDelete.id, token);
      setCompanyToDelete(null);
      await fetchCompanies();
    } catch (error) {
      setCompanyToDelete(null);
      setDeleteError(error.message);
    }
  };

  const filteredCompanies = companies.filter((company) =>
    company.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    company.industry?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    company.location?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    if (!deleteError) return;

    const timer = setTimeout(() => {
      setDeleteError('');
    }, 3000);

    return () => clearTimeout(timer);
  }, [deleteError]);

  return (
    
    <div>
     <div className='flex justify-between p-4 '>
        <h1 className="heading text-xl font-semibold ">
          Companies
        </h1>

        <button
          onClick={() => setIsCompanyModalOpen(true)}
          className="bg-[#354F52] p-2 text-[#f4f4f4] text-md rounded-md shadow-2xl"
        >
          Add Company
        </button>
      </div>

      <div className="bg-[#fafafa] p-4 border border-[#354F52] mx-4 rounded-md">

        <div className='flex justify-end pb-2'>
          <input
          type="search"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="Search companies..."
          className="outline-none text-sm border pl-2 border-gray-500 w-80 h-10 rounded-lg"
        />
        </div>

        {deleteError && (
          <p role="alert" className="text-red-500 text-sm m-3">
            {deleteError}
          </p>
        )}
        {isLoading ? (
            <p>Companies loading...</p>
          ) : error ? (
            <p className="text-red-500">{error}</p>
          ) : companies.length === 0 ? (
            <p className='text-gray-500 text-center p-4'>No company available.</p>
          ) : filteredCompanies.length === 0 ?(
            <p className='text-gray-500 text-center p-4'> No companies match your search.</p>
          ):(
          <div className="space-y-3 px-2 pb-2">
          {filteredCompanies.map((company) => (
             <div key={company.id} className='flex justify-between bg-[#CAD2C5] border border-gray-400 rounded-md p-4 shadow-md'>
                <div className='flex flex-col gap-1.5'>
                  <h2 className='font-semibold text-lg capitalize'>{company.name}</h2>
                  <p className='text-sm font-medium capitalize'>{company.industry}</p>
                  <p className='text-sm font-medium capitalize'>{company.location}</p>
                  <p className='text-sm text-gray-600'>{company.website}</p>
                </div>

                <div className='flex flex-col gap-2'>
                  <button
                    className='rounded-full px-4  py-2 text-sm font-medium bg-[#34C759]'>
                    Apply
                  </button>

                  <Link
                    to={`/applications?company=${encodeURIComponent(company.name)}`}
                    className="text-sm text-gray-600 hover:underline"
                  >
                    View application history
                  </Link>
                  
                  <div className='flex gap-3 justify-end'>
                    <button className='text-sm' onClick={() => setCompanyToEdit(company)}>Edit</button>
                  <button className='text-sm text-red-500' onClick={() => setCompanyToDelete(company)}>Delete</button>
                </div>
             </div>
          </div>
        ))}
      </div>

      )}

      {isCompanyModalOpen && (
        <CompanyModal
          onClose={() => setIsCompanyModalOpen(false)}
          onCompanyCreated={async () => {
            setIsCompanyModalOpen(false);
            await fetchCompanies();
          }}
        />
      )}

      {companyToEdit && (
        <EditCompanyModal
          company={companyToEdit}
          onClose={() => setCompanyToEdit(null)}
          onCompanyEdited={async () => {
            setCompanyToEdit(null);
            await fetchCompanies();
          }}
        />
      )}

      {companyToDelete && (
        <ConfirmDeleteModal
          itemName={companyToDelete.name}
          itemType="company"
          onCancel={() => setCompanyToDelete(null)}
          onConfirm={handleDeleteCompany}
        />
      )}

      </div>
    </div>
  );
}

export default Companies;