import { deleteUser } from "firebase/auth";
import React, { useContext, useState } from "react";
import { AuthUserContext } from "../../Context/AuthContextApi";
import { useNavigate } from "react-router-dom";

const DeleteAccount = () => {

 let [confirmText,setConfirmText]=useState("");
 let authUser =useContext(AuthUserContext);
 let navigate =useNavigate();

 let handleInputChange=(e)=>{
  let value =e.target.value;
  setConfirmText(value);
 }
 let handleSubmit= async(e)=>{
  e.preventDefault();
  try{
    //logic for delete the user
    if(confirmText !=="DELETE"){
      toast.error("please enter the delete text")
    } 
    //deleteUser(athUser)
    setTimeout(()=>{
      setTimeout("/auth/register");
    },1000)
    await deleteUser()
     toast.success("user has been deleted successfully")
  }catch(error){
    toast.error(error.code.slice(5));
  }
 }
  return (
    <section className="w-full h-[calc(100vh-80px)]  flex flex-col justify-center items-center">
      <article className="w-[60%] border rounded-t-md px-4 bg-gray-700">
        <header className="w-full">
          <h1 className="text-3xl font-bold uppercase py-8 px-4">
            Deleting Account
          </h1>
        </header>
        <div className="py-2 px-4 text-lg">
          <p>
            Deleting your account will remove all of your information from our
            database.
          </p>
          <p>This cannot be recover.</p>
        </div>
      </article>
      <main className="w-[60%] border px-4  bg-gray-700">
        <form onSubmit={handleSubmit}>
          <div className="py-2 px-4 text-lg">
            <label htmlFor="confirmText">
              To confirm this, type
              <code className="bg-gray-700 mx-2">"DELETE"</code>
            </label>
          </div>
          <div className="mb-6 px-4 py-2 text-lg flex justify-between items-center ">
            <input
              type="text"
              name="confirmText"
              id="confirmText"
              className="px-2 py-2 bg-white outline-none rounded-md font-semibold focus:ring-2 focus:ring-red-600 text-red-600"
              value={confirmText}
              onChange={handleInputChange}
              />
            <button
            className={`py-2 px-20 rounded-md ${confirmText==="DELETE"?"bg-pink-300 hover:bg-red-500 cursor-pointer":"bg-red-950 cursor-not-allowed"}`}
               disabled={confirmText !== "DELETE"}
            >
              Delete
            </button>
          </div>
        </form>
      </main>
    </section>
  );
};

export default DeleteAccount;