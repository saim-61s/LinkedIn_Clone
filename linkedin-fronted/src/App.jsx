import {useState, useEffect } from 'react'

import './App.css'
import Navbar1 from './components/navbarV1/Navbar1'
import Footer from './components/footer/Footer'
import LandingPage from './pages/landingPage/LandingPage'
import {Routes, Route, Navigate} from 'react-router-dom'
import SignUp from './pages/signUp/SignUp'
import LogIn from './pages/login/LogIn'
import Navbar2 from './components/navbarV2/Navbar2'
import Feeds from './pages/feeds/Feeds'
import MyNetwork from './pages/myNetwork/MyNetwork'
import Resume from './pages/resume/Resume'
import Messages from './pages/messages/Messages'
import Profile from './pages/profile/Profile'
import AllActivities from './pages/allactivities/AllActivities'
import SingleActivity from './pages/singleActivity/SingleActivity'
import Notification from './pages/notification/Notification'

import axios from 'axios';

function App() {

  
  const [isLogIn, setisLogin] = useState(localStorage.getItem('isLogin'));

  const changeLoginValue = (val) => {
    setisLogin(val);
  }


  

  // useEffect(() => {
  //   fetchData();
  // }, [])

  return (
    <div className="bg-gray-100 w-[100%] box-border">
      {isLogIn ? <Navbar2 /> : <Navbar1 />}
      <Routes>
        <Route path='/' element={isLogIn ? <Navigate to={'/feeds'} /> : <LandingPage changeLoginValue={changeLoginValue} />} />

        <Route path='/signUp' element={isLogIn ? <Navigate to={'/feeds'} /> : <SignUp changeLoginValue={changeLoginValue} />} />

        <Route path='/logIn' element={isLogIn ? <Navigate to={'/feeds'} /> : <LogIn changeLoginValue={changeLoginValue} />} />

        <Route path='/feeds' element={isLogIn? <Feeds /> : <Navigate to={'/logIn'} />} />

        <Route path='/mynetwork' element={isLogIn? <MyNetwork /> : <Navigate to={'/logIn'} />} />

        <Route path='/resume' element={isLogIn? <Resume /> : <Navigate to={'/logIn'} />} />

        <Route path='/messages' element={isLogIn? <Messages /> : <Navigate to={'/logIn'} />} />

        <Route path='/notification' element={isLogIn? <Notification /> : <Navigate to={'/logIn'} />} />

        <Route path='/profile/:id' element={isLogIn ? <Profile /> : <Navigate to={'/logIn'} />} />

        <Route path='/profile/:id/activities' element={isLogIn ? <AllActivities /> : <Navigate to={'/logIn'} />} />

        <Route path='/profile/:id/activities/:postId' element={isLogIn ? <SingleActivity /> : <Navigate to={'/logIn'} />} />

      </Routes>
      <Footer />

    </div>
  )
}

export default App
