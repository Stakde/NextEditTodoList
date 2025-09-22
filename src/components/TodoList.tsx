"use client";
import {
  useDeleteTodoMutation,
  useEditTodoMutation,
  useGetTodoQuery,
} from "@/redux/api/todo";
import "./TodoList.scss";
import { FC, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";

interface IEditForm {
  title: string;
}

const TodoList: FC = () => {
  const { data } = useGetTodoQuery();
  const [deleteTodoMutation] = useDeleteTodoMutation();
  const [editTodoMutation] = useEditTodoMutation();
  const {
    register,
    handleSubmit,
    setValue,
    formState: { isSubmitting },
  } = useForm<IEditForm>();
  const [editId, setEditId] = useState<number | null>(null);

  const editTodo: SubmitHandler<IEditForm> = async (data) => {
    await editTodoMutation({ _id: editId!, newData: data });
    setEditId(null);
  };

  console.log(data?.data);

  return (
    <section id="todoList">
      <div className="container">
        <div className="todoList">
          {data?.data.map((el) => (
            <div className="product" key={el._id}>
              {editId === el._id ? (
                <>
                  <form onSubmit={handleSubmit(editTodo)}>
                    <input
                      type="text"
                      placeholder="edit title"
                      {...register("title", { required: true })}
                    />
                    {isSubmitting ? (
                      <button disabled type="button">
                        Загрузка...
                      </button>
                    ) : (
                      <button type="submit">Сохранить</button>
                    )}

                    <button type="button" onClick={() => setEditId(null)}>
                      Отмена
                    </button>
                  </form>
                </>
              ) : (
                <>
                  <h1>{el.title}</h1>
                  <button
                    onClick={() => {
                      setEditId(el._id);
                      setValue("title", el.title);
                    }}
                  >
                    Изменить
                  </button>
                  <button
                    onClick={async () => await deleteTodoMutation(el._id)}
                  >
                    Удалить
                  </button>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TodoList;
