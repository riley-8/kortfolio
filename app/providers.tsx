"use client";

import { ReactNode } from "react";
import { useLenis } from "@/hooks/useLenis";

export function Providers({ children }: { children: ReactNode }) {
  useLenis();
  return <>{children}</>;
}
