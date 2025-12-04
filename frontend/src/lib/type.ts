export interface Project {
    id: string;
    name: string;
    description: string;
    key: string;
    created_at: string;
    updated_at: string;
}

export interface Column {
    id: string;
    project_id: string;
    name: string;
    position: number;
    created_at: string;
}

export interface Task {
    id: string;
    project_id: string;
    column_id: string;
    title: string;
    description: string;
    priority: 'low' | 'medium' | 'high';
    position: number;
    created_at: string;
    updated_at: string;
}