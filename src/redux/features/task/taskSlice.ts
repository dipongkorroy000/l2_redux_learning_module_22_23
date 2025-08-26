import { createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit";
import type { ITask } from "./types";
import type { RootState } from "@/redux/store";
import { removeUser } from "../user/userSlice";

interface InitialState {
  tasks: ITask[];
  filter: "all" | "high" | "medium" | "low";
}

const initialState: InitialState = {
  tasks: [],
  filter: "all",
};

type DraftTask = Pick<ITask, "title" | "description" | "dueDate" | "priority" | "assignedTo">;

const createTask = (taskData: DraftTask): ITask => {
  return {
    ...taskData,
    id: nanoid(),
    isCompleted: false,
    assignedTo: taskData.assignedTo ? taskData.assignedTo : null,
  };
};

const taskSlice = createSlice({
  name: "task",
  initialState,
  reducers: {
    addTask: (state, action: PayloadAction<ITask>) => {
      const taskData = createTask(action.payload);

      state.tasks.push(taskData);
    },
    toggleCompleteState: (state, action: PayloadAction<string>) => {
      state.tasks.forEach((task) => (task.id === action.payload ? (task.isCompleted = !task.isCompleted) : task));
    },
    deleteTask: (state, action: PayloadAction<string>) => {
      state.tasks = state.tasks.filter((task) => task.id !== action.payload);
    },
    tasksFilter: (state, action: PayloadAction<"all" | "low" | "medium" | "high">) => {
      state.filter = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(removeUser, (state, action) => {
      state.tasks.forEach((task) => (task.assignedTo === action.payload ? (task.assignedTo = null) : task));
    });
  },
});

export const selectTasks = (state: RootState) => {
  const filter = state.baseApi.queries;
  return filter;

  // if (filter === "low") {
  //   return state.tasksStore.tasks.filter((task) => task.priority === "low");
  // } else if (filter === "medium") {
  //   return state.tasksStore.tasks.filter((task) => task.priority === "medium");
  // } else if (filter === "high") {
  //   return state.baseApi.provided((task) => task.priority === "high");
  // } else {
  //   return state.baseApi.queries;
  // }
};

export const { addTask, toggleCompleteState, deleteTask, tasksFilter } = taskSlice.actions;

export default taskSlice.reducer;
