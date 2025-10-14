import React from 'react'
import Button from './Button'

const WatchlistModal = ({isModalOpen, setIsModalOpen, watchlist, setWatchlist}) => {
    const onClose = () => setIsModalOpen(false)

    const removerFromWatchlist = (id) => {
        setWatchlist(watchlist.filter(movie => movie.id !== id))
    }

  return (
    <>
        {
            isModalOpen &&
            <div className='fixed top-0 left-0 w-full h-full bg-black/75 bg-opacity-50 flex justify-center items-center'>
                <div className='bg-white p-4 rounded-md'>
                    <h2 className='text-2xl mb-4'> Mi Watchlist</h2>
                    <div className='max-h-96 overflow-y-auto'>
                        {
                            watchlist.length === 0 ? ( 
                                <p>No hay peliculas en la watchlist</p>
                            ) : (
                                    watchlist.map(movie => (
                                    //Poner como componente
                                    <div key={movie.id} className='mb-4 border-b pb-2'>
                                        <img src={`/assets/imgMovies/${movie.img}.jpg`} alt={movie.name} className='w-32 mb-2'/>
                                        <h3 className='text-xl font-semibold'>{movie.name}</h3>
                                        <Button
                                            text="Borrar de Watchlist"
                                            onClick={() => removerFromWatchlist(movie.id)}
                                            color="red"
                                        />
                                    </div>
                                ))
                            )
                        }

                    </div>
                    <button onClick={onClose} className='bg-amber-500 p-2 rounded-xl mt-3'>Cerrar</button>
                </div>
            </div>
        }
    </>
  )
}

export default WatchlistModal