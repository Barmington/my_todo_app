import { useEffect, useContext } from 'react';
import TodoContext from '../contextApi/todoContextProvider';
import { Link } from 'react-router-dom';

function Dashboard() {
  const { user, setUser } = useContext(TodoContext);

  useEffect(() => {
    const getCurrentUser = async () => {
      try {
        const response = await fetch(8000`/auth/me`, {
          credentials: 'include',
        });

        if (response.status === 401) {
          setUser(null);
          return;
        }

        if (!response.ok) {
          throw new Error('Failed to retrieve current user');
        }

        const data = await response.json();

        setUser(data.user);
      } catch (error) {
        console.error('Authentication error:', error.message);
      }
    };

    getCurrentUser();
  }, [setUser]);
  return (
    <div>
      <div className="flex justify-between">
        <img src="" alt="Profile image" />
        <Link to="/login">
          <button className="bg-gray-100 w-20 h-auto p-1 border rounded-lg cursor-pointer hover:bg-blue-500 hover:text-white">
            Login
          </button>
        </Link>
      </div>
      <h2>
        Welcome {user} to my todo app. A place where you plan your daily
        activities
      </h2>
    </div>
  );
}

export default Dashboard;
