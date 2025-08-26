import React, { useContext } from 'react'
import { useLocation } from 'react-router-dom'
import { GlobalAudioPlayer } from '../Context/AudioPlayerContext';

const AlbumDetails = () => {
   let location= useLocation();
    let {
        songs,
        setSongs,
        isPlaying,
        setIsPlaying,
        currentSongIndex,
        setCurrentSongIndex,
        }= useContext(GlobalAudioPlayer)
    //console.log(location);

    //extract the album details only from the state

    let albumData=location?.state;
    console.log("album Data:",albumData);

    //extract the song lost from ablum data
let songList=albumData?.songs;
console.log("Song list:",songList);

//create one func which will handle the songs

let handleSongChange=(index)=>{
    setSongs(songList);
    setCurrentSongIndex(index);
    if (currentSongIndex===index){
        setIsPlaying(!isPlaying)
    }else{
        setIsPlaying(true);
    }
}

  return (
    <section className='w-full min-h-calc(100vh-70px)] flex flex-col items-center text-white pt-10' >
        <article className='w-[95%] flex gap-2 h-[400px] bg-gray-600 px-8 py-5 rounded-md hover:bg-gray-800 transition-all duration-500 ease-linear'>
            {/*left aside section*/}
            <aside className='basis-[30%] h-[350px] p-1'>
              <img src= {albumData?.albumThumbnail} alt={albumData?.albumTitle}
              className='w-full h-full rounded-md'
              />
            <span className='py-1 px-3 bg-pink-200  rounded absolute top-[134px] right-[780px]'>{albumData?.albumType}</span>

            </aside>
            {/* right aside section */}
            <aside className='basis-[70%] h-[350px] p-1 relative '>
             <h1 className='text-5xl font-bold tracking-wider px-2 py-3' >{albumData?.albumTitle}</h1>
             <p className='px-2 py-1'>
             <span className='text-lg font-semibold mr-1  text-justify'>Description:</span>
             <span className='text-gray-200 italic'>{albumData?.albumDesc}</span>
             </p>
             <p className='px-2 py-1'>
             <span className='text-lg font-semibold mr-1  text-justify'>Release Date:</span>
             <span className='text-gray-200 italic'>{albumData?.albumReleaseDate}</span>
             </p>
             <p className='px-2 py-1'>
             <span className='text-lg font-semibold mr-1  text-justify'>Language:</span>
             <span className='text-gray-200 italic'>{albumData?.albumLang}</span>
             </p>
             <p className='px-2 py-1'>
             <span className='text-lg font-semibold mr-1  text-justify'>Star Cast:</span>
             <span className='text-gray-200 italic'>{albumData?.albumStarcast}</span>
             </p>
             <p className='px-2 py-1'>
             <span className='text-lg font-semibold mr-1  text-justify'>Director:</span>
             <span className='text-gray-200 italic'>{albumData?.albumDirector}</span>
             </p>
             <p className='px-2 py-1'>
             <span className='text-lg font-semibold mr-1  text-justify'>Number of songs:</span>
             <span className='text-gray-200 italic'>{albumData?.albumSongsCount}</span>
             </p>
            </aside>
        </article>
        <main className='mt-5 w-full rounded-b-md'>
            <header className='w-full'>
                <h1 className='text-2xl font-semibold py-2 px-8'>Song Collection</h1>
            </header>
            <table className='ml-8 w-[95%] mb-30'>
                <thead>
               <tr className='bg-gray-700 rounded-t-md'>
                <td className=' py-2 px-3 text-lg font-semibold'>Track No</td>
                <td className=' py-2 px-3 text-lg font-semibold'>Poster</td>
                <td className=' py-2 px-3 text-lg font-semibold'>Song Name</td>
                <td className=' py-2 px-3 text-lg font-semibold'>Song Singers</td>
                <td className=' py-2 px-3 text-lg font-semibold'>Song music Director</td>
                <td className=' py-2 px-3 text-lg font-semibold'>Duration</td>
                <td className=' py-2 px-3 text-lg font-semibold'>Size</td>
               </tr>
               </thead>
               <tbody>
                {
                  songList.length>0? ( songList.map((song,index)=>{
                  return(
                    <tr key={index} onClick={()=>handleSongChange(index)} className='bg-gray-700 rounded-t-md hover:bg-gray-800 cursor-pointer transition-all duration-75 ease-in-out hover:border-t-[1px] hover:border-b-[1px] hover: hover:border-[wheat]'>
                        <td>{index+1}</td>
                        <td className='flex justify-center items-center py-2'><img src={song?.songThumbnail}
                        className='w-[120px] h-[90px] rounded-md'
                         alt={song?.songtitle}/></td>
                        <td className='px-6'>{song?.songTitle}</td>
                        <td className='px-3'>{song?.songSingers}</td>
                        <td className='px-4'>{song?.songMusicDirector}</td>
                        <td>{song?.duration}</td>
                        <td className='text-center'>{song?.size}</td>
                        <td></td>
                    </tr>
                  )      
                  })
               ):(<p className='text-center'>Songs collection not found in this collection</p>) }
               </tbody>
            </table>
        </main>
    </section>
  )
}

export default AlbumDetails