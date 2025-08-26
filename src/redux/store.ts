import { configureStore } from "@reduxjs/toolkit";
import taskSliceReducer from "./features/task/taskSlice";
import userSliceReducer from "./features/user/userSlice";

export const store = configureStore({
  reducer: {
    tasksStore: taskSliceReducer,
    usersStore: userSliceReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
