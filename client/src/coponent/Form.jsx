import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';

import TodoContext from '../contextApi/todoContextProvider';

function Form() {
  const { form, setForm, setTodos } = useContext(TodoContext);
  const navigate = useNavigate();

  const handleSubmit = async event => {
    event.preventDefault();

    if (!form.description.trim()) return;

    try {
      const res = await fetch('http://localhost:8000/api/todo', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      const result = await res.json();

      console.log('Todo result:', result);

      if (!res.ok) {
        throw new Error(result.message || 'Failed to create activity');
      }

      // Add the returned activity object to Context
      setTodos(prev => [...prev, result.activity]);

      setForm({ description: '' });

      navigate('/todo');
    } catch (error) {
      console.error('Error creating activity:', error);
    }
  };

  const handleChange = event => {
    const { name, value } = event.target;

    setForm(prevForm => ({ ...prevForm, [name]: value }));
  };
  return (
    <div className="flex justify-center p-1 mt-6">
      <form
        onSubmit={handleSubmit}
        className="border-2 w-sm rounded-md bg-blue-100 p-2"
      >
        <div className="flex items-center p-1">
          <div className="w-full pr-1">
            <label htmlFor="description" className="font-bold">
              Enter activity
            </label>
            <input
              className="focus:outline-2 focus:rounded-lg h-7 w-67 bg-white outline-1 rounded-md "
              type="text"
              id="description"
              name="description"
              placeholder=" Activity"
              value={form.description}
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="flex items-center justify-center">
          <button
            type="submit"
            className="w-full border-2 rounded-md bg-green-700 sm:bg-blue-400 sm:w-28 text-white font-bold hover:bg-emerald-600 p-1"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}

export default Form;
