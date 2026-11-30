import { Outlet, ScrollRestoration } from "react-router"
import { MainFooter } from "./MainFooter"
import { Navbar } from "../home/Navbar"

export const RootLayout = () => {

  return (
    <div className="flex min-h-screen flex-col">
        <Navbar/>
            <main className="flex-1 flex flex-col">
                <Outlet />
            </main>
        <MainFooter />
        <ScrollRestoration />
    </div>
  )
}
