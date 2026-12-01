import React from 'react'
import { Link } from 'react-router-dom';

const Register = () => {
  return (
    <div>
      <h1>Create an account</h1>

     <form>

        <label htmlFor='name'>Name</label>
        <input type="text" id="name" placeholder='Enter your name' />

        <label htmlFor='email'>Email</label>
        <input type="email" id="email" placeholder='Enter your email' />

        <label htmlFor='password'>Password</label>
        <input type="password" id="password" placeholder='create your password' />

        <button type="submit">Create account</button>
     </form>

      <Link to='/login'>have an account? Sign In</Link>

    </div>
  )
}

export default Register
