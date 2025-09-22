"use client";
import { useAddTodoMutation } from "@/redux/api/todo";
import { SubmitHandler, useForm } from "react-hook-form";
import "./TodoAdd.scss";

interface IForm {
  title: string;
  name: string;
  image: string;
}

const TodoAdd = () => {
  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<IForm>();
  const [addTodoMutation] = useAddTodoMutation();

  console.log(isSubmitting);

  const addTodo: SubmitHandler<IForm> = async (data) => {
    // const newData = {
    //   title: data.title,
    // };
    await addTodoMutation(data);
  };

  return (
    <section id="todoList">
      <div className="container">
        <div className="todList">
          <form onSubmit={handleSubmit(addTodo)}>
            <input
              placeholder="Имя..."
              type="text"
              {...register("title", { required: true })}
            />

            {isSubmitting ? (
              <button disabled type="button">
                Загрузка...
              </button>
            ) : (
              <button type="submit">Отправить</button>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default TodoAdd;
