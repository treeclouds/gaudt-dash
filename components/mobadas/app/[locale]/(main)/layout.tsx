import React from "react";
import { AppBar } from "@/components/appbar/app-bar";

export default function Layout({
  children,
}: {
  children: React.ReactNode,
}) {
  return (
    <AppBar>
      {children}
    </AppBar>
  )
}