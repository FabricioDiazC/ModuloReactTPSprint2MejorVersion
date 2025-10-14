import React from 'react'

const Header = ({setIsModalOpen}) => {
    const onOpenModal = () => setIsModalOpen(true)
  return (
    <div className='w-full h-16 bg-slate-800 flex justify-end items-center px-4'>
        <button
        className='bg-amber-500 p-2 rounded-md text-white' 
        onClick={onOpenModal}>
            Ver Watchlist

        </button>

    </div>
  )
}

export default Header