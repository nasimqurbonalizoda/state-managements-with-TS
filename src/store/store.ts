import { configureStore } from '@reduxjs/toolkit'
import  todoAsyncSlice  from '../reducer/todoAsyncSlice'

export const store = configureStore({
  reducer: {
    todoAsync:todoAsyncSlice
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch