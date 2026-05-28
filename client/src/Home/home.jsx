import React from "react";
import Left from "./left/left.jsx";
import Right from "./right/right.jsx";

const Home = () => {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#0f172a] relative">
      {/* Immersive background elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] -mr-48 -mt-48"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] -ml-48 -mb-48"></div>
      
      <div className="flex w-full h-full relative z-10">
        <Left />
        <Right />
      </div>
    </div>
  );
};

export default Home;