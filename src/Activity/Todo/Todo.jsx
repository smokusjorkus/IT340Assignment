import { TodoProvider } from "./TodoProvider";
import TodoInput from "./TodoInput";
import TodoList from "./TodoList";

export default function Todo() {
  return (
    <TodoProvider>
      <h2>Todo App</h2>
      <TodoInput />
      <TodoList />
    </TodoProvider>
  );
}
