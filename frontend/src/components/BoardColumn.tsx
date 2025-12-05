import { models } from '../../wailsjs/go/models';
import { Plus } from 'lucide-react';
import { TaskCard } from './TaskCard';

type Column = models.Column;
type Task = models.Task;

interface BoardColumnProps {
  column: Column;
  tasks: Task[];
  onTaskClick: (task: Task) => void;
  onAddTask: (columnId: number) => void;
  onDragStart: (e: React.DragEvent, taskId: number) => void;
  onDragEnd: () => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent, columnId: number) => void;
}

export function BoardColumn({
  column,
  tasks,
  onTaskClick,
  onAddTask,
  onDragStart,
  onDragEnd,
  onDragOver,
  onDrop,
}: BoardColumnProps) {
  return (
    <div className="flex flex-col h-full w-full">
      <div className="flex items-center justify-between mb-4 px-1">
        <div className="flex items-center space-x-2">
          <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
            {column.name}
          </h2>
          <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
            {tasks.length}
          </span>
        </div>

        <button
          onClick={() => onAddTask(column.id)}
          className="p-1 hover:bg-gray-100 rounded transition-colors"
          title="Add task"
        >
          <Plus className="w-4 h-4 text-gray-600" />
        </button>
      </div>

      <div
        onDragOver={onDragOver}
        onDrop={(e) => onDrop(e, column.id)}
        className="flex-1 space-y-3 min-h-[200px] bg-gray-50 rounded-lg p-3 border-2 border-dashed border-transparent hover:border-blue-200 transition-colors"
      >
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onClick={() => onTaskClick(task)}
            onDragStart={onDragStart}
            onDragEnd={onDragEnd}
          />
        ))}
      </div>
    </div>
  );
}
