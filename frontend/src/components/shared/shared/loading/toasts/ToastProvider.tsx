
import type { ReactNode } from "react";
import { ToastProvider as BaseToastProvider } from "@/context/ToastContext";
import ToastViewport from "./ToastViewport";

interface ToastProviderProps {
  children: ReactNode;
  position?: "top-right" | "top-left" | "bottom-right" | "bottom-left" | "top-center" | "bottom-center";
}

export default function ToastProvider({
  children,
  position = "top-right",
}: ToastProviderProps) {
  return (
    <BaseToastProvider>
      {children}
      <ToastViewport position={position} />
    </BaseToastProvider>
  );
}
