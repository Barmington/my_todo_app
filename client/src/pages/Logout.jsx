import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import TodoContext from '../contextApi/todoContextProvider';

function Logout() {
  const { setUser, setMessage } = useContext(TodoContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
      });

      const data = await response.json();

      if (response.ok) {
        setUser(null);
        setMessage(data.message);
        navigate('/login', { replace: true });
      } else {
        setMessage(data.message);
      }
    } catch (error) {
      console.error('Logout error:', error);
      setMessage('Unable to log out');
    }
  };

  return (
    <button
      type="button"
      onClick={handleLogout}
      className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
    >
      Logout
    </button>
  );
}

export default Logout;
