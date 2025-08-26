import { AddTaskModal } from "@/components/module/tasks/AddTaskModal";
import TaskCard from "@/components/module/tasks/TaskCard";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { selectTasks, tasksFilter } from "@/redux/features/task/taskSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hook";

const Tasks = () => {
  const tasks = useAppSelector(selectTasks);
  const dispatch = useAppDispatch();
  // console.log(tasks);


  return (
    <div className="max-w-7xl mx-auto px-5 mt-20">
      <div className="flex justify-between items-center gap-10">
        <h2 className="mr-auto">Tasks</h2>

        <Tabs defaultValue="all">
          <TabsList className="grid grid-cols-4 w-full">
            <TabsTrigger onClick={() => dispatch(tasksFilter("all"))} value="all">
              All
            </TabsTrigger>
            <TabsTrigger onClick={() => dispatch(tasksFilter("low"))} value="low">
              Low
            </TabsTrigger>
            <TabsTrigger onClick={() => dispatch(tasksFilter("medium"))} value="medium">
              Medium
            </TabsTrigger>
            <TabsTrigger onClick={() => dispatch(tasksFilter("high"))} value="high">
              High
            </TabsTrigger>
          </TabsList>
        </Tabs>

        <AddTaskModal></AddTaskModal>
      </div>

      <div className="space-y-5 mt-5">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task}></TaskCard>
        ))}
      </div>
    </div>
  );
};

export default Tasks;
