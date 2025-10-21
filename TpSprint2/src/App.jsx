import React, { useState, useEffect } from 'react'
import WatchlistModal from './components/WatchlistModal'
import Header from './components/Layout/Header'
import MovieList from './components/MovieList'
import Footer from './components/Layout/Footer'


const App = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [watchlist, setWatchlist] = useState([])

     useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("watchlist")) || [];
    setWatchlist(saved);
  }, []);

  return (
    <>
      <Header setIsModalOpen = {setIsModalOpen} />
      

      <MovieList
        watchlist={watchlist}
        setWatchlist={setWatchlist}  
      />

      <WatchlistModal 
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        watchlist={watchlist}
        setWatchlist={setWatchlist}
      />

      <Footer />
    </>
  )
}

export default App