"use client";
//插件生成模板简写：tsrafce

import React from "react";
//导航栏
import FormatColorTextIcon from "@mui/icons-material/FormatColorText";
import WhatshotIcon from "@mui/icons-material/Whatshot";
import ChatIcon from "@mui/icons-material/Chat";
import EditNoteIcon from "@mui/icons-material/EditNote";
import CodeIcon from "@mui/icons-material/Code";
import BrushIcon from "@mui/icons-material/Brush";
import AnnouncementIcon from "@mui/icons-material/Announcement";
import DeviceHubIcon from "@mui/icons-material/DeviceHub";
import PsychologyAltIcon from "@mui/icons-material/PsychologyAlt";

type Props = {};

const Navbar = (props: Props) => {

// 这里定义函数
const handleClick = (category: string) => {
  console.log(`Clicked on category: ${category}`);
  // 在这里可以添加导航逻辑，例如使用路由跳转到相应的页面
}

  return (
    <div className="w-60 h-screen  bg-slate-300 flex flex-col items-center gap-4 fixed">
      {/* 导航栈内容 */}
      <div className="mt-6 w-3/4 h-full flex flex-col gap-2">
        {/* logo */}
        <div className="flex items-center gap-2 ">
          <FormatColorTextIcon className="h-10 w-10 bg-white rounded-full p-1" />
          <p className="text-1xl font-bold">oimo办公导航</p>
        </div>
        {/* menu */}
        <div className="flex flex-col items-center justify-center w-3/4 gap-6">
          {/* 1 */}
          <div
            className="flex w-full h-10 items-center gap-4 cursor-pointer"
            onClick={() => handleClick("AI热门工具")}
          >
            <WhatshotIcon />
            <p className="tracking-widest">AI热门工具</p>
          </div>
        {/* 2 */}
          <div
            onClick={() => handleClick("AI对话聊天")}
            className="flex w-full h-10 items-center gap-4 cursor-pointer"
          >
            <ChatIcon />
            <p className="tracking-widest">AI对话聊天</p>
          </div>
        {/* 3 */}
          <div
            onClick={() => handleClick("AI文本工具")}
            className="flex w-full h-10 items-center gap-4 cursor-pointer"
          >
            <EditNoteIcon />
            <p className="tracking-widest select-none">AI文本工具</p>
          </div>
        {/* 4 */}

          <div
            onClick={() => handleClick("AI编程工具")}
            className="flex w-full h-10 items-center gap-4 cursor-pointer"
          >
            <CodeIcon />
            <p className="tracking-widest select-none">AI编程工具</p>
          </div>
      {/* 5 */}
          <div
            className="flex w-full h-10 items-center gap-4 cursor-pointer"
            onClick={() => handleClick("AI绘画")}
          >
            <BrushIcon />
            <p className="tracking-widest select-none">AI绘画</p>
          </div>
        {/* 6 */}
          <div
            className="flex w-full h-10 items-center gap-4 cursor-pointer"
            onClick={() => handleClick("AI新闻")}
          >
            <AnnouncementIcon />
            <p className="tracking-widest select-none">AI新闻</p>
          </div>
        {/* 7 */}
          <div
            className="flex w-full h-10 items-center gap-4 cursor-pointer"
            onClick={() => handleClick("大模型API")}
          >
            <DeviceHubIcon />
            <p className="tracking-widest select-none">大模型API</p>
          </div>
        {/* 8 */}
          <div
            className="flex w-full h-10 items-center gap-4 cursor-pointer"
            onClick={() => handleClick("Agent工具")}
          >
            <PsychologyAltIcon />
            <p className="tracking-widest select-none">Agent工具</p>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Navbar;
