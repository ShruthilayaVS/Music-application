import React, { useContext, useState } from 'react';
import toast from 'react-hot-toast';
import Languages from "./JSON/language.json";
import Countries from "./JSON/country.json";
import States from "./JSON/state.json";
import Cities from "./JSON/cities.json";
import { AuthUserContext } from '../../Context/AuthContextApi';
import { useLocation, useNavigate } from 'react-router-dom';
import { doc, setDoc } from 'firebase/firestore';
import { __DB } from '../../backend/firebaseconfig';


const AddProfile = () => {
  let {authUser} = useContext(AuthUserContext);
  let navigate = useNavigate();
  let location = useLocation();


  let [userDetails, setUserDetails] = useState({
    username: location?.state?.username,
    contactNumber: location?.state?.contactNumber,
    gender: location?.state?.gender,
    dob: location?.state?.dob,
    age: location?.state?.age,
    lang: location?.state?.lang,
    country: location?.state?.country,
    state: location?.state?.state,
    city: location?.state?.city,
    address: location?.state?.address,
    role: "user",
  });

  //! destructuring the userDetails
  let { username, contactNumber, gender, dob, age, lang, country, state, city, address, role } = userDetails;

  let handleInputChange = (e) => {
    let name = e.target.name;
    let value = e.target.value;
    setUserDetails({ ...userDetails, [name]: value })
  }

  let handleSubmit = async (e) => {
    e.preventDefault();

    try {
      //! Extracting the properties from the authUser
      let { displayName, photoURL, email, uid } = authUser;

      //! Create an object to senf inside the address
      //! Payload object - payload is nothing but the actual object which is send to the db, in the programming language the actual object is called payload
      let payload = {
        ...userDetails,
        displayName,
        photoURL,
        email,
        uid
      }

      //! step-1: Create a document reference inside the database (Cloud Firestore)
      let user_profile_collection = doc(__DB, "user_details", uid);
      
      //! step-2: Set or store the data inside the database
      await setDoc(user_profile_collection, payload);
      navigate("/user/profile");
      toast.success("User details has been updated success")
    } catch (error) {
      toast.error(error.message);
    }  
  }

  return (
    <section className=' w-full h-[calc(100vh-70px)] flex items-center justify-center text-white p-8'>
      <article className='min-h-[500px] w-[80%] rounded-lg px-8 shadow-lg'>
        <header className='text-center py-3 text-3xl font-bold bg-pink-300 rounded-lg'>
          Add User Details
        </header>

        <main className='mt-6'>
          <form onSubmit={handleSubmit} className='flex flex-col gap-6'>
            <div className='w-full flex gap-5'>
              <aside className='flex flex-col gap-2 w-1/3'>
                <label htmlFor='name'>Username</label>
                <input type='text' name='username' id="username" onChange={handleInputChange} value={username}
                  className='outline-none border-white border py-2 px-3 rounded-lg bg-transparent text-white' />

              </aside>
              <aside className='flex flex-col gap-2 w-1/3'>
                <label htmlFor='contactNumber'>Contact Number</label>
                <input type='text' name='contactNumber' id="contactNumber" onChange={handleInputChange} value={contactNumber}
                  className='outline-none border-white border py-2 px-3 rounded-lg bg-transparent text-white' />

              </aside>
              <aside className='flex flex-col gap-2 w-1/3'>
                <label>Gender</label>
                <div className='border py-2 px-2 rounded-md'>
                  <input type='radio' name='gender' value='male' className='mr-1' onChange={handleInputChange} checked={gender==='male'}/>Male
                  <input type='radio' name='gender' value='female' className='ml-2 mr-1' onChange={handleInputChange} checked={gender==='female'} />Female
                  <input type='radio' name='gender' value='others' className='ml-2 mr-1' onChange={handleInputChange} checked={gender==='others'}/>Others
                </div>
              </aside>
            </div>
            <div className='w-full flex gap-6'>
              <aside className='flex flex-col gap-2 w-1/3'>
                <label htmlFor='dob'>DOB</label>
                <input type='date' name='dob' id="dob" onChange={handleInputChange} value={dob}
                  className='outline-none border-white border py-2 px-3 rounded-lg bg-transparent text-white' />
              </aside>
              <aside className='flex flex-col gap-2 w-1/3'>
                <label htmlFor='age'>Age</label>
                <input type='text' name='age' id="age" onChange={handleInputChange} value={age}
                  className='outline-none border-white border py-2 px-3 rounded-lg bg-transparent text-white' />
              </aside>
              <aside className='flex flex-col gap-2 w-1/3'>
                <label htmlFor='lang'>Language</label>
                <input name='lang' id="lang" onChange={handleInputChange} value={lang}
                  className='outline-none border-white border py-2 px-3 rounded-lg  text-white'
                  list="langList" />
                <datalist id="langList">
                  {
                    Languages.map((languages, index) => {
                      return <option key={index}>{languages}</option>
                    })
                  }
                </datalist>
              </aside>
            </div>

            <div className='w-full flex gap-4'>
              <aside className='flex flex-col gap-2 w-1/3'>
                <label htmlFor='country'>Country</label>
                <input name='country' id="country" onChange={handleInputChange} value={country}
                  className='outline-none border-white border py-2 px-3 rounded-lg text-white'
                  list="countryList" />
                <datalist id="countryList">
                  {
                    Countries.map((countries, index) => {
                      return <option key={index}>{countries}</option>
                    })
                  }
                </datalist>
              </aside>
              <aside className='flex flex-col gap-2 w-1/3'>
                <label htmlFor='state'>State</label>
                <input name='state' id="state" onChange={handleInputChange} value={state}
                  className='outline-none border-white border py-2 px-3 rounded-lg  text-white'
                  list="stateList" />
                <datalist id="stateList">
                  {
                    States.map((states, index) => {
                      return <option key={index}>{states}</option>
                    })
                  }
                </datalist>
              </aside>
              <aside className='flex flex-col gap-2 w-1/3'>
                <label htmlFor='city'>City</label>
                <input type='text' name='city' id="city" onChange={handleInputChange} value={city}
                  className='outline-none border-white border py-2 px-3 rounded-lg  text-white'
                  list="cityList" />
                <datalist id="cityList">
                  {
                    Cities.map((cities, index) => {
                      return <option key={index}>{cities}</option>
                    })
                  }
                </datalist>
              </aside>
            </div>
            <div className='flex flex-col gap-2'>
              <label htmlFor='address'>Address</label>
              <textarea name='address' id="address" onChange={handleInputChange} value={address}
                className='border-white border py-2 px-3 rounded-lg outline-none bg-transparent text-white'>
                </textarea>
            </div>
            <div>
              <button className='bg-pink-300 hover:bg-pink-400 w-full py-3 rounded-lg text-white font-bold transition duration-300 hover:cursor-pointer'>
                Add User
              </button>
            </div>
          </form>
        </main>
      </article>
    </section>

  );
};

export default AddProfile;