import { RouterProvider } from "react-router-dom";
import { router } from "../src/app/router";
import { AppProviders } from "../src/app/provider";

export default function App() {
  return (
    <AppProviders>
      <RouterProvider router={router} />
    </AppProviders>
  );
}
