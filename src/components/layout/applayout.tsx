import { MainContent } from "./maincontent";
import { SideBar } from "./sidebar";
import { TopBar } from "./topbar";

export function AppLayout() {

    return(
        <div className="flex h-screen w-full max-w-screen">
                <SideBar />
            <div className="w-full flex flex-col">
                <TopBar/>
                <MainContent />
            </div>
        </div>
    )
}