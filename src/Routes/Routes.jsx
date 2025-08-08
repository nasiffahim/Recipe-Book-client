import { createBrowserRouter } from "react-router";
import Root from "../Layout/Root/Root";
import Home from "../Pages/Home/Home";
import EditRecipe from "../Pages/EditRecipe/EditRecipe";
import AddRecipe from "../Pages/AddRecipe/AddRecipe";
import AllRecipe from "../Pages/AllRecipe/AllRecipe";
import RecipeDetails from "../Pages/RecipeDetails/RecipeDetails";
import MyRecipes from "../Pages/MyRecipes/MyRecipes";
import LogIn from "../Pages/LogIn/LogIn";
import SignIn from "../Pages/SignIn/SignIn";
import AuthLayout from "../Layout/Auth/AuthLayout";
import PrivateRoute from "../Provider/PrivateRoute";
import ErrorPage from "../Components/ErrorPage/ErrorPage";

const Router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      {
        index: true,
        loader: () =>
          fetch(
            "https://recipe-book-server-sigma-six.vercel.app/recipes/by-likes"
          ),
        element: <Home />,
      },
      {
        path: "all-recipe",
        element: <AllRecipe />,
        loader: () =>
          fetch("https://recipe-book-server-sigma-six.vercel.app/recipes"),
      },
      {
        path: "recipe/:id",
        element: (
          <PrivateRoute>
            <RecipeDetails />
          </PrivateRoute>
        ),
      },
      {
        path: "my-recipes",
        element: (
          <PrivateRoute>
            <MyRecipes />
          </PrivateRoute>
        ),
        loader: () =>
          fetch("https://recipe-book-server-sigma-six.vercel.app/recipes"),
      },
      {
        path: "add-recipe",
        element: (
          <PrivateRoute>
            <AddRecipe />
          </PrivateRoute>
        ),
      },
      {
        path: "edit-recipe",
        element: <EditRecipe />,
      },
    ],
  },
  {
    path: "auth",
    element: <AuthLayout />,
    children: [
      {
        path: "log-in",
        element: <LogIn />,
      },
      {
        path: "sign-in",
        element: <SignIn />,
      },
    ],
  },
  {
    path: "*",
    element: <ErrorPage />,
  },
  {
    path: "auth/*",
    element: <ErrorPage />,
  },
]);

export default Router;
