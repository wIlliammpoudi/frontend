import { CollapsibleSideNav } from "./collapsible-sidenav";
import { MainContent } from "./maincontent";
import { TopBar } from "./topbar";

export function AppLayout() {

    return(
        <div className="flex h-screen w-full max-w-screen">
                {/* <SideBar /> */}
                <CollapsibleSideNav />
            <div className="w-full flex flex-col">
                <TopBar/>
                <MainContent />
            </div>
        </div>
    )
}