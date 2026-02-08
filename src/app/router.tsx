import { createBrowserRouter } from "react-router-dom";
import { ManagerPage } from "../pages/manager/ManagerPage";
import { ServerPage } from "../pages/server/ServerPage";

export const router = createBrowserRouter([
    { path: "/manager", element: <ManagerPage /> },
    { path: "/server", element: <ServerPage /> },
    // 편의상 기본 진입은 서버 화면으로
    { path: "/", element: <ServerPage /> },
]);
