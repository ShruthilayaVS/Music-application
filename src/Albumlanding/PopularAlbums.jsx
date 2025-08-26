import React, { useEffect, useState } from "react";
import { FaMusic } from "react-icons/fa6";
import { NavLink } from "react-router-dom";
import Spinner from "../Helper/Spinner";
import { __DB } from "../backend/firebaseconfig";
import { collection, getDocs } from "firebase/firestore";

const PopularAlbums = () => {
  const [albums, setAlbums] = useState(null);

  useEffect(() => {
    const fetchAlbums = async () => {
      try {
        // Fetch albums from Firebase Firestore
        const albumCollectionRef = collection(__DB, "music_albums");
        const getAlbums = await getDocs(albumCollectionRef);

        // Extract and structure album data
        const albumData = getAlbums.docs.map((album) => ({
          ...album.data(),
          songs: album.data().songs || [],
        }));

        setAlbums(albumData);
      } catch (error) {
        console.error("Error while fetching albums:", error);
      }
    };

    fetchAlbums();
  }, []);

  return (
    <section className="w-[90vw] text-white">
      {albums ? (
        <article className="w-full">
          {/* Header Section */}
          <header className="w-full p-5 flex items-center gap-3">
            <span className="text-3xl">
              <FaMusic />
            </span>
            <h1 className="text-3xl font-bold">Popular Albums</h1>
          </header>

          {/* Albums List */}
          <main className="w-full">
            <div className="px-6 flex flex-wrap gap-5">
              {albums.map((album, index) => (
                <NavLink
                  to={`/album-details/${album?.albumTitle}`}
                  key={index}
                  state={album}
                  className="hover:no-underline"
                >
                  <div className="w-[260px] h-[320px] bg-black/50 p-4 rounded-lg hover:bg-black hover:ring-1 hover:ring-[wheat] transition-all">
                    <img
                      src={album?.albumThumbnail}
                      alt={album?.albumTitle}
                      className="w-full h-[250px] object-cover rounded-lg hover:scale-105 transition-all duration-200"
                    />
                    <h1 className="py-2 text-center bg-black mt-2 rounded text-xl">
                      {album?.albumTitle}
                    </h1>
                  </div>
                </NavLink>
              ))}
            </div>
          </main>
        </article>
      ) : (
        // Loader Section
        <section className="w-full h-screen flex justify-center items-center">
          <Spinner />
        </section>
      )}
    </section>
  );
};

export default PopularAlbums;
