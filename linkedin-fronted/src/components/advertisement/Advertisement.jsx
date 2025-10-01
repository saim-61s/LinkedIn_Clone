import React,{useState, useEffect} from 'react'
import Card from '../card/Card'

const Advertisement = () => {

  const [userData, setUserData] = useState(null);

  useEffect(() => {
    let userData = localStorage.getItem('userInfo');
    setUserData(userData? JSON.parse(userData): null);
  }, [])

  return (
    <div className='sticky top-18'>
      <Card padding={0}>
        <div className="relative">
        <div className="relative w-full h-24 rounded-md">
          <img src="https://images.pexels.com/photos/573130/pexels-photo-573130.jpeg?_gl=1*zj8pg8*_ga*ODQ3NDI2ODcxLjE3NTE0NTg4MjA.*_ga_8JE65Q40S6*czE3NTE0NTg4MTkkbzEkZzEkdDE3NTE0NTg4MjMkajU2JGwwJGgw" alt="" className="rounded-t-md h-full w-full" />
        </div>
        <div className="absolute top-14 left-[38%] z-10">
          <img className='rounded-full border-2 w-14 border-white cursor-pointer' src={userData?.profilePic} />
        </div>
      </div>

      <div className="px-5 my-5 mx-auto">
        <div className="text-sm font-semibold text-center">{userData?.f_name}</div>
        <div className="text-sm my-3 text-center">Get the latest jobs and industry news</div>
        <div className="text-sm my-1 border-1 p-2 rounded-2xl font-bold border-blue-950 text-white bg-blue-800 cursor-pointer text-center">Explore</div>
      </div>
      </Card>
    </div>
  )
}

export default Advertisement
