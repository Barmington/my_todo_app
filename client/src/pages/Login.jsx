import { useContext } from 'react';
import TodoContext from '../contextApi/todoContextProvider';
import { useNavigate, Link } from 'react-router-dom';

function Login() {
  const {
    username,
    password,
    setPassword,
    message,
    setMessage,
    setUsername,
    setUser,
  } = useContext(TodoContext);
  const navigate = useNavigate();
  const handleLogin = async e => {
    e.preventDefault();

    const response = await fetch('http://localhost:8000/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify({
        username,
        password,
      }),
    });

    const data = await response.json();

    if (response.ok) {
      setUser(data.user);
      console.log('Logged in user', data.user);
      navigate('/todo');
    } else {
      setMessage(data.message);
    }
  };

  return (
    <div className="w-75 bg-blue-50 p-3 rounded-lg">
      <h2 className="font-bold text-2xl mb-2">Login</h2>
      <form onSubmit={handleLogin}>
        <label htmlFor="username"></label>
        <input
          type="text"
          id="username"
          placeholder="Enter username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          className="border border-default-medium focus:border-brand px-3 py-2.5 shadow-xs rounded-md w-full h-8 mb-3 bg-gray-50"
        />

        <label htmlFor="password"></label>
        <input
          type="password"
          id="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          className="border border-default-medium focus:border-brand px-3 py-2.5 shadow-xs rounded-md w-full h-8 mb-3 bg-gray-50"
        />

        <input
          type="submit"
          className="w-full h-8 rounded-md bg-blue-600 p-1 text-white font-semibold hover:bg-blue-500 cursor-pointer mb-2"
        />
        <p>{message}</p>
        <p>
          New user?{' '}
          <Link to="/register">
            <span className="text-blue-800 font-semibold">
              Create an account
            </span>
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
