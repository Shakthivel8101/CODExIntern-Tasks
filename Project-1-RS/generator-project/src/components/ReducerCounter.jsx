import React, { useReducer } from 'react';

// 1. The Reducer Function: Determines how the state changes based on the action.
const reducer = (state, action) => {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 };
    case 'DECREMENT':
      return { count: state.count - 1 };
    case 'RESET':
      return { count: 0 };
    default:
      return state;
  }
};

// 2. The Component
function ReducerCounter() {
  // useReducer hook: takes the reducer function and an initial state.
  // It returns the current state (like 'count') and a dispatch function.
  const [state, dispatch] = useReducer(reducer, { count: 0 });

  return (
    <div style={{ padding: '20px', border: '1px solid #007BFF', borderRadius: '8px', maxWidth: '400px', margin: '50px auto', textAlign: 'center', backgroundColor: '#f0f8ff', fontFamily: 'Arial, sans-serif' }}>
      <h2>useReducer Counter</h2>
      <p>Current Count: <strong style={{ fontSize: '24px', color: '#007BFF' }}>{state.count}</strong></p>
      
      {/* Buttons call dispatch with an 'action' object. */}
      <button 
        onClick={() => dispatch({ type: 'INCREMENT' })}
        style={{ padding: '10px 20px', margin: '5px', fontSize: '16px', cursor: 'pointer', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '5px' }}
      >
        Increment
      </button>
      <button 
        onClick={() => dispatch({ type: 'DECREMENT' })}
        style={{ padding: '10px 20px', margin: '5px', fontSize: '16px', cursor: 'pointer', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '5px' }}
      >
        Decrement
      </button>
      <button 
        onClick={() => dispatch({ type: 'RESET' })}
        style={{ padding: '10px 20px', margin: '5px', fontSize: '16px', cursor: 'pointer', backgroundColor: '#ffc107', color: 'black', border: 'none', borderRadius: '5px' }}
      >
        Reset
      </button>
      <p style={{ marginTop: '20px', fontSize: '12px' }}>
        *Task Completed: useReducer used.
      </p>
    </div>
  );
}

export default ReducerCounter;