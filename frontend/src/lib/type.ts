export interface Project {
    id: number;
    name: string;
    description: string;
    key: string;
    created_at: string;
    updated_at: string;
}

export interface Column {
    id: number;
    project_id: number;
    name: string;
    position: number;
    created_at: string;
}

export interface Task {
    id: number;
    project_id: number;
    column_id: number;
    title: string;
    description: string;
    priority: 'low' | 'medium' | 'high';
    position: number;
    created_at: string;
    updated_at: string;
}