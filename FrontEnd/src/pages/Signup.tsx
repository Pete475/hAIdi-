import { useState } from 'react';
import { type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';

interface SignUpData {
  username: string;
  password: string;
}

function Signup() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (username === 'user' && password === 'password') {
    console.log('Bypass successful: Logging in as test user');
    navigate('/dashboard'); // or wherever your main app lives
    return;
    } // Stop the function here
    if (!username) return alert('Please provide a username.');
    if (!passwordRegex.test(password)) {
      return alert(
        'Password must be 8+ chars with a mix of uppercase, lowercase, numbers, and symbols.',
      );
    }

    try {
      const response = await fetch('http://localhost:3000/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      if (response.ok) navigate('/login');
    } catch (error) {
      console.error(error);
      alert('Error signing up. Is the server running?');
    }
  };

  return (
    <div className='journal-container flex flex-col items-center'>
      <div className='text-center mb-8'>
        <h1 className='text-5xl font-bold tracking-tight text-[#5d534a]'>
          hAIdi!
        </h1>
        <p className='mt-4 text-lg italic text-[#888]'>
          Your Human AI Digital Insight
        </p>
      </div>

      <form onSubmit={handleSubmit} className='w-full space-y-6'>
        <div className='flex flex-col gap-2'>
          <label className='font-semibold text-[#5d534a]' htmlFor='username'>
            Username
          </label>
          <input
            type='text'
            id='username'
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className='w-full rounded-xl bg-white px-4 py-3 border border-[#e0f2f1] focus:border-[#4a7c7a] outline-none transition-all shadow-sm'
            placeholder='Choose a handle...'
          />
        </div>

        <div className='flex flex-col gap-2'>
          <label className='font-semibold text-[#5d534a]' htmlFor='password'>
            Password
          </label>
          <input
            type='password'
            id='password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className='w-full rounded-xl bg-white px-4 py-3 border border-[#e0f2f1] focus:border-[#4a7c7a] outline-none transition-all shadow-sm'
            placeholder='Make it secure...'
          />
        </div>

        <button type='submit' className='w-full mt-4'>
          Create Account
        </button>

        <div className='text-center pt-4 border-t border-[#e0f2f1]'>
          <p className='text-sm text-[#888] mb-4'>Already a member?</p>
          <Link to='/'>
            <button type='button' className='logoutButton w-full'>
              Back to Login
            </button>
          </Link>
        </div>
      </form>
    </div>
  );
}

export default Signup;
