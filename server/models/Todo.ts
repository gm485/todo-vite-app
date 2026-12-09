
export interface TodoData {
    id: number;
    created_at: string;
    title: string;
    description: string;
    status: string;
    priority: number;
    due_date: string;
    completed_at: string | null;
    updated_at: string | null;
    completed: boolean;
    category: {
        id: number;
        name: string;

    } | null;
};

export class Todo implements TodoData {
    constructor(
        public id: number,
        public created_at: string,
        public title: string,
        public description: string,
        public status: string,
        public priority: number,
        public due_date: string,
        public completed_at: string | null,
        public updated_at: string,
        public completed: boolean,
        public category: TodoData['category']
    ) {}
}