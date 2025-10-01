import React from "react";
import ProfileCard from "../../components/profileCard/ProfileCard";
import Advertisement from "../../components/advertisement/Advertisement";
import Card from "../../components/card/Card";

const Notification = () => {
  return (
    <div className="px-5 xl:px-50 py-9 flex gap-5 w-full mt-5 bg-gray-100">
      {/* left side  */}
      <div className="w-[21%] sm:block sm:w-[23%] hidden py-5">
        <div className="h-fit">
          <ProfileCard />
        </div>
      </div>

      {/* middle side */}
      <div className="w-[100%] py-5 sm:w-[50%]">
        <div className="">
          <Card padding={0}>
            <div className="w-full">

              {/* for each notification */}
              <div
                className={`border-b-1 cursor-pointer flex gap-4 items-center border-gray-300 p-3 `}
              >
                <img
                  className="rounded-full w-13 h-13 border-2 border-white cursor-pointer"
                  src="https://media.licdn.com/dms/image/v2/D5603AQFfzrqFB9-ENw/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1732634636407?e=1756944000&v=beta&t=vaA-iAuK_bXEc81apVcAa60ESj0FdJH1D_IxwMkXy9k"
                />
                <div>Dummy User has sent you friend request</div>
              </div>

              {/* for each notification */}
              <div
                className={`border-b-1 cursor-pointer flex gap-4 items-center border-gray-300 p-3 `}
              >
                <img
                  className="rounded-full w-13 h-13 border-2 border-white cursor-pointer"
                  src="https://media.licdn.com/dms/image/v2/D5603AQFfzrqFB9-ENw/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1732634636407?e=1756944000&v=beta&t=vaA-iAuK_bXEc81apVcAa60ESj0FdJH1D_IxwMkXy9k"
                />
                <div>Dummy User has sent you friend request</div>
              </div>

              {/* for each notification */}
              <div
                className={`border-b-1 cursor-pointer flex gap-4 items-center border-gray-300 p-3 `}
              >
                <img
                  className="rounded-full w-13 h-13 border-2 border-white cursor-pointer"
                  src="https://media.licdn.com/dms/image/v2/D5603AQFfzrqFB9-ENw/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1732634636407?e=1756944000&v=beta&t=vaA-iAuK_bXEc81apVcAa60ESj0FdJH1D_IxwMkXy9k"
                />
                <div>Dummy User has sent you friend request</div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* right side */}
      <div className="w-[26%] py-5 hidden md:block">
        <div className="my-5 sticky top-19">
          <Advertisement />
        </div>
      </div>
    </div>
  );
};

export default Notification;
