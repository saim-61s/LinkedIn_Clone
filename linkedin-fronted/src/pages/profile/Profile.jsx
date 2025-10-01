import React, { useState, useEffect } from "react";
import Advertisement from "../../components/advertisement/Advertisement";
import Card from "../../components/card/Card";
import EditIcon from "@mui/icons-material/Edit";
import Post from "../../components/post/Post";
import AddIcon from "@mui/icons-material/Add";
import Model from "../../components/model/Model";
import ImageModal from "../../components/imgeModal/ImageModal";
import EditInfoModal from "../../components/editInfoModal/EditInfoModal";
import AboutModal from "../../components/aboutModal/AboutModal";
import ExpModal from "../../components/expModal/ExpModal";
import MessageModal from "../../components/messageModal/MessageModal";
import ArrowRightAltIcon from "@mui/icons-material/ArrowRightAlt";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import axios from "axios";

const Profile = () => {
  const { id } = useParams();
  const [imageModal, setImageModal] = useState(false);
  const [circularImage, setCircularImage] = useState(true);

  const [infoModal, setInfoModal] = useState(false);
  const [aboutModal, setAboutModal] = useState(false);
  const [expModal, setExpModal] = useState(false);
  const [messageModal, setMessageModal] = useState(false);

  const [userData, setUserData] = useState(null);
  const [postData, setPostData] = useState([]);
  const [ownData, setOwnData] = useState(null);

  useEffect(() => {
    fetchDataOnLoad();
  }, []);

  const fetchDataOnLoad = async () => {
    try {
      const [userDatas, postDatas, OwnDatas] = await Promise.all([
        axios.get(`http://localhost:5000/api/auth/user/${id}`),
        axios.get(`http://localhost:5000/api/post/getTop5Post/${id}`),
        axios.get(`http://localhost:5000/api/auth/self`, {
          withCredentials: true,
        }),
      ]);

      setUserData(userDatas.data.user);
      setPostData(postDatas.data.posts);
      setOwnData(OwnDatas.data.user);
    } catch (err) {
      console.log(err);
      alert("Something went wrong");
    }
  };

  const handleMessageModal = () => {
    setMessageModal((prev) => !prev);
  };

  const handleExpModel = () => {
    setExpModal((prev) => !prev);
  };

  const handleAboutModal = () => {
    setAboutModal((prev) => !prev);
  };

  const handleInfoModal = () => {
    setInfoModal((prev) => !prev);
  };

  const handleImageModalOpenClose = () => {
    setImageModal((prev) => !prev);
  };

  const handleOnEditIcon = () => {
    setImageModal(true);
    setCircularImage(false);
  };

  const handleCircularImageOpen = () => {
    setImageModal(true);
    setCircularImage(true);
  };

  const handleEditFunc = async(data) => {
    await axios.put(`localhost:5000/api/auth/update`, {user:data}, {withCredentials:true}).then(res => {
      window.location.reload();
    }).catch(err => {
      console.log(err);
      alert("Something went Wrong");
    })

  }


  return (
    <div className="px-5 xl:px-50 py-5 mt-5 flex flex-col gap-5 w-full pt-12 br-gray-100">
      <div className="flex justify-between">
        {/* left side Main Section */}
        <div className="w-full md:w-[70%]">
          <div className="">
            <Card padding={0}>
              <div className="w-full h-fit">
                <div className="relative w-full h-[120px]">
                  <div
                    className="absolute cursor-pointer top-3 right-3 z-20 w-[35px] flex justify-center items-center h-[35px] rounded-full p-3 bg-white"
                    onClick={handleOnEditIcon}
                  >
                    <EditIcon />
                  </div>
                  <img
                    className="w-full h-[120px] rounded-tr-lg rounded-tl-lg"
                    src={userData?.cover_pic}
                  />
                  <div
                    onClick={handleCircularImageOpen}
                    className="absolute object-cover top-[60px] left-6 z-10"
                  >
                    <img
                      className="rounded-full border-2 border-white cursor-pointer w-[110px] h-[110px]"
                      src={userData?.profilePic}
                    />
                  </div>
                </div>

                <div className="pt-14 relative px-8 py-2">
                  <div
                    onClick={handleInfoModal}
                    className="absolute cursor-pointer top-12 right-3 z-20 w-[35px] flex justify-center items-center h-[35px] rounded-full p-3 bgg-white"
                  >
                    <EditIcon />
                  </div>
                  <div className="w-full">
                    <div className="text-2xl">{userData?.f_name}</div>
                    <div className="text-gray-700">{userData?.headline}</div>
                    <div className="text-sm text-gray-500">
                      {userData?.curr_location}
                    </div>
                    <div className="text-md text-blue-800 w-fit cursor-pointer hover:underline">
                      {userData?.friends?.length} connections
                    </div>

                    <div className="md:flex w-full justify-between">
                      <div className="my-5 flex gap-5">
                        <div className="cursor-pointer p-2 border-1 rounded-lg bg-blue-800 text-white font-semibold">
                          Open to
                        </div>
                        <div className="cursor-pointer p-2 border-1 rounded-lg bg-blue-800 text-white font-semibold">
                          Share
                        </div>
                        <div className="cursor-pointer p-2 border-1 rounded-lg bg-blue-800 text-white font-semibold">
                          LogOut
                        </div>
                      </div>

                      <div className="my-5 flex gap-5">
                        <div
                          onClick={handleMessageModal}
                          className="cursor-pointer p-2 border-1 rounded-lg bg-blue-800 text-white font-semibold"
                        >
                          Message
                        </div>
                        <div className="cursor-pointer p-2 border-1 rounded-lg bg-blue-800 text-white font-semibold">
                          Connect
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <div className="mt-5">
            <Card padding={1}>
              <div className="flex justify-between items-center">
                <div className="text-xl">About</div>
                <div onClick={handleAboutModal} className="cursor-pointer">
                  <EditIcon />
                </div>
              </div>
              <div className="tex-gray-700 text-md w-[80%]">
                {userData?.about}
              </div>
            </Card>
          </div>

          <div className="mt-5">
            <Card padding={1}>
              <div className="flex justify-between items-center">
                <div className="text-xl">Skills</div>
              </div>
              <div className="text-gray-700 text-md my-2 w-full flex gap-4 flex-wrap">
                {userData?.skills?.length ? (
                  userData.skills.map((item, index) => (
                    <div
                      key={index}
                      className="py-2 px-3 cursor-pointer bg-blue-800 text-white rounded-lg"
                    >
                      {item}
                    </div>
                  ))
                ) : (
                  <div>No skills found</div>
                )}
              </div>
            </Card>
          </div>

          <div className="mt-5">
            <Card padding={1}>
              <div className="flex justify-between items-center">
                <div className="text-xl">Activity</div>
              </div>
              <div className="cursor-pointer px-3 py-1 w-fit border-1 rounded-4xl bg-green-800 text-white font-semibold">
                Posts
              </div>

              {/* parent div for scrollable activity */}
              <div className="overflow-x-auto my-2 flex gap-1 overflow-y-hidden w-full">
                {postData.map((item, index) => {
                  return (
                    <Link
                      to={`/profile/${id}/activities/${item?._id}`}
                      className="cursor-pointer shrink-0 w-[350px] h-[560px]"
                    >
                      <Post profile={1} item={item} personalData={ownData} />
                    </Link>
                  );
                })}
              </div>

              <div className="w-full flex justify-center items-center">
                <Link
                  to={`/profile/${id}/activities`}
                  className="p-2 rounded-xl cursor-pointer hover:bg-gray-300"
                >
                  Show All Posts
                  <ArrowRightAltIcon />
                </Link>
              </div>
            </Card>
          </div>

          <div className="mt-5">
            <Card padding={1}>
              <div className="flex justify-between items-center">
                <div className="text-xl">Experience</div>
                <div onClick={handleExpModel} className="cursor-pointer">
                  <AddIcon />
                </div>
              </div>

              <div className="mt-5">
                {userData?.experience.map((item, index) => {
                  return (
                    <div className="p-2 border-t-1 border-gray-300 flex justify-between">
                  <div>
                    <div className="text-lg">
                      {item.designation}
                    </div>
                    <div className="text-sm">{item.company_name}</div>
                    <div className="text-sm text-gray-500">
                      {item.duration}
                    </div>
                    <div className="text-sm text-gray-500">{item.location}</div>
                  </div>
                  <div className="cursor-pointer">
                    <EditIcon />
                  </div>
                </div>
                  )
                })}
              </div>
            </Card>
          </div>
        </div>

        {/* right side Add */}
        <div className="hidden md:flex md:w-[28%]">
          <div className="sticky top-19">
            <Advertisement />
          </div>
        </div>
      </div>

      {imageModal && (
        <Model title="upload image" closeModel={handleImageModalOpenClose}>
          <ImageModal selfData={ownData} isCircular={circularImage} />
        </Model>
      )}

      {infoModal && (
        <Model title="Edit Info" closeModel={handleInfoModal}>
          <EditInfoModal />
        </Model>
      )}

      {aboutModal && (
        <Model title="Edit About" closeModel={handleAboutModal}>
          <AboutModal />
        </Model>
      )}

      {expModal && (
        <Model title="Edit Experience" closeModel={handleExpModel}>
          <ExpModal />
        </Model>
      )}

      {messageModal && (
        <Model title="Send Message" closeModel={handleMessageModal}>
          <MessageModal />
        </Model>
      )}
    </div>
  );
};

export default Profile;
