import React, { use, useState } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../../Provider/AuthProvider";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import Swal from "sweetalert2";

export default function SignIn() {
  const { createUser, setUser, updateUser } = use(AuthContext);
  const navigate = useNavigate();
  const [passwordError, setPasswordError] = useState("");
  const [showPassword, setshowPassword] = useState(false);

  const validatePassword = (pass) => {
    const hasUpperCase = /[A-Z]/.test(pass);
    const hasLowerCase = /[a-z]/.test(pass);
    const isLengthValid = pass.length >= 6;

    if (!hasUpperCase) {
      return "Password must include at least one uppercase letter.";
    }
    if (!hasLowerCase) {
      return "Password must include at least one lowercase letter.";
    }
    if (!isLengthValid) {
      return "Password must be at least 6 characters long.";
    }

    return "";
  };

  const handleRegister = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const photo = form.photo.value;
    const email = form.email.value;
    const password = form.password.value;

    const validationError = validatePassword(password);
    if (validationError) {
      setPasswordError(validationError);
      return;
    }

    setPasswordError("");

    createUser(email, password)
      .then((result) => {
        const user = result.user;
        updateUser({ displayName: name, photoURL: photo })
          .then(() => {
            setUser({ ...user, displayName: name, photoURL: photo });
            Swal.fire({
              position: "top-end",
              icon: "success",
              title: "Registered Successfully",
              showConfirmButton: false,
              timer: 1500,
            });
            navigate("/");
          })
          .catch((error) => {
            Swal.fire({
              position: "top-end",
              icon: "error",
              title: "Something went wrong!",
              showConfirmButton: false,
              timer: 1500,
            });
            setUser(user);
          });

        navigate(location.state ? location.state : "/");
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
      });
  };

  return (
    <div className="flex justify-center min-h-screen items-center">
      <div className="card bg-base-100 w-full max-w-xl shrink-0 shadow-2xl py-5 min-h-[500px]">
        <h2 className="font-semibold text-2xl text-center">
          Register your account
        </h2>
        <form onSubmit={handleRegister} className="card-body">
          <fieldset className="fieldset space-y-4">
            {/* Name  */}
            <label className="label text-xl">Name</label>
            <input
              name="name"
              type="text"
              className="input w-full h-12"
              placeholder="Name"
              required
            />

            {/* Photo URl  */}
            <label className="label text-xl">Photo URL</label>
            <input
              name="photo"
              type="text"
              className="input w-full h-12"
              placeholder="Photo URL"
              required
            />

            {/* Email  */}
            <label className="label text-xl">Email</label>
            <input
              name="email"
              type="email"
              className="input w-full h-12"
              placeholder="Email"
              required
            />

            {/* Password  */}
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
            {passwordError && (
              <p className="text-red-500 text-sm">{passwordError}</p>
            )}

            <button type="submit" className="btn btn-neutral mt-4 text-xl">
              Register
            </button>
            <p className="font-semibold text-center pt-5 text-xl">
              Already Have An Account?{" "}
              <Link className="text-secondary text-xl" to="/auth/log-in">
                Login
              </Link>
            </p>
          </fieldset>
        </form>
      </div>
    </div>
  );
}
