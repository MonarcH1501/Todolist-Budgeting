import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LayoutWrapper from './layout/template';
import Dashboard from './pages/dashboard'; 
import Task from './pages/TasktoDo';
// sesuaikan path
// import Todo, Budget, dll

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LayoutWrapper />}>
          <Route index element={<Dashboard />} />
          <Route path="todo" element={<Task/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
