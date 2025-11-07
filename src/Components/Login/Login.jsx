import React, { use, useState } from "react";
import { AuthContext } from "../../Context/AuthContext";
import { Link } from "react-router";
import { FcGoogle } from "react-icons/fc";
import { IoEye, IoEyeOff } from "react-icons/io5";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { signInWithGoogle } = use(AuthContext);

  const handleGoogleLogIn = () => {
    signInWithGoogle()
      .then((result) => {
        console.log(result.user);
      })
      .catch((error) => {
        console.log(error.message);
      });
  };

  return (
    <div className="card bg-base-100 mx-auto mt-20 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        {/* info */}
        <div className="text-center mb-2">
          <h1 className="text-2xl font-bold mb-1">Login</h1>
          <p className="font-medium">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent font-semibold hover:text-pink-600 hover:underline"
            >
              Register Now
            </Link>
          </p>
        </div>

        <form>
          <fieldset className="fieldset">
            {/* email field */}
            <label className="label">Email</label>
            <input type="email" className="input" placeholder="Email" />

            {/* password field */}
            <label className="label">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                className="input"
                placeholder="Password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="cursor-pointer absolute top-[50%] -translate-y-[50%] right-8 z-50"
              >
                {showPassword ? <IoEye size={20} /> : <IoEyeOff size={20} />}
              </button>
            </div>

            <div>
              <a className="link link-hover">Forgot password?</a>
            </div>
            <button className="btn btn-primary mt-4">Login</button>
          </fieldset>
        </form>

        {/* divider */}
        <div className="flex justify-center items-center gap-1.5">
          <div className="border border-gray-300 w-full mr-0 inline"></div>
          <span className="text-center font-semibold text-gray-600">Or</span>
          <div className="border border-gray-300 w-full"></div>
        </div>

        {/* Google */}
        <button
          onClick={handleGoogleLogIn}
          className="btn bg-base-100 text-black font-semibold border border-gray-200 hover:bg-pink-600 hover:text-white"
        >
          <FcGoogle />
          <span className="mb-0.5">Login with Google</span>
        </button>
      </div>
    </div>
  );
};

export default Login;
