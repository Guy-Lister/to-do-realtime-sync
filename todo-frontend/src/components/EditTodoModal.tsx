import React, { useState } from 'react';
import { 
  View, 
  Flex, 
  TextField, 
  TextArea, 
  Button, 
  ButtonGroup,
  Picker,
  Item,
  Form
} from '@adobe/react-spectrum';
import { EditTodoModalProps, TaskStatus } from '../types';

const EditTodoModal: React.FC<EditTodoModalProps> = ({ task, onClose, onUpdateTask }) => {
  const [title, setTitle] = useState<string>(task.title);
  const [description, setDescription] = useState<string>(task.description || '');
  const [status, setStatus] = useState<TaskStatus>(task.status);
  const [validationErrors, setValidationErrors] = useState<{ title?: string }>({});

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    
    // Clear previous validation errors
    setValidationErrors({});
    
    if (!title.trim()) {
      setValidationErrors({ title: 'Title is required' });
      return;
    }
    
    onUpdateTask(task.id, title.trim(), description.trim(), status);
  };

  const handleCancel = (): void => {
    setValidationErrors({});
    onClose();
  };

  const handleStatusChange = (selectedStatus: React.Key | null): void => {
    if (selectedStatus) {
      setStatus(selectedStatus as TaskStatus);
    }
  };

  return (
    <View padding="size-200">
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
          />
          
          <TextArea
            label="Description"
            placeholder="Enter task description (optional)"
            value={description}
            onChange={setDescription}
            height="size-800"
          />
          
          <Picker
            label="Status"
            selectedKey={status}
            onSelectionChange={handleStatusChange}
          >
            <Item key={TaskStatus.PENDING}>Pending</Item>
            <Item key={TaskStatus.COMPLETED}>Completed</Item>
          </Picker>
          
          <ButtonGroup>
            <Button 
              variant="secondary" 
              onPress={handleCancel}
            >
              Cancel
            </Button>
            <Button 
              variant="cta" 
              type="submit"
            >
              Update Task
            </Button>
          </ButtonGroup>
        </Flex>
      </Form>
    </View>
  );
};

export default EditTodoModal;
