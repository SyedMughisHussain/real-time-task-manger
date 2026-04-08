import { createBrowserRouter } from "react-router";
import { SignInPage } from "../features/auth/pages/SignIn";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: SignInPage,
    // children: [
    //   { index: true, Component: Home },
    //   { path: "about", Component: About },
    // ],
  },
]);
