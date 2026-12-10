import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import LogoutModal from '../modals/LogoutModal';
import {
  LayoutDashboard,
  BriefcaseBusiness,
  BuildingComplex,
  Settings,
  LogOut,
  ChevronUp,
  ChevronDown
} from 'lucide-react';


const Sidebar = ({ isOpen, onClose }) => {
  const { logout } = useAuth();

  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showApplications, setShowApplications] = useState(false);
  const [showInterviews, setShowInterviews] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setShowLogoutModal(false);
    navigate('/login', { replace: true });
  };

  return (
    <>

     {isOpen && (
        <div
          className="fixed inset-0 top-13 z-30 bg-black/40 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside id="dashboard-sidebar" className={`bg-[#CAD2C5] h-[calc(100dvh-53px)] w-50 md:w-64 shrink-0  border-r border-gray-400  p-4 fixed bottom-0 left-0 z-40 transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:static lg:h-full lg:translate-x-0`}>
      <nav className="flex min-h-full flex-col justify-between heading gap-8">
          <ul className="flex w-full flex-col gap-6">
            <li>
            <NavLink to="/dashboard" end onClick={onClose}>
                {({ isActive }) => (
                  <div className={`flex items-center gap-3 ${isActive ? 'font-semibold' : 'font-normal'}`}>
                    <span className="w-6 flex shrink-0 justify-center">
                      <LayoutDashboard size={16} strokeWidth={isActive ? 2.5 : 1.8} />
                    </span>
                    <span>Dashboard</span>
                  </div>
                )}
              </NavLink>
            </li>
            <li>
              <button
                type="button"
                onClick={() => setShowApplications(!showApplications)}
                className="flex w-full items-center gap-3 text-left"
              >
                <span className="w-6 flex shrink-0 justify-center">
                  <BriefcaseBusiness size={18} />
                </span>

                <span className={`flex w-full items-center gap-3 ${showApplications ? 'font-semibold' : 'font-normal' }`}>Applications</span>

                <span className="ml-auto">
                  {showApplications
                    ? <ChevronUp size={18} />
                    : <ChevronDown size={18} strokeWidth={showApplications ? 2.5 : 1.8} />}
                </span>
              </button>
            </li>

            {showApplications && (
              <ul className="ml-8 flex flex-col gap-3 text-sm">
                <li>
                  <NavLink to="/dashboard/applications" onClick={onClose}>All</NavLink>
                </li>
                <li>
                  <NavLink to="/dashboard/applications?status=Applied" onClick={onClose}>Applied</NavLink>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setShowInterviews(!showInterviews)}
                    className="flex w-full items-center justify-between text-left"
                  >
                    <span className={`flex w-full items-center gap-3 ${showInterviews ? 'font-semibold' : 'font-normal'}`}>Interview</span>

                    {showInterviews
                      ? <ChevronUp size={14} />
                      : <ChevronDown size={14} strokeWidth={showInterviews ? 2.5 : 1.8} />}
                  </button>
                </li>

                {showInterviews && (
                  <ul className="ml-4 flex flex-col gap-3 pl-4">
                    <li>
                      <NavLink to="/dashboard/interviews" onClick={onClose}>All Interviews</NavLink>
                    </li>
                    <li>
                      <NavLink to="/dashboard/interviews?status=Scheduled" onClick={onClose}>Scheduled</NavLink>
                    </li>
                    <li>
                      <NavLink to="/dashboard/interviews?status=Completed" onClick={onClose}>Completed</NavLink>
                    </li>
                    <li>
                      <NavLink to="/dashboard/interviews?status=Cancelled" onClick={onClose}>Cancelled</NavLink>
                    </li>
                    <li>
                      <NavLink to="/dashboard/interviews?status=Rescheduled" onClick={onClose}>Rescheduled</NavLink>
                    </li>
                  </ul>
                )}
                <li>
                  <NavLink to="/dashboard/applications?status=Offer" onClick={onClose}>Offer</NavLink>
                </li>
                <li>
                  <NavLink to="/dashboard/applications?status=Rejected" onClick={onClose}>Rejected</NavLink>
                </li>
              </ul>
            )}
            <li>
              <NavLink to="/dashboard/companies" end onClick={onClose}>
                {({ isActive }) => (
                  <div className={`flex items-center gap-3 ${isActive ? 'font-semibold' : 'font-normal'}`}>
                    <span className="w-6 flex shrink-0 justify-center">
                      <BuildingComplex size={16} strokeWidth={isActive ? 2.5 : 1.8} />
                    </span>
                    <span>Companies</span>
                  </div>
                )}
              </NavLink>
            </li>
          </ul>
          
          <div className="flex w-full flex-col gap-5">
            <ul>
              <li>
                <NavLink to="/dashboard/settings" onClick={onClose} className='flex gap-2'>
                <span className="w-6 flex shrink-0 justify-center">
                  <Settings size={18}/>
                </span>
                <span>Settings</span>
                </NavLink>
              </li>
            </ul>

            <button onClick={() => setShowLogoutModal(true)} className='flex items-center gap-2'>
              <span className="w-6 flex shrink-0 justify-center">
                <LogOut size={18} />
              </span>
              Logout
            </button>
            
          </div>
      </nav>

        {showLogoutModal && (
          <LogoutModal
            onCancel={() => setShowLogoutModal(false)}
            onConfirm={handleLogout}
          />
        )}
      
      </aside>
    </>
  );
}

export default Sidebar;