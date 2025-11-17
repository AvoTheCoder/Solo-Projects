import React from "react";
import socket from "./socket";

function Home() {
  return (
    <div id="overallcontainer">
      <div className="video-background">
        <video autoPlay muted loop playsInline>
          <source src="/bg-video.mp4" type="video/mp4" />
        </video>
      </div>
      <div id="welcometext" className="alfa-slab-one-regular">
        {" "}
        Watch Youtube Videos Together!{" "}
      </div>
      <div id="buttoncontainer">
        <button id="createbutton"> Create Room </button>
        <button id="joinbutton"> Join Room </button>
      </div>
    </div>
  );
}

export default Home;
