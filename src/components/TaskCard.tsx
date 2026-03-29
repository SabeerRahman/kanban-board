import { useState } from "react";
import type { Id, Priority, Task } from "../types";
import Trash from "../icons/Trash";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

const PRIORITY_CYCLE: Priority[] = ["low", "medium", "high"];
const PRIORITY_STYLES: Record<Priority, string> = {
  low: "bg-green-900 text-green-300",
  medium: "bg-yellow-900 text-yellow-300",
  high: "bg-red-900 text-red-300",
};

interface Props {
  task: Task;
  deleteTask: (id: Id) => void;
  updateTask: (id: Id, content: string) => void;
  updateTaskPriority: (id: Id, priority: Priority) => void;
}

const TaskCard = ({ task, deleteTask, updateTask, updateTaskPriority }: Props) => {
  const [mouseIsOver, setMouseIsOver] = useState(false);
  const [editMode, setEditMode] = useState(false);

  const { setNodeRef, attributes, listeners, transform, transition, isDragging } = useSortable({
    id: task.id,
    data: { type: "Task", task },
    disabled: editMode,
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
        className="bg-main-background p-2.5 h-25 min-h-25 rounded-xl opacity-40 border-2 border-rose-500"
      />
    );
  }

  if (editMode) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className="bg-main-background p-2.5 h-25 min-h-25 flex items-center text-left rounded-xl hover:ring-2 hover:ring-inset hover:ring-rose-500 cursor-grab relative"
      >
        <textarea
          className="h-[90%] w-full resize-none border-none rounded bg-transparent text-white focus:outline-none"
          autoFocus
          value={task.content}
          onBlur={() => setEditMode(false)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && e.shiftKey) setEditMode(false);
          }}
          onChange={(e) => updateTask(task.id, e.target.value)}
        />
      </div>
    );
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={() => setEditMode(true)}
      onMouseEnter={() => setMouseIsOver(true)}
      onMouseLeave={() => setMouseIsOver(false)}
      className="bg-main-background p-2.5 h-25 min-h-25 flex items-center text-left rounded-xl hover:ring-2 hover:ring-inset hover:ring-rose-500 cursor-grab relative"
    >
      <div className="flex flex-col gap-1 w-full h-[90%]">
        <button
          onClick={(e) => {
            e.stopPropagation();
            const next = PRIORITY_CYCLE[(PRIORITY_CYCLE.indexOf(task.priority) + 1) % PRIORITY_CYCLE.length];
            updateTaskPriority(task.id, next);
          }}
          className={`self-start text-xs font-semibold px-2 py-0.5 rounded capitalize cursor-pointer ${PRIORITY_STYLES[task.priority]}`}
        >
          {task.priority}
        </button>
        <p className="overflow-y-auto overflow-x-hidden whitespace-pre-wrap text-sm">{task.content}</p>
      </div>
      {mouseIsOver && (
        <button
          onClick={(e) => { e.stopPropagation(); deleteTask(task.id); }}
          className="stroke-white absolute right-4 top-1/2 -translate-y-1/2 bg-column-background p-2 rounded opacity-60 hover:opacity-100"
        >
          <Trash/>
        </button>
      )}
    </div>
  );
};

export default TaskCard;
