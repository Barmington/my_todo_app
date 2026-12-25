import { useEffect, useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import TodoContext from '../contextApi/todoContextProvider';

function Update() {
  const { updates, setUpdates, setTodos } = useContext(TodoContext);

  const navigate = useNavigate();
  const { id } = useParams();

  // Fetch individual todo
  useEffect(() => {
    async function fetchTodo() {
      try {
        const res = await fetch(`http://localhost:8000/api/todo/${id}`, {
          credentials: 'include',
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || 'Failed to fetch todo');
        }

        setUpdates({
          description: data.todo.description,
        });
      } catch (error) {
        console.error('Error fetching todo:', error.message);
      }
    }

    fetchTodo();
  }, [id, setUpdates]);

  // Update individual todo
  async function handleUpdate(e) {
    e.preventDefault();

    if (!updates.description?.trim()) return;

    try {
      const res = await fetch(`http://localhost:8000/api/todo/${id}`, {
        method: 'PUT',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          description: updates.description.trim(),
        }),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message || 'Failed to update todo');
      }

      // Update todo in Context
      setTodos(prevTodos =>
        prevTodos.map(todo =>
          todo.id === result.todo.id ? result.todo : todo,
        ),
      );

      // Reset update form
      setUpdates({ description: '' });

      // Return to todo list
      navigate('/todo');
    } catch (error) {
      console.error('Error updating todo:', error.message);
    }
  }

  return (
    <div className="flex justify-center">
      <form onSubmit={handleUpdate}>
        <div className="flex flex-col bg-blue-200 h-38 w-sm p-2 rounded-md border-2">
          <div className="mb-2 flex flex-col">
            <label htmlFor="description">Update task:</label>

            <input
              type="text"
              id="description"
              name="description"
              value={updates.description ?? ''}
              onChange={e =>
                setUpdates(prev => ({
                  ...prev,
                  description: e.target.value,
                }))
              }
              className="bg-white rounded-md outline-1 px-2"
              required
            />
          </div>

          <button
            type="submit"
            className="bg-indigo-900 h-10 w-20 text-white font-bold rounded-md p-1"
          >
            Update
          </button>
        </div>
      </form>
    </div>
  );
}

export default Update;
