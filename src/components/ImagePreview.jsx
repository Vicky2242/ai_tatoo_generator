import React from 'react'

const ImagePreview = ({error, image}) => {

  if(error){
    return <p className='text-rose-600'>{error}</p>
  }

  if(!image){
    return (
      <div className='h-64 bg-white text-gray-500 border rounded-2xl grid place-items-center mt-10'>
        waiting for your ideas...
      </div>
    )
  }

  return (
    <div className='bg-white border rounded-2xl p-4 shadow-sm mt-10'>
      <img src={image} alt="Generated Tattoo" 
      className='w-full rounded-xl object-cover'/>
      <div className='flex justify-end'>
        <a href={image}
        download='tattoo.png'
        className='text-white font-semibold px-3 py-2 rounded-lg border mt-10 bg-green-600 hover:bg-green-700'>
          Download PNG
        </a>
      </div>
    </div>
  )
}

export default ImagePreview
