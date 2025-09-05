import React, { useState, useEffect } from 'react';
import { 
  View, 
  Flex, 
  Heading, 
  ProgressCircle,
  Well,
  Text
} from '@adobe/react-spectrum';
import { graphqlClient } from '../graphql/client';
import { Task, TaskStatus } from '../types';
import TodoForm from './TodoForm';
import TodoList from './TodoList';
import EditTodoModal from './EditTodoModal';

function TodoApp(): JSX.Element {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [editTask, setEditTask] = useState<Task | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // Load tasks on component mount
  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async (): Promise<void> => {
    try {
      setLoading(true);
      setError(null);
      const data = await graphqlClient.getTasks();
      setTasks(data.tasks || []);
    } catch (err) {
      console.error('Load tasks error:', err);
      setError('Failed to load tasks. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (title: string, description?: string): Promise<void> => {
    try {
      setError(null);
      setIsSubmitting(true);
      
      await graphqlClient.createTask({ 
        title, 
        description: description || null 
      });
      
      // Reload tasks to get updated list
      await loadTasks();
    } catch (err) {
      console.error('Create task error:', err);
      setError('Failed to create task. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateTask = async (
    id: string, 
    title: string, 
    description: string, 
    status: TaskStatus
  ): Promise<void> => {
    try {
      setError(null);
      setIsSubmitting(true);
      
      await graphqlClient.updateTask({
        id,
        title,
        description: description || null,
        status
      });
      
      // Reload tasks to get updated list
      await loadTasks();
      setEditTask(null);
    } catch (err) {
      console.error('Update task error:', err);
      setError('Failed to update task. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggleTask = async (task: Task): Promise<void> => {
    try {
      setError(null);
      setIsSubmitting(true);
      
      const newStatus = task.status === TaskStatus.PENDING ? TaskStatus.COMPLETED : TaskStatus.PENDING;
      
      await graphqlClient.updateTaskStatus({
        id: task.id,
        status: newStatus
      });
      
      // Reload tasks to get updated list
      await loadTasks();
    } catch (err) {
      console.error('Toggle task error:', err);
      setError('Failed to update task status. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteTask = async (id: string): Promise<void> => {
    try {
      setError(null);
      setIsSubmitting(true);
      
      await graphqlClient.deleteTask({ id });
      
      // Reload tasks to get updated list
      await loadTasks();
    } catch (err) {
      console.error('Delete task error:', err);
      setError('Failed to delete task. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEditClick = (task: Task): void => {
    setEditTask(task);
  };

  const handleCloseModal = (): void => {
    setEditTask(null);
  };

  if (loading && tasks.length === 0) {
    return (
      <View padding="size-400" maxWidth="size-6000" margin="0 auto">
        <Flex direction="column" gap="size-300" alignItems="center">
          <ProgressCircle aria-label="Loading tasks..." isIndeterminate />
          <Text>Loading tasks...</Text>
        </Flex>
      </View>
    );
  }

  return (
    <View padding="size-400" maxWidth="size-6000" margin="0 auto">
      <Flex direction="column" gap="size-300">
        <Heading level={1}>Task Manager</Heading>
        
        {error && (
          <Well marginBottom="size-200">
            <Text UNSAFE_style={{ color: 'var(--spectrum-global-color-red-500)' }}>{error}</Text>
          </Well>
        )}
        
        {isSubmitting && (
          <View marginBottom="size-200">
            <ProgressCircle aria-label="Processing..." isIndeterminate size="S" />
          </View>
        )}
        
        <TodoForm onCreateTask={handleCreateTask} isDisabled={isSubmitting} />
        
        <TodoList 
          tasks={tasks}
          onToggleTask={handleToggleTask}
          onDeleteTask={handleDeleteTask}
          onEditTask={handleEditClick}
          isDisabled={isSubmitting}
        />
        
        {editTask && (
          <View
            position="fixed"
            top="50%"
            left="50%"
            backgroundColor="gray-50"
            padding="size-400"
            borderRadius="medium"
            borderWidth="thin"
            borderColor="gray-400"
            zIndex={1000}
            minWidth="size-4600"
            maxWidth="size-6000"
            UNSAFE_style={{
              transform: 'translate(-50%, -50%)',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
            }}
          >
            <Heading level={3} marginBottom="size-200">Edit Task</Heading>
            <EditTodoModal 
              task={editTask}
              onClose={handleCloseModal}
              onUpdateTask={handleUpdateTask}
            />
          </View>
        )}
        
      </Flex>
    </View>
  );
}

export default TodoApp;
