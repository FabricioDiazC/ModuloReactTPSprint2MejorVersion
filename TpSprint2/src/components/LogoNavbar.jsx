//Revisar en review porque no lo encuentra
//Ya anda
import React from 'react'
import caraDeCalabaza from '/cara-de-calabaza.png'

const LogoNavbar = () => {
  return (
    <div className='flex items-center gap-2 p-2 cursor-pointer'>
                <img
                    src={caraDeCalabaza}
                    alt='logo calabaza navbar'
                    className='w-12 h-12 invert'
                />
                <p className='text-white font-bold text-lg'>SpookyWatchlist</p>
            </div>
  )
}

export default LogoNavbar