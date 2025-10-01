import React from "react";
import Card from "../../components/card/Card";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import Conversation from "../../components/conversation/Conversation";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import ImageIcon from '@mui/icons-material/Image';
import Advertisement from "../../components/advertisement/Advertisement";

const Messages = () => {
  return (
    <div className="px-5 xl:px-50 py-9 flex gap-5 w-full mt-5 bg-gray-100">
      <div className="w-full justify-between flex pt-5">
        {/* left side  */}
        <div className="w-full md:w-[70%]">
          <Card padding={0}>
            <div className="border-b-1 border-gray-300 px-5 py-2 font-semibold text-lg">
              Messaging
            </div>

            <div className="border-b-1 border-gray-300 px-5 py-2">
              <div className="py-1 px-3 cursor-pointer hover:bg-green-900 bg-green-800 gap-2 w-fit rounded-2xl text-white font-semibold flex ">
                Focused <ArrowDropDownIcon />{" "}
              </div>
            </div>

            {/* div for chat */}
            <div className="w-full md:flex">
              <div className="h-[590px] overflow-auto w-full md:w-[40%] border-r-1 border-grey-400">
                <Conversation />
              </div>

              <div className="w-full md:w-[60%] border-grey-400">
                <div className="border-grey-300 py-2 px-4 border-b-2 flex justify-between items-center">
                  <div>
                    <p className="text-sm font-semibold">User 1</p>
                    <p className="text-sm text-gray-400">this is user 1</p>
                  </div>
                  <div>
                    <MoreHorizIcon />
                  </div>
                </div>

                <div className="h-[360px] w-full overflow-auto border-b-1 border-gray-300">
                  <div className="w-full border-b-1 border-gray-300 gap-3 p-4">
                    <img
                      className="w-16 h-15 rounded-[100%] cursor-pointer"
                      src="https://png.pngtree.com/png-vector/20230902/ourmid/pngtree-teenage-doing-discussion-3d-cartoon-character-illustration-png-image_9240194.png"
                    />
                    <div className="my-2">
                      <div className="text-md">User1</div>
                      <div className="text-sm text-gray-500">Hi, this is User1</div>
                    </div>
                  </div>

                  <div className="w-full">
                    {/* for each message */}
                    <div className="flex w-full cursor-pointer border-gray-200 gap-3 p-4">
                      <div className="shrink-0">
                        <img className="w-8 h-8 rounded-[100%] cursor-pointer" src="https://png.pngtree.com/png-vector/20230902/ourmid/pngtree-teenage-doing-discussion-3d-cartoon-character-illustration-png-image_9240194.png" />
                      </div>
                      <div className="mb-2 w-full">
                        <div className="text-md">User 1</div>

                        <div className="text-sm mt-6 hover:bg-gray-200">This is text message</div>
                        <div className="my-2"><img className="w-[240px] h-[180px] rounded-md" src="https://imgs.search.brave.com/mrVlf-dwMheZHe1Ps1jKmMUgdCJwpQ_akWkZlB_-ORk/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tYXJr/ZXRwbGFjZS5jYW52/YS5jb20vTUFEQ0Vr/SHM4cnMvMS90aHVt/Ym5haWxfbGFyZ2Ut/MS9jYW52YS1zdW5y/aXNlLWxhbmRzY2Fw/ZS1NQURDRWtIczhy/cy5qcGc"/></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* space for typing messages */}
                <div className="p-2 w-full border-b-1 border-gray-200">
                  <textarea name="" id="" className="bg-gray-200 outline-0 rounded-xl text-sm w-full p-3" placeholder="Write a message"></textarea>
                </div>

                <div className="p-3 flex justify-between">
                  <div>
                    <label htmlFor="messageImage" className="cursor-pointer"><ImageIcon /></label>
                    <input type="file" className="hidden" id="messageImage" />
                  </div>
                  <div className="px-3 py-1 cursor-pointer rounded-2xl border-1 bg-blue-950 text-white">Send</div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* right side  */}
        <div className="hidden md:flex md:w-[25%]">
          <div className="sticky top-10">
            <Advertisement />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Messages;
