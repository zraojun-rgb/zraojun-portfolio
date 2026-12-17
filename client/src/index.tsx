import React from "react";
import { createRoot } from "react-dom/client";
import { createPortal } from "react-dom";
import { BrowserRouter } from "react-router-dom";
import { ErrorBoundary } from "react-error-boundary";

import RoutesComponent from "./app.tsx";
import "./index.css";
import { Toaster } from "@client/src/components/ui/sonner";

const MainApp = () => {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ErrorBoundary
        fallback={
          <main className="flex min-h-screen items-center justify-center bg-[#f3f2eb] p-6 text-center text-[#123638]">
            <div>
              <h1 className="text-2xl font-black">页面暂时无法加载</h1>
              <p className="mt-3 text-sm">请刷新页面，或通过 zraojun@gmail.com 联系我。</p>
            </div>
          </main>
        }
      >
        <RoutesComponent />
        {createPortal(<Toaster />, document.body)}
      </ErrorBoundary>
    </BrowserRouter>
  );
};

createRoot(document.getElementById("root")!).render(<MainApp />);
