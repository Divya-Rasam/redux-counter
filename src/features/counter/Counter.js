

import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';              
// useSelector = read data from the store. useDispatch = send actions to change the store.
import { increment, decrement, reset, incrementByAmount } from './counterSlice';
import '../../App.css';


export default function Counter() {
  const value = useSelector((state) => state.counter.value);             // Look inside the store and grab the number at state.counter.value. (Remember, the key counter came from store.js.)
  const dispatch = useDispatch();                        // Get the dispatch function. You’ll call it like: dispatch(increment()).
  const [amount, setAmount] = useState(1);            // Local component state for the input box (how much to add).

  return (
    <div className="counter-box">                 
      <h1>Counter: {value}</h1>                             {/* Show the current counter value. */}

      <div className="controls">
        <button onClick={() => dispatch(decrement())}>-</button>
        <button onClick={() => dispatch(increment())}>+</button>
        <button onClick={() => dispatch(reset())}>Reset</button>
      </div>

      <div className="amount-controls">
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
        />
        <button onClick={() => dispatch(incrementByAmount(Number(amount) || 0))}>
          Add Amount
        </button>
      </div>
    </div>
  );
}





// 🧠 Tiny mental model (Redux in 10 seconds)
// Store = one box that holds data.
// Slice = the data for one feature + the rules to change it.
// Actions = little messages like "increment" (created for you by the slice).
// Dispatch = send an action to run a rule.
// useSelector = read data from the box.
// Provider = gives every component access to the box.
// Quick “what to remember”
// Your state shape is { counter: { value: 0 } } → because of reducer: { counter: counterReducer }.
// Every button click dispatches an action; the slice’s reducer updates the state; React re-renders with the new value.
// If UI shows nothing, check console errors, file paths, and that <Provider store={store}> wraps <App />.