import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import type { Column, Project, Task } from '@/lib/type';
import { BoardColumn } from './BoardColumn';
import { TaskModal } from './TaskModal';
import { CreateTaskModal } from './CreateTaskModal';
import { GetAllColumns } from '../../wailsjs/go/backend/App'

interface BoardProps {
  project: Project;
}

export function Board({ project }: BoardProps) {
  const [columns, setColumns] = useState<Column[] | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [createColumnId, setCreateColumnId] = useState<number>(0);
  const [draggedTaskId, setDraggedTaskId] = useState<number>(0);



  const dummyTasks: Task[] = [
    {
      column_id: 1,
      created_at: new Date().toISOString(),
      description: 'Description 1',
      id: 1,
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
    const columns = await GetAllColumns(project.id);
    setLoading(true);

    if (columns) setColumns(columns);
    if (dummyTasks) setTasks(dummyTasks);

    setLoading(false);
  };

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task);
    setIsTaskModalOpen(true);
  };

  const handleAddTask = (columnId: number) => {
    setCreateColumnId(columnId);
    setIsCreateModalOpen(true);
  };

  const handleCreateTask = async (newTask: {
    title: string;
    description: string;
    priority: 'low' | 'medium' | 'high';
    columnId: number;
    projectId: number;
  }) => {
    const tasksInColumn = tasks.filter((t) => t.column_id === newTask.columnId);
    const maxPosition = tasksInColumn.length > 0 ? Math.max(...tasksInColumn.map((t) => t.position)) : -1;

    const data: Task = {
      id: tasks.length + 1,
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

  const handleDeleteTask = async (taskId: number) => {
    setTasks(tasks.filter((t) => t.id !== taskId));
  };

  const handleDragStart = (e: React.DragEvent, taskId: number) => {
    setDraggedTaskId(taskId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragEnd = () => {
    setDraggedTaskId(0);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = async (e: React.DragEvent, targetColumnId: number) => {
    e.preventDefault();
    if (!draggedTaskId) return;

    const draggedTask = tasks.find((t) => t.id === draggedTaskId);
    if (!draggedTask || draggedTask.column_id === targetColumnId) {
      setDraggedTaskId(0);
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

    setDraggedTaskId(0);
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
      <div className="flex flex-row gap-6 h-[calc(100vh-140px)]">
        {columns && columns.map((column) => (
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
          setCreateColumnId(0);
        }}
        onCreate={handleCreateTask}
      />
    </>
  );
}
