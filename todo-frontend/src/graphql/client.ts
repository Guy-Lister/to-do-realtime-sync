import { 
  TasksResponse, 
  CreateTaskResponse, 
  UpdateTaskResponse, 
  UpdateTaskStatusResponse, 
  DeleteTaskResponse,
  CreateTaskVariables,
  UpdateTaskVariables,
  UpdateTaskStatusVariables,
  DeleteTaskVariables
} from '../types';

// Simple GraphQL client using fetch
const GRAPHQL_ENDPOINT = process.env.REACT_APP_GRAPHQL_URL || 'http://localhost:5001/graphql';

interface GraphQLResponse<T> {
  data?: T;
  errors?: Array<{
    message: string;
    locations?: Array<{
      line: number;
      column: number;
    }>;
    path?: string[];
  }>;
}

class GraphQLClient {
  private async request<T>(query: string, variables: Record<string, any> = {}): Promise<T> {
    const response = await fetch(GRAPHQL_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query,
        variables,
      }),
    });

    const result: GraphQLResponse<T> = await response.json();
    
    if (result.errors) {
      throw new Error(result.errors[0]?.message || 'GraphQL Error');
    }
    
    if (!result.data) {
      throw new Error('No data returned from GraphQL query');
    }
    
    return result.data;
  }

  async query<T>(query: string, variables: Record<string, any> = {}): Promise<T> {
    return this.request<T>(query, variables);
  }

  async mutate<T>(mutation: string, variables: Record<string, any> = {}): Promise<T> {
    return this.request<T>(mutation, variables);
  }

  // Typed methods for specific operations
  async getTasks(): Promise<TasksResponse> {
    return this.query<TasksResponse>(GET_TASKS);
  }

  async createTask(variables: CreateTaskVariables): Promise<CreateTaskResponse> {
    return this.mutate<CreateTaskResponse>(CREATE_TASK, variables);
  }

  async updateTask(variables: UpdateTaskVariables): Promise<UpdateTaskResponse> {
    return this.mutate<UpdateTaskResponse>(UPDATE_TASK, variables);
  }

  async updateTaskStatus(variables: UpdateTaskStatusVariables): Promise<UpdateTaskStatusResponse> {
    return this.mutate<UpdateTaskStatusResponse>(UPDATE_TASK_STATUS, variables);
  }

  async deleteTask(variables: DeleteTaskVariables): Promise<DeleteTaskResponse> {
    return this.mutate<DeleteTaskResponse>(DELETE_TASK, variables);
  }
}

export const graphqlClient = new GraphQLClient();

// GraphQL Queries and Mutations
export const GET_TASKS = `
  query GetTasks {
    tasks {
      id
      title
      description
      status
      createdAt
      completedAt
    }
  }
`;

export const CREATE_TASK = `
  mutation CreateTask($title: String!, $description: String) {
    createTask(title: $title, description: $description) {
      id
      title
      description
      status
      createdAt
    }
  }
`;

export const UPDATE_TASK = `
  mutation UpdateTask($id: UUID!, $title: String!, $description: String!, $status: TaskStatus!) {
    updateTask(id: $id, title: $title, description: $description, status: $status) {
      id
      title
      description
      status
      completedAt
    }
  }
`;

export const UPDATE_TASK_STATUS = `
  mutation UpdateTaskStatus($id: UUID!, $status: TaskStatus!) {
    updateTaskStatus(id: $id, status: $status) {
      id
      status
      completedAt
    }
  }
`;

export const DELETE_TASK = `
  mutation DeleteTask($id: UUID!) {
    deleteTask(id: $id)
  }
`;
