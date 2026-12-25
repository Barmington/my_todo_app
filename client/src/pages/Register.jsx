import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Register() {
  const navigate = useNavigate();
  // Store form input values

  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [firstname, setFirstname] = useState('');
  const [lastname, setLastname] = useState('');

  const [message, setMessage] = useState('');

  // Handle registration form submission
  const handleUserRegister = async e => {
    e.preventDefault();

    // Validate form fields
    if (!email || !username || !password || !firstname || !lastname) {
      setMessage('Please fill in all fields');
      return;
    }

    try {
      const res = await fetch('http://localhost:8000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          username,
          email,
          password,
          firstname,
          lastname,
        }),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(
          result.message || result.error || 'Registration failed',
        );
      }

      setMessage('Registration successful!');

      // Clear form

      setUsername('');
      setEmail('');
      setPassword('');
      setFirstname('');
      setLastname('');
    } catch (error) {
      setMessage(error.message);
      console.error('Registration error:', error);
    }
    navigate('/login');
  };

  return (
    <div className="w-100 bg-blue-50 p-3 rounded-lg">
      <h2 className="font-semibold text-2xl mb-2">Register</h2>

      <form onSubmit={handleUserRegister}>
        <input
          type="firstname"
          placeholder="First Name"
          value={firstname}
          onChange={e => setFirstname(e.target.value)}
          className="border border-default-medium focus:border-brand px-3 py-2.5 shadow-xs rounded-md w-full h-8 mb-3 bg-gray-50"
        />
        <input
          type="lastname"
          placeholder="Last Name"
          value={lastname}
          onChange={e => setLastname(e.target.value)}
          className="border border-default-medium focus:border-brand px-3 py-2.5 shadow-xs rounded-md w-full h-8 mb-3 bg-gray-50"
        />
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          className="border border-default-medium focus:border-brand px-3 py-2.5 shadow-xs rounded-md w-full h-8 mb-3 bg-gray-50"
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          className="border border-default-medium focus:border-brand px-3 py-2.5 shadow-xs rounded-md w-full h-8 mb-3 bg-gray-50"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          className="border border-default-medium focus:border-brand px-3 py-2.5 shadow-xs rounded-md w-full h-8 mb-3 bg-gray-50"
        />

        <button
          type="submit"
          className="w-full h-8 rounded-md bg-blue-600 p-1 text-white font-semibold hover:bg-blue-500 cursor-pointer mb-2"
        >
          Register
        </button>
      </form>

      <p>{message}</p>
    </div>
  );
}

export default Register;
