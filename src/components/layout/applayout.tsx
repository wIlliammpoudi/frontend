import { CollapsibleSideNav } from "./collapsible-sidenav";
import { MainContent } from "./maincontent";
import { TopBar } from "./topbar";
import { useSidebar } from "@/hooks/use-sidebar";

export function AppLayout() {
  const { isCollapsed } = useSidebar();

    return(
        <div className="flex h-screen w-full max-w-screen ">
            <aside className="flex-shrink-0">
            <CollapsibleSideNav  />
            </aside>
            <div className="w-full flex flex-col">
                <TopBar isCollapsed={isCollapsed} />
                <div className="w-full flex flex-col overflow-y-auto">
                    <MainContent />
                </div>
            </div>
        </div>
    )
}