
export function SideBar() {
  return (
    <div className="w-64 h-full flex flex-col border-r-2">
      <div className="p-4 text-xl font-bold border-b border-gray-700">
        Sidebar
      </div>
      <nav className="flex-1 p-4 space-y-2">
        <a href="#" className="block px-3 py-2 rounded hover:bg-gray-700">
          Home
        </a>
        <a href="#" className="block px-3 py-2 rounded hover:bg-gray-700">
          Profile
        </a>
        <a href="#" className="block px-3 py-2 rounded hover:bg-gray-700">
          Settings
        </a>
        <a href="#" className="block px-3 py-2 rounded hover:bg-gray-700">
          Logout
        </a>
      </nav>
    </div>
  );
}   