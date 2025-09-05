import { ModeToggle } from "../mode-toggle";


export function TopBar() {
  

  return (
    <div className="w-full flex items-center justify-between bg-white dark:bg-black h-12 px-4 border-b border-slate-200 dark:border-slate-700">
      <div className="text-lg font-bold">My App</div>
      <div className="flex items-center space-x-4">
        {/* Theme menu */}
       <ModeToggle/>
        <button className="px-3 py-1 bg-blue-500 text-white rounded">Login</button>
      </div>
    </div>
  );
}