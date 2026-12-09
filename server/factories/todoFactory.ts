import {Todo} from '../models/Todo.js';
import { TodoCreator } from './TodoCreator.js';
import {
    CategoryCreator,
    type CategoryRow,
} from './CategoryCreator.js';
import {SupabaseCategoryCreator} from './SupabaseCategoryCreator.js'

//place holder for the types of the rows in the database


export type TodoRow = {
    id: number;
    title: string;
    description: string;
    completed_at: string | null;
    priority: number | 0;
    created_at: string;
    status: string;
    due_date: string;
    updated_at: string | null;
    categories_id: number;
    categories: CategoryRow | null;
};

export class TodoFactory extends TodoCreator{
    constructor(
        private categoryCreator: CategoryCreator = new SupabaseCategoryCreator()
    ) {
        super();
    }
    createTodoFromRow(row: TodoRow): Todo {
        const category = row.categories ? 
            this.categoryCreator.createCategoryFromRow(row.categories) : null;

        return new Todo(
            row.id,
            row.created_at,
            row.title,
            row.description,
            row.status,
            row.priority,
            row.due_date,
            row.completed_at,
            row.updated_at || '',
            !!row.completed_at, // Assuming completed is true if completed_at is not null
            category
        )
    }

    
}
