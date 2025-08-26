import React, { createContext, useContext, useEffect, useState } from 'react'
import { AuthUserContext } from './AuthContextApi';
import { doc, onSnapshot } from 'firebase/firestore';
import { __DB } from '../backend/firebaseconfig';

 export let BackendUserContext = createContext(null); 

const FetchUserContext = ({children}) => {
    let {authUser} =useContext(AuthUserContext);
    let uid=authUser?.uid;

    let[userData,setUserData]=useState(null || {});

useEffect(()=>{

   
    if(!uid){
        return;
    }
       //! onSnapShot() ->event listener
       let user_data_reference = doc(__DB,"user_details",uid);
       onSnapshot(user_data_reference,(userInfo)=>{
        console.log(userInfo);
        setUserData(userInfo?.data())
       });
       
},[uid])

//uid->dependency array-whenever uid is there it will fetch the data 

  return (
    <BackendUserContext.Provider value={{userData}}>
        {children}
    </BackendUserContext.Provider>
  )
}

export default FetchUserContext