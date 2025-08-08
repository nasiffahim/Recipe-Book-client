import React, { use } from "react";
import NavLogo from "../../assets/navLogo.png";
import { Link, NavLink, useNavigate } from "react-router";
import { AuthContext } from "../../Provider/AuthProvider";
import Swal from "sweetalert2";

export default function Navbar() {
  const { user, logOut } = use(AuthContext);
  
  const navigate = useNavigate();

  const handleLogOut = () => {
    logOut()
      .then(() => {
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Logout Successfully",
          showConfirmButton: false,
          timer: 1500,
        });
        navigate("/");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const Links = (
    <>
      <NavLink to="/">
        <li className="text-xl mr-10 text-black">Home</li>
      </NavLink>
      <NavLink to="/all-recipe">
        <li className="text-xl mr-10 text-black">All Recipes</li>
      </NavLink>
      <NavLink to="/add-recipe">
        <li className="text-xl mr-10 text-black">Add Recipe</li>
      </NavLink>

      {user && user.email ? (
        <NavLink to="/my-recipes">
          <li className="text-xl mr-10 text-black">My Recipes</li>
        </NavLink>
      ) : (
        ""
      )}
    </>
  );

  return (
    <div className=" bg-gray-400/60 backdrop-blur-md sticky top-0 z-50">
      <div className="w-11/12 mx-auto">
        <div className="navbar py-4">
          <div className="navbar-start">
            <div className="dropdown">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost lg:hidden"
              >
                <svg
                  xmlns={"http://www.w3.org/2000/svg"}
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {" "}
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h8m-8 6h16"
                  />{" "}
                </svg>
              </div>
              <ul
                tabIndex={0}
                className=" menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
              >
                {Links}
              </ul>
            </div>
            <img src={NavLogo} alt="logo" className="w-40 h-10 invert" />
          </div>
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1">{Links}</ul>
          </div>
          <div className="navbar-end gap-4">
            {user ? (
              <div className="flex justify-center items-center gap-6">
                <div className="dropdown dropdown-hover">
                  <div
                    tabIndex={0}
                    role="button"
                    className="btn btn-ghost btn-circle avatar"
                  >
                    <div className="w-16 h-10 rounded-full overflow-hidden">
                      <img
                        alt=""
                        src={user ? user.photoURL : ""}
                        className="object-cover w-full h-full"
                      />
                    </div>
                  </div>

                  <ul
                    tabIndex={0}
                    className="menu menu-sm dropdown-content bg-base-100 rounded-box mt-3 p-2 shadow text-sm text-left left-1/2 transform -translate-x-1/2"
                  >
                    <li>
                      <span className="font-medium text-lg">
                        {user.displayName}
                      </span>
                    </li>
                    <li>
                      <span className="text-gray-500 text-base">
                        {user.email}
                      </span>
                    </li>
                  </ul>
                </div>

                <button
                  onClick={handleLogOut}
                  className="btn lg:w-32 lg:h-12 lg:text-xl lg:font-medium text-white bg-black"
                >
                  Log Out
                </button>
              </div>
            ) : (
              <div className="space-x-4">
                {" "}
                <Link to="/auth/sign-in" className="btn rounded">
                  Sign Up
                </Link>
                <Link
                  to="/auth/log-in"
                  className="btn bg-black border-3 border-white text-white rounded"
                >
                  Log In
                </Link>
              </div>
            )}
          </div>          
        </div>
      </div>
    </div>
  );
}
