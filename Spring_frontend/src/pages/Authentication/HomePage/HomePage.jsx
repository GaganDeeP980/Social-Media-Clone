import Sidebar from "../../../components/Sidebar/Sidebar.jsx";
import { useLocation, Routes, Route } from "react-router-dom";
import MiddlePart from "../../../components/MiddlePart/MiddlePart.jsx";
import Reelsform from "../../../components/Reels/Reelsform.jsx";
import Reels from "../../../components/Reels/Reels.jsx";
import Profile from "../../../components/Profile/Profile.jsx";
import Messages from "../../../components/Messages/Messages.jsx";
import HomeRight from "../../../components/HomeRight/HomeRight.jsx";


const HomePage = () => {
  const location = useLocation();
  
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-white p-4">
      {/* Sidebar */}
      <div className="w-[25%] h-full sticky top-0 overflow-y-auto border-r border-gray-200">
        <Sidebar />
      </div>

      {/* Middle section */}
      <div
        className={`${
          location.pathname === "/" ? "w-[50%]" : "w-[82%]"
        } h-full overflow-y-auto`}
      >
        <Routes>
          <Route path="/" element={<MiddlePart />} />
          <Route path="/reels" element={<Reels />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/create-reels" element={<Reelsform />} />
          <Route path="/profile/:id" element={<Profile />} />
        </Routes>
      </div>

      {/* Right section (only on home) */}
      {location.pathname === "/" && (
        <div className="w-[25%] h-full sticky top-0 overflow-y-auto border-l border-gray-200">
          <HomeRight />
        </div>
      )}
    </div>
  );
};

export default HomePage;
