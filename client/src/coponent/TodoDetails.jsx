import { useParams } from 'react-router-dom';
import { useEffect, useContext } from 'react';

function TodoDetails() {
  const { todoId, setTodoId } = useContext();
  const { id } = useParams();

  useEffect(() => {
    async function fetchTodo() {
      try {
        const res = await fetch(`http://localhost:8000/api/todo/${id}`, {
          credentials: 'include',
        });

        if (!res.ok) {
          throw new Error('Failed to fetch todo');
        }

        const data = await res.json();
        console.log(data);
        setTodoId(data[0] ?? null);
      } catch (error) {
        console.error(error);
      }
    }

    fetchTodo();
  }, [id, setTodoId]);

  if (!todoId) {
    return <p>Loading todo...</p>;
  }

  return (
    <div>
      <h1>{todoId.description}</h1>
    </div>
  );
}

export default TodoDetails;
