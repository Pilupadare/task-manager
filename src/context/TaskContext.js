import { createContext, useReducer, useEffect } from 'react';

// Create the context
export const TaskContext = createContext();

// Initial state
const initialState = [];

// Reducer function
function taskReducer(state, action) {
  switch (action.type) {
    case 'LOAD_TASKS':
      return action.payload;
    case 'ADD_TASK':
      return [...state, action.payload];
    case 'TOGGLE_TASK':
      return state.map(task =>
        task.id === action.payload ? { ...task, done: !task.done } : task
      );
    case 'DELETE_TASK':
      return state.filter(task => task.id !== action.payload);
    default:
      return state;
  }
}

// Context provider component
export function TaskProvider({ children }) {
  const [tasks, dispatch] = useReducer(taskReducer, initialState);

  // Load tasks from localStorage on first render
  useEffect(() => {
    const stored = localStorage.getItem('tasks');
    if (stored) {
      dispatch({ type: 'LOAD_TASKS', payload: JSON.parse(stored) });
    }
  }, []);

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  return (
    <TaskContext.Provider value={{ tasks, dispatch }}>
      {children}
    </TaskContext.Provider>
  );
}

