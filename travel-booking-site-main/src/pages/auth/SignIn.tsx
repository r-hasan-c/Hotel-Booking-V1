import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@radix-ui/react-label";
import { EyeClosed, EyeIcon } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function SignIn() {
  const [passwordShown, setPasswordShown] = useState(false);
  const togglePasswordVisiblity = () => setPasswordShown((cur) => !cur);

  return (
    <section className="grid text-center h-screen items-center">
      <div className="bg-white rounded-md border-t-4 border-t-indigo-500  mx-auto p-8">
        <h3 className="mb-2 text-3xl font-bold text-blue-gray-800">Sign In</h3>
        <p className="mb-16 text-gray-600 font-normal text-[18px]">
          Enter your email and password to sign in
        </p>
        <form action="#" className="mx-auto text-left">
          <div className="mb-6 ">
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

          <Button className="hidden sm:inline-flex mt-6 w-full h-12 text-lg duration rounded-lg bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-all shadow-lg hover:shadow-xl">
            Join Now
          </Button>
          <div className="!mt-4 flex justify-end">
            <a
              href="#"
              className="font-medium text-sm text-blue-gray-900 hover:underline"
            >
              Forgot password
            </a>
          </div>
          <button
            type="button"
            className="mt-6 flex h-12 items-center justify-center gap-2 w-full text-gray-900 border border-gray-400 rounded-lg hover:bg-gray-100 transition duration-300"
          >
            <img
              src={`https://www.material-tailwind.com/logos/logo-google.png`}
              alt="google"
              className="h-6 w-6"
            />{" "}
            sign in with google
          </button>

          <p className="!mt-4 text-center text-sm font-normal text-gray-600">
            Not registered?{" "}
            <Link
              to="/signup"
              className="font-medium text-gray-900 hover:underline"
            >
              Create account
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
}
