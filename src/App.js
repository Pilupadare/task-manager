import React from 'react';
import { TaskProvider } from './context/TaskContext';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';
import TaskStats from './components/TaskStats';

function App() {
  return (
    <TaskProvider>
      <div style={{ padding: '2rem', fontFamily: 'sans-serif', maxWidth: '600px', margin: 'auto' }}>
        <h1>📝 Personal Task Manager</h1>
        <TaskInput />
        <TaskList />
        <TaskStats />
      </div>
    </TaskProvider>
  );
}

export default App;
