import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type Task = {
  id: string;
  description: string;
};

type TasksState = {
  items: Task[];
};

const initialState: TasksState = {
  items: [],
};

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask(state, action: PayloadAction<{ description: string }>) {
      const id = Date.now().toString();
      state.items.push({ id, description: action.payload.description });
    },
    removeTask(state, action: PayloadAction<{ id: string }>) {
      state.items = state.items.filter(t => t.id !== action.payload.id);
    },
    clearAll(state) {
      state.items = [];
    }
  }
});

export const { addTask, removeTask, clearAll } = tasksSlice.actions;
export default tasksSlice.reducer;
