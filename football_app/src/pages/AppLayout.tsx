import Menu from "./Menu";
import { Outlet } from "react-router";
export function AppLayout(){
    return (
        <main>
            app layout
            <Menu/>
            <Outlet />
        </main>
    );
}