import { Outlet } from "react-router";
import Navbar from "./components/navbar/Navbar";

function App() {
  return (
    <>
      <Navbar></Navbar>
      <main className="max-w-7xl mx-auto">
        <Outlet></Outlet>
      </main>
    </>
  );
}

export default App;
