import React, { useContext } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { IoIosLogOut } from "react-icons/io";
import { AuthUserContext } from "../../Context/AuthContextApi";
import { BackendUserContext } from "../../Context/FetchUserContext";

const Menu = () => {
  const { authUser, logout } = useContext(AuthUserContext);
  const { userData } = useContext(BackendUserContext);
  const location = useLocation(); // Helps track active routes manually if needed
  const role = userData?.role;

  console.log(authUser, role);

  //  Anonymous User (Not Logged In)
  const AnonymousUser = () => (
    <>
      <li>
        <NavLink
          to="/auth/login"
          className={({ isActive }) =>
            `px-4 py-2 font-semibold rounded-lg cursor-pointer ${
              isActive ? "bg-pink-300" : "hover:bg-pink-400"
            }`
          }
        >
          Login
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/auth/register"
          className={({ isActive }) =>
            `px-4 py-2 font-semibold rounded-lg cursor-pointer ${
              isActive ? "bg-pink-300" : "hover:bg-pink-400"
            }`
          }
        >
          Register
        </NavLink>
      </li>
    </>
  );

  // Authenticated User (Logged In)
  const AuthenticateUser = () => (
    <>
      {role === "admin" && (
        <li>
          <NavLink
            to="/admin"
            end
            className={({ isActive }) =>
              `px-4 py-2 font-semibold rounded-lg cursor-pointer flex gap-3 items-center ${
                isActive ? "bg-pink-300" : "hover:bg-pink-400"
              }`
            }
          >
            Admin
          </NavLink>
        </li>
      )}
      <li>
        <NavLink
          to="/user/profile"
          className={({ isActive }) =>
            `px-1 py-2 font-semibold rounded-lg cursor-pointer flex gap-1 items-center ${
              isActive ? "bg-pink-300" : "hover:bg-pink-400"
            }`
          }
        >
          <span>{authUser?.displayName}</span>
          <img
            src={authUser?.photoURL}
            alt="Profile"
            className="w-[25px] h-[25px] rounded-full"
          />
        </NavLink>
      </li>
      <li>
        <button
          onClick={() => logout()}
          className="px-4 py-2 font-semibold hover:bg-red-600 rounded-lg cursor-pointer flex gap-2 items-center"
        >
          <span>Logout</span>
          <span className="text-lg">
            <IoIosLogOut />
          </span>
        </button>
      </li>
    </>
  );

  return (
    <aside className="basis-[30%] h-[70px]">
      <ul className="w-full h-[70px] flex justify-evenly items-center">
        <li>
          <NavLink
            to="/"
            className={({ isActive }) =>
              `px-4 py-3 font-semibold rounded-lg cursor-pointer ${
                isActive ? "bg-pink-300" : "hover:bg-pink-400"
              }`
            }
          >
            Home
          </NavLink>
        </li>
        {authUser ? <AuthenticateUser /> : <AnonymousUser />}
      </ul>
    </aside>
  );
};

export default Menu;
