import React, { use, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../../Provider/AuthProvider";
import Swal from "sweetalert2";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function LogIn() {
  const { logIn } = use(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [showPassword, setshowPassword] = useState(false);

  const handleLogIn = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    logIn(email, password)
      .then((result) => {
        const user = result.user;
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Logged In Successfully",
          showConfirmButton: false,
          timer: 1500,
        });
        navigate(`${location.state ? location.state : "/"}`);
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
      });
  };

  return (
    <div>
      <div className="flex justify-center min-h-screen items-center">
        <div className="card bg-base-100 w-full max-w-xl shrink-0 shadow-2xl py-5 min-h-[500px]">
          <h2 className="font-semibold text-4xl text-center">
            Login your account
          </h2>
          <form onSubmit={handleLogIn} className="card-body mt-5">
            <fieldset className="fieldset space-y-6">
              {/* email  */}
              <div className="space-y-2">
                <label className="label text-xl">Email</label>
                <input
                  name="email"
                  type="email"
                  className="input w-full h-12"
                  placeholder="Email"
                  required
                />
              </div>

              {/* passowrd  */}
              <div className="space-y-2">
                <label className="label text-xl">Password</label>
                <div className="relative">
                  <input
                    name="password"
                    type={showPassword ? "text" : "password"}
                    className="input w-full h-12"
                    placeholder="Password"
                    required
                  />
                  <button
                    onClick={() => setshowPassword(!showPassword)}
                    className="btn btn-xs absolute top-3 right-3 text-2xl bg-white border-none"
                    type="button"
                  >
                    {showPassword ? <FaEye /> : <FaEyeSlash />}
                  </button>
                </div>
              </div>

              <div>
                <NavLink
                  to="/auth/reset-password"
                  className="link link-hover text-xl"
                >
                  Forgot password?
                </NavLink>
              </div>

              <button type="submit" className="btn btn-neutral mt-4 text-xl">
                Login
              </button>
              <p className="font-semibold text-center pt-5 text-xl">
                Dont’t Have An Account ?{" "}
                <Link className="text-secondary text-xl" to="/auth/sign-in">
                  Register
                </Link>
              </p>

              <p className="text-xl text-center font-semibold text-red-600">
                {error}
              </p>
            </fieldset>
          </form>
        </div>
      </div>
    </div>
  );
}
