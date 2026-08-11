import React from 'react'
import Nodataimage from '../assets/NodataImage.webp'
const Nodata = () => {
  return (
    <div className='flex flex-col items-center justify-center p-4'>
        <img src={Nodataimage} alt='No-data'  className='w-36'/>
        <p className='text-neutral-700'></p>
    </div>
  )
}

export default Nodata