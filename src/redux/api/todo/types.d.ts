namespace TODO {
  interface ITodo {
    _id: number;
    title: string;
  }
  type GetTodoResponse = {
    data: ITodo[];
  };
  type GetTodoRequest = void;

  type AddTodoResponse = ITodo;
  type AddTodoRequest = Omit<ITodo, "_id">;

  type DeleteTodoResponse = ITodo[];
  type DeleteTodoRequest = number;

  type EditTodoResponse = ITodo;
  type EditTodoRequest = {
    _id: number;
    newData: Partial<ITodo>;
  };
}
