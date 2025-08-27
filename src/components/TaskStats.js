import { useContext } from 'react';
import { TaskContext } from '../context/TaskContext';

export default function TaskStats() {
  const { tasks } = useContext(TaskContext);

  const completed = tasks.filter(task => task.done).length;
  const pending = tasks.length - completed;

  return (
    <div style={{ marginTop: '1rem', padding: '0.5rem', background: '#f1f1f1', borderRadius: '4px' }}>
      <p>✅ Completed: {completed}</p>
      <p>🕒 Pending: {pending}</p>
    </div>
  );
}
