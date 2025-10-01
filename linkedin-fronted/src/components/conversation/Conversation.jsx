import React from "react";

const Conversation = () => {
  return (
    <div className="flex items-center w-full cursor-pointer border-b border-gray-300 gap-3 p-4 hover:bgg-gray-200">
      <div className="shrink-0">
        <img
          className="w-12 h-12 rounded-[100%] cursor-pointer"
          src="https://png.pngtree.com/png-vector/20230902/ourmid/pngtree-teenage-doing-discussion-3d-cartoon-character-illustration-png-image_9240194.png"
        />
      </div>
      <div className="">
        <div className="text-md">Shubham Kumar</div>
        <div className="text-sm text-gray-500">Engineer Amazon</div>
      </div>
    </div>
  );
};

export default Conversation;
