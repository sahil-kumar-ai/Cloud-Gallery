import { Outlet } from "react-router";

function AppLayout() {
  return (
    <>
      <p>Navbar</p>

      <p>Sidebar</p>

      <main className="app-main-content">
        <Outlet />   {/* For Showing Child Components */ }
      </main>
    </>
  );
}

export default AppLayout;