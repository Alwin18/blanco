import { models } from '../../wailsjs/go/models';
import { Plus } from 'lucide-react';
import { TaskCard } from './TaskCard';
import { useDroppable } from '@dnd-kit/core';

type Column = models.Column;
type Task = models.Task;

interface BoardColumnProps {
  column: Column;
  tasks: Task[];
  onTaskClick: (task: Task) => void;
  onAddTask: (columnId: number) => void;
}

export function BoardColumn({
  column,
  tasks,
  onTaskClick,
  onAddTask,
}: BoardColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: `column-${column.id}`,
    data: {
      type: 'column',
      column,
    },
  });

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
        ref={setNodeRef}
        className={`flex-1 flex flex-col space-y-3 min-h-[200px] rounded-lg p-4 border-2 border-dashed transition-colors ${isOver ? 'border-blue-400 bg-blue-50' : 'bg-gray-50 border-transparent hover:border-blue-200'
          }`}
      >
        {isOver && (
          <div className="text-center py-4 text-sm text-blue-600 font-medium">
            ↓ Drop here ↓
          </div>
        )}

        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onClick={() => onTaskClick(task)}
          />
        ))}

        {/* Empty space to make drop easier */}
        <div className="flex-1 min-h-[100px]" />
      </div>
    </div>
  );
}
