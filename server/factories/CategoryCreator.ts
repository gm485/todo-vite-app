import type {Category} from '../models/Category.js';

export type CategoryRow = {
    id: number;
    name: string;
    created_at: string;
}

export abstract class CategoryCreator {
    abstract createCategoryFromRow(row: CategoryRow): Category;
}