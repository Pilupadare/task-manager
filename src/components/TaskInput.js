import { useContext, useRef, useEffect, useState } from 'react';
import { TaskContext } from '../context/TaskContext';

export default function TaskInput() {
  const { dispatch } = useContext(TaskContext);
  const inputRef = useRef(null);
  const [text, setText] = useState('');

  // Auto-focus input on page load
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const handleAdd = () => {
    if (text.trim()) {
      dispatch({
        type: 'ADD_TASK',
        payload: {
          id: Date.now(),
          text,
          done: false
        }
      });
      setText('');
      inputRef.current.focus(); // Focus again after adding
    }
  };

  return (
    <div style={{ marginBottom: '1rem' }}>
      <input
        ref={inputRef}
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Add a task"
        style={{ padding: '0.5rem', width: '70%' }}
      />
      <button onClick={handleAdd} style={{ padding: '0.5rem', marginLeft: '0.5rem' }}>
        Add
      </button>
    </div>
  );
}
