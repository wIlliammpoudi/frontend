import { Outlet } from "react-router";

export function MainContent() {
  return (
    <div className="flex-1 p-4">
      <Outlet />
    </div>
  );
}
