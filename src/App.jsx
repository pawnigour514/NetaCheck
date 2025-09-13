import { Outlet } from "react-router-dom";
import ChatBot from "./component/ChatBot";
import Navbar from "./component/Navbar";

const App = () => {
  return (
    <div>
      <ChatBot />
      <Navbar />
      <Outlet />
    </div>
  );
};

export default App;

