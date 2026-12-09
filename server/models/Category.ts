export interface CategoryData {
    id: number;
    name: string;
}

export class Category implements CategoryData{

    constructor(
        public id: number,
        public name: string,
    ) 
    {}

}