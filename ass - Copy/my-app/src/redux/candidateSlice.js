import { createSlice } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';

const initialState = {
  list: [], // list of candidates
};

const candidateSlice = createSlice({
  name: 'candidates',
  initialState,
  reducers: {
    addCandidate: (state, action) => {
      state.list.push({ id: uuidv4(), ...action.payload });
    },
    updateCandidate: (state, action) => {
      const index = state.list.findIndex(c => c.id === action.payload.id);
      if (index !== -1) {
        state.list[index] = { ...state.list[index], ...action.payload.data };
      }
    },
  },
});

export const { addCandidate, updateCandidate } = candidateSlice.actions;
export default candidateSlice.reducer;
