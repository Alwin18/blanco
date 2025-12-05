import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import {
  DndContext,
  type DragEndEvent,
  type DragOverEvent,
  type DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { models } from '../../wailsjs/go/models';
import { BoardColumn } from './BoardColumn';
import { TaskModal } from './TaskModal';
import { CreateTaskModal } from './CreateTaskModal';
import { CreateTask, DeleteTask, GetAllColumns, GetAllTasks, UpdateTask } from '../../wailsjs/go/backend/App';

type Column = models.Column;
type Project = models.Project;
type Task = models.Task;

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

  // Configure sensors with activation delay to prevent accidental drags
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        delay: 100, // 500ms delay before drag starts
        tolerance: 5, // 5px movement tolerance
      },
    })
  );

  useEffect(() => {
    loadData();
  }, [project.id]);

  const loadData = async () => {
    setLoading(true);
    const columns = await GetAllColumns(project.id);
    const tasks = await GetAllTasks(project.id);
    setColumns(columns);
    setTasks(tasks);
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

  const handleCreateTask = async (taskData: {
    title: string;
    description: string;
    priority: 'low' | 'medium' | 'high';
  }) => {
    const task = models.Task.createFrom({
      project_id: project.id,
      column_id: createColumnId,
      title: taskData.title,
      description: taskData.description,
      priority: taskData.priority,
      position: tasks.filter((t) => t.column_id === createColumnId).length,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    });

    try {
      await CreateTask(project.id, createColumnId, task);
      setIsCreateModalOpen(false);
      await loadData();
    } catch (error) {
      console.error('Failed to create task:', error);
    }
  };

  const handleSaveTask = async (task: Task) => {
    try {
      await UpdateTask(task);
      setIsTaskModalOpen(false);
      await loadData();
    } catch (error) {
      console.error('Failed to update task:', error);
    }
  };

  const handleDeleteTask = async () => {
    if (!selectedTask) return;
    try {
      await DeleteTask(selectedTask.id);
      setIsTaskModalOpen(false);
      await loadData();
    } catch (error) {
      console.error('Failed to delete task:', error);
    }
  };

  const handleDragStart = (event: DragStartEvent) => {
    console.log('🚀 Drag started:', event.active.id);
  };

  const handleDragOver = (_event: DragOverEvent) => {
    // Can be used for visual feedback during drag
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) return;

    const taskId = parseInt(active.id.toString().replace('task-', ''));
    const targetColumnId = parseInt(over.id.toString().replace('column-', ''));

    const draggedTask = tasks.find((t) => t.id === taskId);

    if (!draggedTask || draggedTask.column_id === targetColumnId) {
      return;
    }

    console.log('🎯 Dropping task', taskId, 'into column', targetColumnId);

    // Calculate new position
    const tasksInTargetColumn = tasks.filter(
      (t) => t.column_id === targetColumnId && t.id !== taskId
    );
    const newPosition = tasksInTargetColumn.length;

    // Create updated task
    const updatedTask = models.Task.createFrom({
      ...draggedTask,
      column_id: targetColumnId,
      position: newPosition,
      updated_at: new Date().toISOString(),
    });

    // Store old state for potential rollback
    const oldTasks = tasks;

    // Optimistically update UI
    const newTasks = tasks.map((t) =>
      t.id === taskId ? updatedTask : t
    );

    setTasks(newTasks);
    try {
      // Persist to backend
      await UpdateTask(updatedTask);
      console.log('✅ Task moved successfully');
    } catch (error) {
      console.error('❌ Failed to update task:', error);
      // Revert optimistic update on error
      setTasks(oldTasks);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        < Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
      </div >
    );
  }

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="flex flex-row gap-6 h-[calc(100vh-140px)]">
        {columns && columns.map((column) => {
          const columnTasks = tasks.filter((t) => t.column_id === column.id);

          return (
            <BoardColumn
              key={column.id}
              column={column}
              tasks={columnTasks}
              onTaskClick={handleTaskClick}
              onAddTask={handleAddTask}
            />
          );
        })}
      </div>

      {selectedTask && (
        <TaskModal
          task={selectedTask}
          isOpen={isTaskModalOpen}
          onClose={() => setIsTaskModalOpen(false)}
          onSave={handleSaveTask}
          onDelete={handleDeleteTask}
        />
      )}

      {isCreateModalOpen && (
        <CreateTaskModal
          columnId={createColumnId}
          projectId={project.id}
          isOpen={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
          onCreate={handleCreateTask}
        />
      )}
    </DndContext>
  );
}
