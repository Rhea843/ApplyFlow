import { Navigate, Route, Routes } from "react-router-dom";
import Login from "./components/pages/LoginPage";
import Register from "./components/pages/Register";
import { ProtectedRoute } from "./components/protectedRoute";
import Dashboard from './components/pages/Dashboard';
import DashboardLayout from './components/layout/DashboardLayout';
import Companies from './components/pages/Companies';
import Applications from './components/pages/Applications';
import AppliedApplications from './components/pages/AppliedApplications';
import InterviewApplications from './components/pages/InterviewApplications';
import OfferApplications from './components/pages/OfferApplications';
import RejectedApplications from './components/pages/RejectedApplications';
import ApplicationDetails from './components/pages/ApplicationDetails';
import ApplicationLayout from './components/layout/ApplicationsLayout';
import CompanyLayout from './components/layout/CompanyLayout';
import ScheduledInterviews from './components/pages/ScheduledInterviews';

const App = () => {

  return (
    
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />    
        </Route>

        <Route path="/companies" element={<CompanyLayout />}>
           <Route index element={<Companies />} /> 
        </Route>

        <Route path="/applications" element={<ApplicationLayout />}>
          <Route index element={<Applications />} />
          <Route path="applied" element={<AppliedApplications />} />
          <Route path="Offer" element={<OfferApplications />} />
          <Route path="Rejected" element={<RejectedApplications />} />
          <Route path=":id" element={<ApplicationDetails />} />
        </Route>

        <Route path="/interviews" element={<ApplicationLayout />}>
          <Route index element={<InterviewApplications />} />
          <Route path="scheduled" element={<ScheduledInterviews />} />
        </Route>
        
      </Route>

      <Route path="/" element={<Navigate to="/login" replace />} />
     <Route path="*" element={<h1>Page not found</h1>} />
    </Routes>
  )
}

export default App
