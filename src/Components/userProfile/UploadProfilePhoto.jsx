import { updateProfile } from 'firebase/auth';
import React, { useContext, useState } from 'react'
import toast from 'react-hot-toast';
import { AuthUserContext } from '../../Context/AuthContextApi';
import { useNavigate } from 'react-router-dom';
import Spinner from '../../Helper/Spinner';

const UploadProfilePhoto = () => {
    let {authUser} = useContext(AuthUserContext);
    let navigate = useNavigate();

    let[photoFile,setPhotoFile]=useState("");
    let[photoPreview,setPhotoPreview]=useState(null)
    let [isLoading,setisLoading]=useState(false);

    let handleFileInputChange=(e)=>{
        let file=e.target.files[0];
        setPhotoFile(file);
       // console.log(file);
       //URL.createobjectURL(file)
       setPhotoPreview(URL.createObjectURL(file));
    };
    let handleSubmit= async (e) =>{
        e.preventDefault();
        setisLoading(true);
        try{
            
            if(!photoFile){
                toast.error("please select a file before uploading");
                return;
            }

            //converting image into binary data
            //form data()->api
            let fileData = new FormData();
            fileData.append("file",(photoFile));
            fileData.append("upload_preset","music-application");
            fileData.append("cloud_name","dtzemiold")

            //upload your binary data to the cloudinary
            let response= await fetch("https://api.cloudinary.com/v1_1/dtzemiold/image/upload",
                {
                method:"POST",
                body:fileData,
            }
        );

         let result=await response.json();
         let imageURL=result.url;

         await updateProfile(authUser,{
            photoURL:imageURL,
         });

         toast.success("profile photo updated successfully");
         navigate("/user/profile/my-account");
        }catch(error){
            toast.error(error.code.slice(5));
            console.log("error while uploading",error)
            setisLoading(false);
        }
    };
        
        return (
    <section  className='w-[100%] h-[calc(100vh-70px)] flex flex-col justify-center items-center'>
        <article className='w-[35%] bg-pink-300 flex flex-col justify-center items-center rounded-md'>
            <header className='w-full'>
            <h1 className='text-3xl uppercase text-center font-bold'>Upload profile photo</h1>
            </header>
           {photoPreview===null?(
            <> 
           <div className='w-[150px] h-[150px] border rounded-full flex justify-center items-center '>
            No file selected
            </div>
            </>
            ):(
                <>
                <img src={photoPreview} className='w-[150px] h-[150px] border rounded-full flex justify-center items-center '/>
                </>
            )}
        </article>
        <main className='w-[35%] bg-gray-700'>
            <form onSubmit={handleSubmit}>
                <div className='flex flex-col justify-center my-3 px-6'>
                    <label htmlFor='profile' className='font-semibold text-lg py-2'>Upload Profile Photo here</label>
                    <input type='file' id='profile' name='photofile' 
                    className='border py-2 px-4 border-gray-600 border-dotted file:bg-white file:text-black file:p-1 file:rounded cursor-pointer' 
                    onChange={handleFileInputChange}/>
                </div>
                <div className='flex justify-center items-center mt-3 mb-5 '>
                    <button className='py-2 px-6 bg-pink-300 hover:bg-pink-400 cursor-pointer text-lg font-semibold '>
                        upload profile 
                    </button>
                </div>
            </form>
        </main>
         { isLoading && (<section className='w-[150%] h-[100vh] bg-black/50 fixed top-0'>
              <Spinner/>
             </section>)}
    </section>
  )
}

export default UploadProfilePhoto;