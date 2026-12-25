import { createContext, useState, useEffect } from 'react';

const TodoContext = createContext();

export const TodoContextProvider = ({ children }) => {
  const [todos, setTodos] = useState([]);
  const [todoId, setTodoId] = useState(null);
  const [user, setUser] = useState(null);
  const [isComplete, setIsComplete] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [updates, setUpdates] = useState({
    description: '',
  });

  const [form, setForm] = useState({
    description: '',
  });

  useEffect(() => {
    const getCurrentUser = async () => {
      try {
        const response = await fetch('http://localhost:8000/api/auth/me', {
          credentials: 'include',
        });

        const data = await response.json();

        if (response.ok) {
          setUser(data.user);
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    getCurrentUser();
  }, []);

  const todoValues = {
    todos,
    todoId,
    updates,
    form,
    setForm,
    setTodoId,
    setTodos,
    username,
    setUsername,
    password,
    setPassword,
    message,
    setMessage,
    setUpdates,
    isComplete,
    setIsComplete,
    user,
    setUser,
    loading,
  };
  return (
    <TodoContext.Provider value={todoValues}>{children}</TodoContext.Provider>
  );
};

export default TodoContext;

// import {
//   createContext,
//   useState,
//   useEffect,
// } from "react";

// const TodoContext = createContext();

// const API = "http://localhost:4000/api";

// export const TodoContextProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [activities, setActivities] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const getCurrentUser = async () => {
//     try {
//       const response = await fetch(`${API}/auth/me`, {
//         credentials: "include",
//       });

//       const data = await response.json();

//       if (response.ok) {
//         setUser(data.user);
//       } else {
//         setUser(null);
//       }
//     } catch (error) {
//       console.error(error);
//       setUser(null);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const getActivities = async () => {
//     const response = await fetch(`${API}/activities`, {
//       credentials: "include",
//     });

//     const data = await response.json();

//     if (response.ok) {
//       setActivities(data.activities);
//     }
//   };

//   const createActivity = async (title, description) => {
//     const response = await fetch(`${API}/activities`, {
//       method: "POST",

//       headers: {
//         "Content-Type": "application/json",
//       },

//       credentials: "include",

//       body: JSON.stringify({
//         title,
//         description,
//       }),
//     });

//     const data = await response.json();

//     if (!response.ok) {
//       throw new Error(data.message);
//     }

//     setActivities((prev) => [
//       data.activity,
//       ...prev,
//     ]);
//   };

//   useEffect(() => {
//     getCurrentUser();
//   }, []);

//   useEffect(() => {
//     setActivities([]);

//     if (user) {
//       getActivities().catch(console.error);
//     }
//   }, [user]);

//   return (
//     <TodoContext.Provider
//       value={{
//         user,
//         setUser,
//         activities,
//         loading,
//         getActivities,
//         createActivity,
//       }}
//     >
//       {children}
//     </TodoContext.Provider>
//   );
// };

// export default TodoContext;
