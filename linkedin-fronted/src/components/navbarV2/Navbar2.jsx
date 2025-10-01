import React from "react";
import "./navbar2.css";
import {useState, useEffect} from 'react'
import HomeIcon from '@mui/icons-material/Home';
import GroupIcon from '@mui/icons-material/Group';
import WorkIcon from '@mui/icons-material/Work';
import MessageIcon from '@mui/icons-material/Message';
import NotificationsIcon from '@mui/icons-material/Notifications';
import {useLocation, Link} from 'react-router-dom';


const Navbar2 = () => {
  const [dropdown, setDropdown] = useState(false);
  const location = useLocation();

  const [userData, setUserData] = useState(null);
  
    useEffect(() => {
      let userData = localStorage.getItem('userInfo');
      setUserData(userData? JSON.parse(userData): null);
    }, [])

  return (
    <div className="bg-white h-13 flex justify-between py-1 px-5 xl:px-50 fixed top-0 w-[100%] z-1000">
      <div className="flex gap-2 items-center">
        <Link to={'/feeds'} >
          <img
            className="w-8 h-8"
            src={
              "https://freelogopng.com/images/all_img/1656994981linkedin-icon-png.png"
            }
            alt="LinkedInLogo"
          />
        </Link>
        <div className="relative ">
          <input
            type="text"
            className="searchInput w-70 bg-gray-100 rounded-sm h-10 px-4"
            placeholder="search"
          />

          {dropdown && (
            <div className="absolute w-88 left-0 bg-gray-200">
              <div className="flex  gap-2 mb-1 items-center cursor-pointer">
                <div>
                  <img
                    className="w-10 h-10  rounded-full"
                    src={
                      "https://media.licdn.com/dms/image/v2/D5603AQFfzrqFB9-ENw/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1732634636407?e=1756944000&v=beta&t=vaA-iAuK_bXEc81apVcAa60ESj0FdJH1D_IxwMkXy9k"
                    }
                  />
                </div>
                <div>Samail</div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="hidden gap-10 md:flex">
        <Link to={'/feeds'} className="flex flex-col items-center cursor-pointer">
          <HomeIcon sx={{color:location.pathname==='/feeds'?"black":"gray"}} />
          <div className={`text-sm text-gray-500 ${location.pathname==='/feeds'?"border-b-3":""}`}>Home</div>
        </Link>

        <Link to={'/mynetwork'} className="flex flex-col items-center cursor-pointer">
          <GroupIcon sx={{color:location.pathname==='/mynetwork'?"black":"gray"}}/>
          <div className={`text-sm text-gray-500 ${location.pathname==='/mynetwork'?"border-b-3":"gray"}`}>My network</div>
        </Link>

        <Link to={'/resume'} className="flex flex-col items-center cursor-pointer">
          <WorkIcon sx={{color:location.pathname==='/resume'?"black":"gray"}}/>
          <div className={`text-sm text-gray-500 ${location.pathname==='/resume'?"border-b-3":"gray"}`}>Resume</div>
        </Link>

        <Link to={'/messages'} className="flex flex-col items-center cursor-pointer">
          <MessageIcon sx={{color:location.pathname==='/messages'?"black":"gray"}}/>
          <div className={`text-sm text-gray-500 ${location.pathname==='/messages'?"border-b-3":"gray"}`}>Message</div>
        </Link>

        <Link to={'/notification'} className="flex flex-col items-center cursor-pointer">
          <div><NotificationsIcon sx={{color:location.pathname==='/notification'?"black":"gray"}}/><span className="p-1 rounded-full text-sm bg-red-700 text-white">1</span></div>
          <div className={`text-sm text-gray-500 ${location.pathname==='/notification'?"border-b-3":"gray"}`}>Notification</div>
        </Link>

        <Link to={`/profile/${userData?._id}`} className="flex flex-col items-center cursor-pointer">
          <img className="w-6 h-6 rounded-full" src={ userData?.profilePic } />
          <div className="text-sm text-gray-500">Me</div>
        </Link>
        
      </div>
    </div>
  );
};

export default Navbar2;
