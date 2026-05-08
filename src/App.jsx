import { TodoProvider } from "./context/TodoContext";
import List from "./my pages/list";
import Form from "./my pages/form";
import { Profile } from "./my pages/Profile";

const App = () => {
  // todo state variable we help us with inserating todos inside the state variable todos -> initial an empty object
  

  return (
    <TodoProvider>
      <Form/>
      {/* Mapping through each array i.e. each todo */}
      <List/>
      <Profile/>
    </TodoProvider>
  );
};

export default App;