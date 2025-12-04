import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import type { Column, Project, Task } from '@/lib/type';
import { BoardColumn } from './BoardColumn';
import { TaskModal } from './TaskModal';
import { CreateTaskModal } from './CreateTaskModal';

interface BoardProps {
  project: Project;
}

export function Board({ project }: BoardProps) {
  const [columns, setColumns] = useState<Column[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [createColumnId, setCreateColumnId] = useState('');
  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);

  const dummyColumns: Column[] = [
    {
      id: '1',
      created_at: new Date().toISOString(),
      name: 'To Do',
      position: 0,
      project_id: project.id,
    },
    {
      id: '2',
      created_at: new Date().toISOString(),
      name: 'In Progress',
      position: 1,
      project_id: project.id,
    },
    {
      id: '3',
      created_at: new Date().toISOString(),
      name: 'Done',
      position: 2,
      project_id: project.id,
    },
  ];

  const dummyTasks: Task[] = [
    {
      column_id: '1',
      created_at: new Date().toISOString(),
      description: 'Description 1',
      id: '1',
      priority: 'low',
      position: 0,
      project_id: project.id,
      title: 'Task 1',
      updated_at: new Date().toISOString(),
    }
  ];

  useEffect(() => {
    loadData();
  }, [project.id]);

  const loadData = async () => {
    setLoading(true);

    if (dummyColumns) setColumns(dummyColumns);
    if (dummyTasks) setTasks(dummyTasks);

    setLoading(false);
  };

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task);
    setIsTaskModalOpen(true);
  };

  const handleAddTask = (columnId: string) => {
    setCreateColumnId(columnId);
    setIsCreateModalOpen(true);
  };

  const handleCreateTask = async (newTask: {
    title: string;
    description: string;
    priority: 'low' | 'medium' | 'high';
    columnId: string;
    projectId: string;
  }) => {
    const tasksInColumn = tasks.filter((t) => t.column_id === newTask.columnId);
    const maxPosition = tasksInColumn.length > 0 ? Math.max(...tasksInColumn.map((t) => t.position)) : -1;

    const data: Task = {
      id: crypto.randomUUID(),
      title: newTask.title,
      description: newTask.description,
      priority: newTask.priority,
      column_id: newTask.columnId,
      project_id: newTask.projectId,
      position: maxPosition + 1,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    setTasks([...tasks, data]);
  };

  const handleSaveTask = async (updatedTask: Partial<Task>) => {
    setTasks(tasks.map((t) =>
      t.id === updatedTask.id
        ? { ...t, ...updatedTask, updated_at: new Date().toISOString() }
        : t
    ))
  };

  const handleDeleteTask = async (taskId: string) => {
    setTasks(tasks.filter((t) => t.id !== taskId));
  };

  const handleDragStart = (e: React.DragEvent, taskId: string) => {
    setDraggedTaskId(taskId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragEnd = () => {
    setDraggedTaskId(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = async (e: React.DragEvent, targetColumnId: string) => {
    e.preventDefault();
    if (!draggedTaskId) return;

    const draggedTask = tasks.find((t) => t.id === draggedTaskId);
    if (!draggedTask || draggedTask.column_id === targetColumnId) {
      setDraggedTaskId(null);
      return;
    }

    const tasksInTargetColumn = tasks.filter(
      (t) => t.column_id === targetColumnId && t.id !== draggedTaskId
    );
    const newPosition = tasksInTargetColumn.length;
    setTasks(
      tasks.map((t) =>
        t.id === draggedTaskId
          ? {
            ...t,
            column_id: targetColumnId,
            position: newPosition,
            updated_at: new Date().toISOString(),
          }
          : t
      )
    );

    setDraggedTaskId(null);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[calc(100vh-140px)]">
        {columns.map((column) => (
          <BoardColumn
            key={column.id}
            column={column}
            tasks={tasks.filter((t) => t.column_id === column.id)}
            onTaskClick={handleTaskClick}
            onAddTask={handleAddTask}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          />
        ))}
      </div>

      <TaskModal
        task={selectedTask}
        isOpen={isTaskModalOpen}
        onClose={() => {
          setIsTaskModalOpen(false);
          setSelectedTask(null);
        }}
        onSave={handleSaveTask}
        onDelete={handleDeleteTask}
      />

      <CreateTaskModal
        isOpen={isCreateModalOpen}
        columnId={createColumnId}
        projectId={project.id}
        onClose={() => {
          setIsCreateModalOpen(false);
          setCreateColumnId('');
        }}
        onCreate={handleCreateTask}
      />
    </>
  );
}
