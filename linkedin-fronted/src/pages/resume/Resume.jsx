import React from 'react'
import Advertisement from '../../components/advertisement/Advertisement'

const Resume = () => {
  return (
    <div className='px-5 xl:px-50 py-9 flex gap-5 w-full mt-5 bg-gray-100'>
      <div className="w-[100%] py-5 sm:w-[74%]">
        <img className='w-full h-full rounded-lg' src={"https://i.pinimg.com/474x/00/37/71/0037711dd91f0d1a31241d1a9ae8d34d.jpg"} />
      </div>
      <div className="w-[26%] py-5 hidden md:block">
        <div className='sticky top-19'>
          <Advertisement />
        </div>
      </div>
    </div>
  )
}

export default Resume
