// import Todo from './coponent/Todo';
import Login from './pages/Login';
import Logout from './pages/Logout';
import { Routes, Route } from 'react-router-dom';

import Form from './coponent/Form';

import Update from './coponent/Update';

import TodoDetails from './coponent/TodoDetails';
import { TodoContextProvider } from './contextApi/todoContextProvider';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Todo from './coponent/Todo';

function App() {
  return (
    <>
      <TodoContextProvider>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/todo" element={<Todo />} />
          <Route path="/login" element={<Login />} />
          <Route path="/logout" element={<Logout />} />
          <Route path="/register" element={<Register />} />
          <Route path="todos/:id" element={<TodoDetails />} />
          <Route path="/form" element={<Form />} />
          <Route path="/edit/:id" element={<Update />} />
        </Routes>
      </TodoContextProvider>
    </>
  );
}

export default App;
