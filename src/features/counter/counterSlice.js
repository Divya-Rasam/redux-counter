import { createSlice } from '@reduxjs/toolkit';      // createSlice = define a piece of state and the functions (reducers) that change it.

// state + rules for the counter

const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {                                // rules that say how to change the state.
    increment: (state) => { state.value += 1; },
    decrement: (state) => { state.value -= 1; },
    reset: (state) => { state.value = 0; },
    incrementByAmount: (state, action) => { state.value += action.payload; }               // not nes
  }
});

export const { increment, decrement, reset, incrementByAmount } = counterSlice.actions;
// Exports action creators (increment(), etc.). These are the “notes” you dispatch.
export default counterSlice.reducer;
// Exports the reducer (the rules) as default, so store.js can plug it in.
