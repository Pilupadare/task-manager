import { useContext, useEffect, useState } from 'react';
import { TaskContext } from '../context/TaskContext';

export default function TaskList() {
  const { tasks, dispatch } = useContext(TaskContext);
  const [highlighted, setHighlighted] = useState({});

  // Highlight tasks after 5 seconds if not interacted with
  useEffect(() => {
    const timers = tasks.map(task =>
      setTimeout(() => {
        setHighlighted(prev => ({ ...prev, [task.id]: true }));
      }, 5000)
    );

    return () => timers.forEach(clearTimeout);
  }, [tasks]);

  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {tasks.map(task => (
        <li
          key={task.id}
          style={{
            backgroundColor: highlighted[task.id] && !task.done ? '#fff3cd' : 'transparent',
            padding: '0.5rem',
            marginBottom: '0.5rem',
            border: '1px solid #ccc',
            borderRadius: '4px'
          }}
        >
          <span
            onClick={() => dispatch({ type: 'TOGGLE_TASK', payload: task.id })}
            style={{
              textDecoration: task.done ? 'line-through' : 'none',
              cursor: 'pointer',
              marginRight: '1rem'
            }}
          >
            {task.text}
          </span>
          <button
            onClick={() => dispatch({ type: 'DELETE_TASK', payload: task.id })}
            style={{ float: 'right', background: '#dc3545', color: '#fff', border: 'none', padding: '0.3rem 0.6rem', borderRadius: '3px' }}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

