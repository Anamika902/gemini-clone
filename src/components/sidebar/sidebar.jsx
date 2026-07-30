import React, { useContext, useState } from "react";
import "./Sidebar.css";
import { assets } from "../../assets/assets";
import { Context } from "../../context/Context";

const Sidebar = () => {
  const [extended, setExtended] = useState(false);

  const {
    onSent,
    prevPromts,
    setRecentPrompt,
    newChat
  } = useContext(Context);

  const loadPrompt = async (prompt) => {
    setRecentPrompt(prompt);
    await onSent(prompt);
  };

  return (
    <div className="sidebar">

      {/* Top Section */}
      <div className="top">

        <img
          className="menu"
          src={assets.menu_icon}
          alt=""
          onClick={() => setExtended(prev => !prev)}
        />

        <div onClick={()=>newChat()}className="new-chat">
          <img src={assets.plus_icon} alt="" />
          {extended ? <p>New Chat</p> : null}
        </div>

        {extended && (
          <div className="recent">

            <p className="recent-title">Recent</p>

            {prevPromts.slice(0, 18).map((item, index) => (
              <div
                key={index}
                className="recent-entry"
                onClick={() => loadPrompt(item)}
              >
                <img src={assets.message_icon} alt="" />
                <p>{item.slice(0, 18)}...</p>
              </div>
            ))}

          </div>
        )}

      </div>

      {/* Bottom Section */}
      <div className="bottom">

        <div className="recent-entry bottom-item">
          <img src={assets.question_icon} alt="" />
          {extended ? <p>Help</p> : null}
        </div>

        <div className="recent-entry bottom-item">
          <img src={assets.history_icon} alt="" />
          {extended ? <p>Activity</p> : null}
        </div>

        <div className="recent-entry bottom-item">
          <img src={assets.setting_icon} alt="" />
          {extended ? <p>Settings</p> : null}
        </div>

      </div>

    </div>
  );
};

export default Sidebar;