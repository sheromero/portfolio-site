import { Outlet } from "@tanstack/react-router";
import React from "react";

export default function CenteredLayout({ children }: React.PropsWithChildren) {
  return (
    <main className="mx-auto max-w-3xl flex flex-col px-8 min-h-screen">
      {children ?? <Outlet />}
    </main>
  );
}