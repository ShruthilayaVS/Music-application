import { signInWithEmailAndPassword } from 'firebase/auth';
import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { __AUTH } from '../backend/firebaseconfig';
import toast from 'react-hot-toast';
import { FaRegEye, FaRegEyeSlash } from 'react-icons/fa6';
import { CiUser } from 'react-icons/ci';
import Spinner from '../Helper/Spinner';

const Login = () => {
  let navigate = useNavigate();
  let [userData, setUserData] = useState({
    email: "",
    password: "",
  });
  let [showPassword, setShowPassword] = useState(false);
  let [isLoading, setIsLoading] = useState(false);

  let { email, password } = userData;

  let handleInputChange = (e) => {
    let name = e.target.name;
    let value = e.target.value;
    setUserData({ ...userData, [name]: value });
  };

  let togglePassword = () => {
    setShowPassword(!showPassword);
  };

  let handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      let loggedInUser = await signInWithEmailAndPassword(__AUTH, email, password);
      console.log(loggedInUser);
      
      if (!loggedInUser.user.emailVerified) {
        toast.error("Email is not verified. Please check your inbox.");
      } else {
        toast.success("User has been logged in");
        navigate("/");
      }
    } catch (error) {
      toast.error(error.code.slice(5));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="text-white w-[100vw] min-h-[90vh] flex justify-center items-center">
      <article className="w-[30%] bg-gray-700 p-5 rounded-xl">
        <header className="text-center text-3xl font-bold py-3">
          <h1>Login</h1>
        </header>
        <form onSubmit={handleSubmit}>
          <div className="flex flex-col mb-1 p-3 relative">
            <label htmlFor="email" className="font-semibold text-lg mb-1">
              Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              className="outline-none border border-gray-500 p-2 rounded-lg"
              name="email"
              value={email}
              onChange={handleInputChange}
            />
            <span className="absolute bottom-[25px] right-[20px] text-lg cursor-pointer">
              <CiUser />
            </span>
          </div>
          <div className="flex flex-col mb-1 p-3 relative">
            <label htmlFor="password" className="font-semibold text-lg mb-1">
              Password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              placeholder="Enter your password"
              className="outline-none border border-gray-500 p-2 rounded-lg"
              name="password"
              value={password}
              onChange={handleInputChange}
            />
            <span onClick={togglePassword} className="absolute bottom-[25px] right-[20px] cursor-pointer text-lg">
              {showPassword ? <FaRegEye /> : <FaRegEyeSlash />}
            </span>
          </div>
          <div className="flex flex-col mb-1 p-3">
            <button
              disabled={isLoading}
              className={`bg-pink-300 py-2 text-lg cursor-pointer font-semibold 
              ${isLoading ? "opacity-50 cursor-not-allowed" : "hover:bg-pink-400"} rounded-lg`}
            >Login
              </button>
          </div>
          <div className="flex justify-center items-center">
            <NavLink to={"/auth/register"} className="hover:bg-blue-600 hover:underline mb-2">
              Don't have an account?
            </NavLink>
          </div>
          <div className="flex justify-center items-center">
            <NavLink to={"/auth/reset-password"} className="hover:bg-blue-600 hover:underline">
              Forgot password?
            </NavLink>
          </div>
        </form>
      </article>
     { isLoading && (<section className='w-[100%] h-[100vh] bg-black/50 fixed top-0'>
      <Spinner/>
     </section>)}
    </section>
  );
};

export default Login;
