import React, { useEffect, useRef } from "react";
import { ZIM } from "zego-zim-web";
import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt";

const App = () => {
  const zpRef = useRef(null);
  const userID = "user" + Math.floor(Math.random() * 10000);
  const userName = "CL_" + userID;
  const appID = 2008625302;
  const serverSecret = "e560311c4d70e0e32dc1eaa9abe14738";
  const TOKEN = ZegoUIKitPrebuilt.generateKitTokenForTest(
    appID,
    serverSecret,
    null,
    userID,
    userName
  );
  useEffect(() => {
    const zp = ZegoUIKitPrebuilt.create(TOKEN);
    zpRef.current = zp;
    zp.addPlugins({ ZIM });
  }, [TOKEN]);

  // invite function

  function invite(callType) {
    const targetUser = {
      userID: prompt("Enter callee's userid"),
      userName: prompt("Enter callee's username"),
    };
    zpRef.current
      .sendCallInvitation({
        callees: [targetUser],
        callType,
        timeout: 60, // Timeout duration (second). 60s by default, range from [1-600s].
      })
      .then((res) => {
        console.warn(res);
      })
      .catch((err) => {
        console.warn(err);
      });
  }

  return (
    <div className="w-full h-screen bg-gradient-to-b from-[purple] to-[black] flex items-center justify-center">
      <div className="w-[500px] h-[400px] bg-[black] border-2 border-[purple] flex flex-col items-center justify-center gap-[20px]">
        <h2 className="text-[white] text-[20px]">
          <span className="text-purple-400"> UserName :</span>
          {userName}
        </h2>
        <h2 className="text-[white] text-[20px]">
          <span className="text-purple-400"> UserId :</span>
          {userID}
        </h2>

        <button
          className="w-[200px] h-[50px] bg-[purple] text-[white] text-[20px] rounded-full "
          onClick={() => invite(ZegoUIKitPrebuilt.InvitationTypeVoiceCall)}
        >
          Voice Call
        </button>
        <button
          className="w-[200px] h-[50px] bg-blue-900 text-[white] text-[20px] rounded-full"
          onClick={() => invite(ZegoUIKitPrebuilt.InvitationTypeVideoCall)}
        >
          Video Call
        </button>
      </div>
    </div>
  );
};

export default App;
