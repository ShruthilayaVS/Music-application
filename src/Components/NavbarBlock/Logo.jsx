import React from 'react';
import Battle from "../../Assets/Battlefield.png"

const Logo = () => {
  return (
    <aside className="basis-[15%]">
        <figure className='w-full h-full justify-center items-center flex'>
            <img src={Battle} alt='' className='w-[110px] h-[65px]'/>
        </figure>
    </aside>
  )
}

export default Logo