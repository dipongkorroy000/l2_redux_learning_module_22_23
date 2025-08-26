import { createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit";
import type { ITask } from "./types";
import type { RootState } from "@/redux/store";

interface InitialState {
  tasks: ITask[];
  filter: "all" | "high" | "medium" | "low";
}

const initialState: InitialState = {
  tasks: [],
  filter: "all",
};

type DraftTask = Pick<ITask, "title" | "description" | "dueDate" | "priority">;

const createTask = (taskData: DraftTask): ITask => {
  return {
    id: nanoid(),
    isCompleted: false,
    ...taskData,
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
});

export const selectTasks = (state: RootState) => {
  const filter = state.tasksStore.filter;
  console.log(filter, "filter date");

  if (filter === "low") {
    state.tasksStore.tasks.filter((task) => task.priority === "low");
  } else if (filter === "medium") {
    return state.tasksStore.tasks.filter((task) => task.priority === "medium");
  } else if (filter === "high") {
    return state.tasksStore.tasks.filter((task) => task.priority === "high");
  } else {
    return state.tasksStore.tasks;
  }
};

export const { addTask, toggleCompleteState, deleteTask, tasksFilter } = taskSlice.actions;

export default taskSlice.reducer;
