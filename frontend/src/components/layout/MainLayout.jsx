import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

export default function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="relative flex flex-1 flex-col">
        <Outlet />
      </main>
    </div>
  );
}
