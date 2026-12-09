import {Category} from '../models/Category.js';

import {
    CategoryCreator,
    type CategoryRow,
} from './CategoryCreator.js';

export class SupabaseCategoryCreator extends CategoryCreator {
    createCategoryFromRow(row: CategoryRow): Category {
        return new Category(
            row.id,
            row.name
        );

    }
}

