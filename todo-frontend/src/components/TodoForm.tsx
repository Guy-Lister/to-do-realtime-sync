import React, { useState } from 'react';
import { 
  View, 
  Flex, 
  TextField, 
  TextArea, 
  Button, 
  ButtonGroup,
  Form
} from '@adobe/react-spectrum';
import Add from '@spectrum-icons/workflow/Add';
import { TodoFormProps } from '../types';

const TodoForm: React.FC<TodoFormProps> = ({ onCreateTask, isDisabled = false }) => {
  const [title, setTitle] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [showFullForm, setShowFullForm] = useState<boolean>(false);
  const [validationErrors, setValidationErrors] = useState<{ title?: string }>({});

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    
    // Clear previous validation errors
    setValidationErrors({});
    
    if (!title.trim()) {
      setValidationErrors({ title: 'Title is required' });
      return;
    }
    
    onCreateTask(title.trim(), description.trim());
    setTitle('');
    setDescription('');
    setShowFullForm(false);
  };

  const handleCancel = (): void => {
    setTitle('');
    setDescription('');
    setShowFullForm(false);
    setValidationErrors({});
  };

  if (!showFullForm) {
    return (
      <View 
        backgroundColor="gray-100" 
        padding="size-200" 
        borderRadius="medium"
        marginBottom="size-300"
      >
        <Flex gap="size-150" alignItems="end">
          <TextField
            flex={1}
            placeholder="Add a new task..."
            value={title}
            onChange={setTitle}
            onFocus={() => setShowFullForm(true)}
            isDisabled={isDisabled}
          />
          <Button 
            variant="cta" 
            onPress={() => setShowFullForm(true)}
            isDisabled={isDisabled}
          >
            <Add />
            <span>Add</span>
          </Button>
        </Flex>
      </View>
    );
  }

  return (
    <View 
      backgroundColor="gray-100" 
      padding="size-300" 
      borderRadius="medium"
      marginBottom="size-300"
    >
      <Form onSubmit={handleSubmit}>
        <Flex direction="column" gap="size-200">
          <TextField
            label="Title"
            placeholder="Enter task title"
            value={title}
            onChange={setTitle}
            validationState={validationErrors.title ? 'invalid' : 'valid'}
            errorMessage={validationErrors.title}
            isRequired
            autoFocus
            isDisabled={isDisabled}
          />
          
          <TextArea
            label="Description"
            placeholder="Enter task description (optional)"
            value={description}
            onChange={setDescription}
            height="size-800"
            isDisabled={isDisabled}
          />
          
          <ButtonGroup>
            <Button 
              variant="secondary" 
              onPress={handleCancel}
              isDisabled={isDisabled}
            >
              Cancel
            </Button>
            <Button 
              variant="cta" 
              type="submit"
              isDisabled={isDisabled}
            >
              Add Task
            </Button>
          </ButtonGroup>
        </Flex>
      </Form>
    </View>
  );
};

export default TodoForm;
