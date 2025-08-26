import { Link } from "react-router";
import { ModeToggle } from "../mode-toggle";

const Navbar = () => {
  return (
    <div>
      <nav className="max-w-7xl mx-auto h-16 flex items-center gap-3 justify-between">
        <div className="flex items-center">
          <span className="font-bold ml-2">Task</span>Master
        </div>
        <div className="flex gap-10">
          <Link to={"/"}>Home</Link>
          <Link to={"/user"}>User</Link>
          <Link to={"/tasks"}>Tasks</Link>
        </div>
        <div className="ml-auto">
          <ModeToggle></ModeToggle>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
