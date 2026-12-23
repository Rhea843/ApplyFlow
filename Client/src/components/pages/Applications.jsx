import { useSearchParams,} from 'react-router-dom';
import ApplicationsList from '../../components/applications/ApplicationsList';

const Applications = () => {
  
  const [searchParams] = useSearchParams();
  const company = searchParams.get('company');

  return (

    <ApplicationsList
      title={company ? `${company} Applications History` : 'All Applications'}
      company={company}
    />
      
   
    

     
    
  );
};

export default Applications;