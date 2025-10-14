import React, { useState, useEffect } from 'react'
import WatchlistModal from './components/WatchlistModal'
import Header from './components/Header'
import MovieList from './components/MovieList'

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
    </>
  )
}

export default App