import TodoApp from "./components/Todo/TodoApp";
import UserForm from "./components/Forms/UserForm";
import MultiProgressBar from "./components/Progress/MultiProgressBar";
import CountdownTimer from "./components/Timer/CountdownTimer";
import SearchList from "./components/Search/SearchList";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6 grid gap-6">
      <TodoApp />
      <UserForm />
      <MultiProgressBar />
      <CountdownTimer initialMinutes={1} />
      <SearchList />
    </div>
  );
}
