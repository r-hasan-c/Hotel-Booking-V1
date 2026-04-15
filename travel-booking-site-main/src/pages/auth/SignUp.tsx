import { useState } from "react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox"; // Placeholder for a checkbox component
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { EyeClosed, EyeIcon } from "lucide-react"; // Or similar icons

const SignUp = () => {
  const [passwordShown, setPasswordShown] = useState(false);
  const [confirmPasswordShown, setConfirmPasswordShown] = useState(false);

  const togglePasswordVisiblity = () => {
    setPasswordShown(!passwordShown);
  };

  const toggleConfirmPasswordVisiblity = () => {
    setConfirmPasswordShown(!confirmPasswordShown);
  };

  return (
    <section className="grid text-center h-screen items-center">
      <div className="bg-white rounded-md border-t-4 border-t-indigo-500 max-w-3xl mx-auto p-8 w-full md:max-w-md lg:max-w-lg">
        <h3 className="mb-2 text-3xl font-bold text-blue-gray-800">
          Create Account
        </h3>
        <p className="mb-8 text-gray-600 font-normal text-[18px]">
          Fill in your details to create a new account
        </p>

        <form action="#" className="mx-auto text-left">
          <div className="mb-6">
            <Label htmlFor="name">
              <p className="mb-2 block font-medium text-sm text-gray-900">
                Your Name
              </p>
            </Label>
            <Input
              id="name"
              type="text"
              name="name"
              placeholder="John Doe"
              className="w-full h-12 px-4 border text-lg rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:opacity-100 border-blue-gray-200 focus:border-t-primary"
            />
          </div>

          {/* Email Field */}
          <div className="mb-6">
            <Label htmlFor="email">
              <p className="mb-2 block font-medium text-sm text-gray-900">
                Your Email
              </p>
            </Label>
            <Input
              id="email"
              type="email"
              name="email"
              placeholder="name@mail.com"
              className="w-full h-12 px-4 border text-lg rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:opacity-100 border-blue-gray-200 focus:border-t-primary"
            />
          </div>

          {/* Password Field */}
          <div className="mb-6">
            <Label htmlFor="password">
              <p className="mb-2 block font-medium text-sm text-gray-900">
                Password
              </p>
            </Label>
            <div className="relative">
              <Input
                id="password"
                type={passwordShown ? "text" : "password"}
                placeholder="********"
                className="w-full h-12 px-4 border text-lg rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:opacity-100 border-blue-gray-200 focus:border-t-primary"
              />
              <i
                onClick={togglePasswordVisiblity}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500 hover:text-gray-900"
              >
                {passwordShown ? (
                  <EyeIcon className="h-5 w-5" />
                ) : (
                  <EyeClosed className="h-5 w-5" />
                )}
              </i>
            </div>
          </div>

          {/* Confirm Password Field */}
          <div className="mb-6">
            <Label htmlFor="confirm-password">
              <p className="mb-2 block font-medium text-sm text-gray-900">
                Confirm Password
              </p>
            </Label>
            <div className="relative">
              <Input
                id="confirm-password"
                type={confirmPasswordShown ? "text" : "password"}
                placeholder="********"
                className="w-full h-12 px-4 border text-lg rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:opacity-100 border-blue-gray-200 focus:border-t-primary"
              />
              <i
                onClick={toggleConfirmPasswordVisiblity}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500 hover:text-gray-900"
              >
                {confirmPasswordShown ? (
                  <EyeIcon className="h-5 w-5" />
                ) : (
                  <EyeClosed className="h-5 w-5" />
                )}
              </i>
            </div>
          </div>

          {/* Terms and Conditions Checkbox */}
          <div className="flex items-center mb-6">
            <Checkbox id="terms" />
            <Label htmlFor="terms" className="ml-2 text-sm text-gray-600">
              I agree to the
              <a
                href="#"
                className="font-medium text-gray-900 hover:underline ml-1"
              >
                Terms and Conditions
              </a>
            </Label>
          </div>

          {/* Sign Up Button */}
          <Button className="mt-6 w-full h-12 text-lg duration rounded-lg bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-all shadow-lg hover:shadow-xl">
            Sign Up
          </Button>

          {/* Sign Up with Google Button */}
          <button
            type="button"
            className="mt-4 flex h-12 items-center justify-center gap-2 w-full text-gray-900 border border-gray-400 rounded-lg hover:bg-gray-100 transition duration-300"
          >
            <img
              src={`https://www.material-tailwind.com/logos/logo-google.png`}
              alt="google"
              className="h-6 w-6"
            />{" "}
            Sign up with Google
          </button>

          {/* Already registered link */}
          <p className="!mt-4 text-center text-sm font-normal text-gray-600">
            Already registered?{" "}
            <Link
              to="/signin"
              className="font-medium text-gray-900 hover:underline"
            >
              Sign In
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
};

export default SignUp;
