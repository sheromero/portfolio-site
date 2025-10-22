import { Outlet } from "@tanstack/react-router";
import React from "react";

export default function FullWidthLayout({ children }: React.PropsWithChildren) {
  return (
    <main className="w-full min-h-screen overflow-x-auto px-4 sm:px-6 lg:px-8">
      {children ?? <Outlet />}
    </main>
  );
}