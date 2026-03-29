export type Id = string | number

export type Column = {
    id: Id,
    title: string

}

export type Priority = "low" | "medium" | "high";

export type Task = {
    id: Id;
    columnId: Id;
    content: string;
    priority: Priority;
}