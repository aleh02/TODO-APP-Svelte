export type TodoStatus = 'ongoing' | 'done';

export interface Todo {
    id: string;
    text: string;
    completed: string;
}

export interface List {
    id: string;
    name: string;
    todos: Todo[];
}