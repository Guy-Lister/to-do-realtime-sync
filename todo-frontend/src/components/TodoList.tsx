import React from 'react';
import { 
  View, 
  Flex, 
  Text, 
  Checkbox, 
  Button, 
  ButtonGroup,
  Divider,
  ActionButton,
  StatusLight
} from '@adobe/react-spectrum';
import Edit from '@spectrum-icons/workflow/Edit';
import Delete from '@spectrum-icons/workflow/Delete';
import { TodoListProps, TaskStatus } from '../types';

const TodoList: React.FC<TodoListProps> = ({ 
  tasks, 
  onToggleTask, 
  onDeleteTask, 
  onEditTask, 
  isDisabled = false 
}) => {
  if (!tasks || tasks.length === 0) {
    return (
      <View 
        padding="size-400" 
        backgroundColor="gray-100" 
        borderRadius="medium"
      >
        <Text>No tasks yet. Add one above!</Text>
      </View>
    );
  }

  const handleDelete = (taskId: string): void => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      onDeleteTask(taskId);
    }
  };

  return (
    <View>
      {tasks.map((task, index) => {
        const isCompleted = task.status === TaskStatus.COMPLETED;
        
        return (
          <View key={task.id}>
            <View 
              backgroundColor={isCompleted ? 'gray-50' : 'gray-100'}
              padding="size-300" 
              borderRadius="medium"
              marginBottom="size-200"
            >
              <Flex alignItems="start" gap="size-200">
                <Checkbox
                  isSelected={isCompleted}
                  onChange={() => onToggleTask(task)}
                  isDisabled={isDisabled}
                  marginTop="size-50"
                />
                
                <View flex={1} minWidth={0}>
                  <Flex direction="column" gap="size-100">
                    <Flex alignItems="center" gap="size-150">
                      <Text 
                        UNSAFE_style={{
                          textDecoration: isCompleted ? 'line-through' : 'none',
                          color: isCompleted ? 'var(--spectrum-global-color-gray-600)' : 'var(--spectrum-global-color-gray-900)',
                          fontWeight: isCompleted ? 'normal' : 'bold'
                        }}
                      >
                        {task.title}
                      </Text>
                      <StatusLight 
                        variant={isCompleted ? 'positive' : 'notice'}
                      >
                        {task.status === TaskStatus.COMPLETED ? 'Completed' : 'Pending'}
                      </StatusLight>
                    </Flex>
                    
                    {task.description && (
                      <Text 
                        UNSAFE_style={{
                          textDecoration: isCompleted ? 'line-through' : 'none',
                          color: isCompleted ? 'var(--spectrum-global-color-gray-600)' : 'var(--spectrum-global-color-gray-800)'
                        }}
                      >
                        {task.description}
                      </Text>
                    )}
                    
                    <Text 
                      UNSAFE_style={{ 
                        color: 'var(--spectrum-global-color-gray-500)',
                        fontSize: '12px'
                      }}
                    >
                      Created: {new Date(task.createdAt).toLocaleDateString()}
                      {task.completedAt && (
                        <> • Completed: {new Date(task.completedAt).toLocaleDateString()}</>
                      )}
                    </Text>
                  </Flex>
                </View>
                
                <ButtonGroup>
                  <ActionButton
                    onPress={() => onEditTask(task)}
                    isQuiet
                    isDisabled={isDisabled}
                    aria-label="Edit task"
                  >
                    <Edit />
                  </ActionButton>
                  <ActionButton
                    onPress={() => handleDelete(task.id)}
                    isQuiet
                    isDisabled={isDisabled}
                    aria-label="Delete task"
                  >
                    <Delete />
                  </ActionButton>
                </ButtonGroup>
              </Flex>
            </View>
            
            {index < tasks.length - 1 && (
              <Divider marginBottom="size-200" />
            )}
          </View>
        );
      })}
    </View>
  );
};

export default TodoList;
