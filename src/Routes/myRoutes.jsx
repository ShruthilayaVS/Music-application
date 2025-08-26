import { createBrowserRouter } from "react-router-dom";
import Layout from "../Layout/Layout";
import Login from "../Auth/Login";
import Register from "../Auth/Register";
import ResetPassword from "../Auth/ResetPassword";
import ProfileContainer from "../Components/userProfile/ProfileContainer";
import MyAccount from "../Components/userProfile/MyAccount";
import UploadProfilePhoto from "../Components/userProfile/UploadProfilePhoto";
import ChangePassword from "../Components/userProfile/ChangePassword";
import DeleteAccount from "../Components/userProfile/DeleteAccount";
import AddProfile from "../Components/userProfile/AddProfile";
import AdminContainer from "../Admin/AdminContainer";
import CreateAlbum from "../Admin/Album/CreateAlbum";
import AlbumLandingContainer from "../Albumlanding/AlbumLandingContainer";
import PopularAlbums from "../Albumlanding/PopularAlbums";
import AlbumDetails from "../Albumlanding/AlbumDetails";
import PublicRoutes from "./PublicRoutes";
import PrivateRoutes from "./PrivateRoutes";

let myRoutes = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <AlbumLandingContainer />,
        children: [
          {
            index: true,
            element: <PopularAlbums />,
          },
          {
            path: "album-details/:title",
            element: <AlbumDetails />,
          },
        ],
      },
      {
        path: "/auth",
        children: [
          {
            path: "login",
            element: (
              <PublicRoutes>
                <Login />
              </PublicRoutes>
            ),
          },
          {
            path: "register",
            element: (
              <PublicRoutes>
                <Register />
              </PublicRoutes>
            ),
          },
          {
            path: "reset-password",
            element: (
              <PublicRoutes>
                <ResetPassword />
              </PublicRoutes>
            ),
          },
        ],
      },
      {
        path: "/admin",
        element: <AdminContainer />,
        children: [
          {
            path: "create-album",
            element: <CreateAlbum />,
          },
        ],
      },
      {
        path: "/user/profile",
        element: (
          <PrivateRoutes>
            <ProfileContainer />
          </PrivateRoutes>
        ),
        children: [
          {
            index: true,
            element: <MyAccount />,
          },
          {
            path: "add-profile",
            element: <AddProfile />,
          },
          {
            path: "upload-profile-photo",
            element: <UploadProfilePhoto />,
          },
          {
            path: "change-password",
            element: <ChangePassword />,
          },
          {
            path: "delete-account",
            element: <DeleteAccount />,
          },
        ],
      },
      {
        path: "*",
        element: <h1>404! Page not found</h1>,
      },
    ],
  },
]);

export default myRoutes;
