import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';


const Register = () => {

  const navigate = useNavigate();
  const { register } = useAuth();

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');


  const handleSubmit = async (event) => {
    event.preventDefault();

    setError(null);
    setLoading(true);

    try {
      await register({ name, email, password });
      navigate('/login');
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };




  return (
    <div className="bg-[url('/images/login-bg.jpg')] min-h-screen bg-cover bg-center flex flex-col justify-center items-center">

      <div className="bg-[#FAFAFA] rounded-lg shadow-lg w-full max-w-md sm:max-w-sm md:max-w-xl">

        <p className="text-md font-bold text-[#354F52] heading text-left p-4">ApplyFlow</p>

        <h1 className="text-3xl font-bold text-[#354F52] heading text-center mb-4">Create an Account</h1>

        <div className='p-6'>

          <form onSubmit={handleSubmit} className='flex flex-col'>


            <label htmlFor='name' className="block text-sm font-medium text-[#2e2e2e] mb-1">Name</label>
            <input
            type="text" 
            id="name" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder='Enter your name' 
            required
            className='mb-4 border border-gray-500 rounded-lg p-3'
            />
              
            <label htmlFor='email' className="block text-sm font-medium text-[#2e2e2e] mb-1">Email</label>
            <input
            type="email" 
            id="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder='Enter your email' 
            required
            className='mb-4 border border-gray-500 rounded-lg p-3'
            />

            <label htmlFor='password' className="block text-sm font-medium text-[#2e2e2e] mb-1">Password</label>
            <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder='create your password'
            required
            className='mb-4 border border-gray-500 rounded-lg p-3'
            />

            {error && <p role="alert" className='text-red-500 text-sm'>{error}</p>}

            <button type="submit" disabled={loading} className='bg-[#354F52] text-white text-lg text-semibold py-2 px-4 rounded-lg hover:bg-[#52796F] transition-colors duration-300'>
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <Link to='/login' className="text-sm text-[#2e2e2e]">
            Already have an account? <span className="font-semibold text-[#354F52] hover:underline">Log in</span>
          </Link>
        </div> 

       

      </div>
      

    </div>
    
  )
}

export default Register
