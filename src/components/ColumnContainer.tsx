import { SortableContext, useSortable } from "@dnd-kit/sortable";
import Trash from "../icons/Trash";
import type { Column, Id, Priority, Task } from "../types";
import { CSS } from "@dnd-kit/utilities";
import { useMemo, useState } from "react";
import PlusIcon from "../icons/PlusIcon";
import TaskCard from "./TaskCard";
interface Props {
  column: Column;
  deleteColumn: (id: Id) => void;
  updateColumn: (id: Id,title: string) => void;
  createTask: (columnId: Id) => void;
  deleteTask: (id: Id) => void;
  updateTask: (id: Id, content: string) => void;
  updateTaskPriority: (id: Id, priority: Priority) => void;
  tasks?: Task[]
}
const ColumnContainer = (props: Props) => {
  const { column, deleteColumn,updateColumn,createTask,deleteTask,updateTask,updateTaskPriority,tasks = []} = props;
  const [editMode, setEditMode] = useState(false);
  const tasksIds = useMemo(() => tasks.map((t) => t.id), [tasks]);
  const {
    setNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: column.id,
    data: {
      type: "Column",
      column,
    },
    disabled: editMode
  });

  const style = {
    transition,
    transform: CSS.Transform.toString(transform),
  };
  if (isDragging) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className="bg-column-background opacity-40 border-2 border-rose-500 w-full sm:w-87.5 h-125 max-h-125 rounded-md flex flex-col"
      ></div>
    );
  }
  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-column-background w-full sm:w-87.5 h-125 max-h-125 rounded-md flex flex-col"
    >
      <div
        {...attributes}
        {...listeners}
        onClick={() => {
          setEditMode(true);
        }}
        className="bg-main-background h-15 cursor-grab rounded-md rounded-b-none p-3 font-bold border-column-background border-4 flex items-center justify-between"
      >
        <div className="flex gap-2">
          <div className="flex justify-center items-center bg-column-background px-2 py-1 text-sm rounded-full">
            {tasks.length}
          </div>
          {editMode ? (
            <input
            className="bg-black focus:border-rose-500 rounded outline-none px-2"
              onBlur={() => {
                setEditMode(false);
              }}
              onKeyDown={(e) => {
                if (e.key !== "Enter") return;
                setEditMode(false);
              }}
              autoFocus
              value={column.title}
              onChange={(e) => updateColumn(column.id, e.target.value)}
            />
          ) : (
            column.title
          )}
        </div>
        <button
          onClick={() => deleteColumn(column.id)}
          className="stroke-gray-500 hover:stroke-white hover:bg-column-background px-1 py-2"
        >
          <Trash />
        </button>
      </div>
      <div className="flex grow flex-col gap-4 p-2 overflow-x-hidden overflow-y-auto">
        <SortableContext items={tasksIds}>
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} deleteTask={deleteTask} updateTask={updateTask} updateTaskPriority={updateTaskPriority}/>
          ))}
        </SortableContext>
      </div>
      <button onClick={() => {
        createTask(column.id)
      }} className="flex gap-2 items-center border-column-background border-2 rounded-md p-4 border-x-column-background hover:bg-main-background hover:text-rose-500 active:bg-black"><PlusIcon/>Add Task</button>
    </div> 
  );
};

export default ColumnContainer;
