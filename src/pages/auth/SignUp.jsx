import React from "react";
import AuthLayout from "../../components/AuthLayout";
import { useNavigate } from "react-router-dom";
import EmailTextField from "../../components/EmailTextField";
import PasswordTextField from "../../components/PasswordTextField";
import heroImg from "../../assets/hero.png";

const SignUp = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col md:flex-row">
      <AuthLayout>
        <div className="lg:w-[70%] h-3/4 md:h-full flex flex-col justify-center">
          <h3 className="text-xl font-semibold text-black">
            Create an Account{" "}
          </h3>
          <p className="text-xs text-slate-700 mt-[5px] mb-6">
            Join us today by entering your details below.
          </p>

          {/* Form Fields (Email and Password) */}
          <div>
            <p className="text-md text-slate-700 mt-5 mb-2">Name</p>

            <div className="flex flex-row">
              <input
                className="w-[50%] p-3 bg-slate-100 rounded-md border border-slate-300 focus:outline-none mr-3"
                placeholder="First Name"
                type="text"
              />
              <input
                className="w-[50%] p-3 bg-slate-100 rounded-md border border-slate-300 focus:outline-none"
                placeholder="Last Name"
                type="text"
              />
            </div>

            <p className="text-md text-slate-700 mt-5 mb-2">Email Address</p>
            <EmailTextField />

            <p className="text-md text-slate-700 mt-5 mb-2">Password</p>
            <PasswordTextField />
          </div>

          {/* Button */}
          <button onClick={() => {navigate("/dashboard")}} className="bg-purple-500 hover:bg-purple-600 hover:cursor-pointer text-white rounded-md mt-6 p-2">
            Create an Account
          </button>

          <p className="text-sm text-slate-700 mt-4">
            Already have an account?{" "}
            <span
              className="text-purple-500 hover:text-purple-600 underline hover:cursor-pointer"
              onClick={() => {
                navigate("/login");
              }}
            >
              Sign In
            </span>{" "}
          </p>
        </div>
      </AuthLayout>
      <div className='flex w-screen h-screen md:w-[40vw] px-12 pt-8 pb-12 items-center'>
              <img src={heroImg}/>
      </div>
    </div>
  );
};

export default SignUp;
