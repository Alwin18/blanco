import { models } from '../../wailsjs/go/models';
import { ArrowUp, Minus } from 'lucide-react';
import { useDraggable } from '@dnd-kit/core';

type Task = models.Task;

interface TaskCardProps {
  task: Task;
  onClick: () => void;
}

const priorityConfig = {
  high: {
    icon: ArrowUp,
    color: 'text-red-600',
    bg: 'bg-red-50',
  },
  medium: {
    icon: Minus,
    color: 'text-orange-600',
    bg: 'bg-orange-50',
  },
  low: {
    icon: Minus,
    color: 'text-green-600',
    bg: 'bg-green-50',
  },
};

export function TaskCard({ task, onClick }: TaskCardProps) {
  const priority = priorityConfig[task.priority as keyof typeof priorityConfig];
  const PriorityIcon = priority.icon;

  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: `task-${task.id}`,
    data: {
      type: 'task',
      task,
    },
  });

  const style = transform
    ? {
      transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
    }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      onClick={onClick}
      className={`bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-all cursor-move group ${isDragging ? 'opacity-50' : ''
        }`}
    >
      <h3 className="text-sm font-medium text-gray-900 mb-2 group-hover:text-blue-600">
        {task.title}
      </h3>

      {task.description && (
        <p className="text-xs text-gray-600 mb-3 line-clamp-2">
          {task.description}
        </p>
      )}

      <div className="flex items-center justify-between">
        <div className={`flex items-center space-x-1 px-2 py-1 rounded ${priority.bg}`}>
          <PriorityIcon className={`w-3 h-3 ${priority.color}`} />
          <span className={`text-xs font-medium ${priority.color} capitalize`}>
            {task.priority}
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 rounded-full bg-linear-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-xs font-medium">
            U
          </div>
        </div>
      </div>
    </div>
  );
}
