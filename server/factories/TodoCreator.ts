import { TodoRow } from "./todoFactory.js";
import { Todo } from "../models/Todo.js";

export abstract class TodoCreator {
    abstract createTodoFromRow(row: TodoRow): Todo;
}