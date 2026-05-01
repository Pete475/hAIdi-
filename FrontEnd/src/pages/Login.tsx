import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { type FormEvent } from 'react';

function Login() {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });
  const navigate = useNavigate();

  const handleUsernameChange = (username: string) => {
    setFormData({ ...formData, username });
  };

  const handlePasswordChange = (password: string) => {
    setFormData({ ...formData, password });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // 1. THE BYPASS: Check for "user" and "password"
    if (formData.username === 'user' && formData.password === 'password') {
      console.log('Bypass successful');
      navigate('/dashboard', { replace: true });
      return;
    }

    // 2. REGULAR LOGIN LOGIC
    try {
      if (formData.username !== '' && formData.password !== '') {
        const response = await fetch('http://localhost:3000/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        if (response.ok) {
          navigate('/dashboard', { replace: true });
        } else {
          alert('Invalid credentials.');
        }
      } else {
        alert('Please provide a username and password.');
      }
    } catch (error) {
      console.error(error);
      alert('Connection error. Is the server running?');
    }
  };

  return (
    <div className='flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8'>
      {/* Container matches your .journal-container style */}
      <div className='sm:mx-auto sm:w-full sm:max-w-sm bg-[#fdfaf6] p-8 rounded-2xl shadow-lg border border-gray-100'>
        <div className='text-center'>
          <p className='text-4xl font-bold tracking-tight text-[#5d534a]'>
            Welcome to hAIdi!
          </p>
          <h4 className='mt-4 text-xl italic text-[#888]'>
            Your Human AI Digital Insight
          </h4>
          <p className='mt-2 text-xs text-[#4a7c7a] font-medium'>
            Hint: Use 'user' and 'password' to test/play
            <br />
            user db no longer connected
          </p>
        </div>

        <div className='mt-10'>
          <form onSubmit={handleSubmit} className='space-y-6'>
            <div>
              <label
                htmlFor='username'
                className='block text-sm font-semibold text-[#5d534a]'
              >
                Username
              </label>
              <input
                type='text'
                id='username'
                value={formData.username}
                onChange={(e) => handleUsernameChange(e.target.value)}
                className='mt-2 block w-full rounded-xl bg-white px-3 py-2 text-[#5d534a] border border-[#e0f2f1] outline-none focus:border-[#4a7c7a] transition-all'
              />
            </div>

            <div>
              <label
                htmlFor='password'
                shaken
                className='block text-sm font-semibold text-[#5d534a]'
              >
                Password
              </label>
              <input
                type='password'
                id='password'
                value={formData.password}
                onChange={(e) => handlePasswordChange(e.target.value)}
                className='mt-2 block w-full rounded-xl bg-white px-3 py-2 text-[#5d534a] border border-[#e0f2f1] outline-none focus:border-[#4a7c7a] transition-all'
              />
            </div>

            <button
              type='submit'
              className='flex w-full justify-center rounded-full bg-[#4a7c7a] px-3 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-[#3b6361] transition-all active:scale-95'
            >
              Login
            </button>

            <div className='text-center border-t border-[#e0f2f1] pt-6'>
              <p className='text-sm text-gray-500 mb-4'>Not yet a member?</p>
              <Link to='/signup'>
                <button
                  type='button'
                  className='flex w-full justify-center rounded-full border border-[#5d534a] bg-transparent px-3 py-2 text-sm font-semibold text-[#5d534a] hover:bg-[#5d534a] hover:text-white transition-all'
                >
                  Create Account
                </button>
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
