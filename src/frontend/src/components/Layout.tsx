import { Outlet } from "@tanstack/react-router";
import { Footer } from "./Footer";
import { GetStartedModal } from "./GetStartedModal";
import { Nav } from "./Nav";

export function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7FB]">
      <Nav />
      <main className="flex-1 pt-16">
        <Outlet />
      </main>
      <Footer />
      <GetStartedModal />
    </div>
  );
}
