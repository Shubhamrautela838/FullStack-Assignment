import React from "react";
import InputField from "../common/InputField";

const CreateRoom = ({
  tournamentId,
  setTournamentId,
  creatorName,
  setCreatorName,
  roomId,
  setRoomId,
  createRoom,
  errors,
  message
}) => {
  return (
    <>
  
      <InputField
        placeholder="Tournament ID"
        value={tournamentId}
        onChange={(e) => setTournamentId(e.target.value)}
       
      />

      <InputField
        placeholder="Creator Name"
        value={creatorName}
        onChange={(e) => setCreatorName(e.target.value)}
        
      />

      <InputField
        placeholder="Room ID"
        value={roomId}
        onChange={(e) => setRoomId(e.target.value)}
        
      />

      <button
        onClick={createRoom}
        className="w-full py-4 bg-purple-600 rounded-xl"
      >
        Create Room
      </button>
      {
  message && (
    <p className="mt-4 text-center text-green-400">
      {message}
    </p>
  )
}
    </>
  );
};

export default CreateRoom;