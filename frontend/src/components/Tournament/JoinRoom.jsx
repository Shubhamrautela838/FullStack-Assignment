import React from "react";
import InputField from "../common/InputField";

const JoinRoom = ({
  joinTournamentId,
  setJoinTournamentId,
  joinRoomId,
  setJoinRoomId,
  playerName,
  setPlayerName,
  score,
  setScore,
  joinRoom,
  errors,
  message
}) => {
  return (
    <>
      {/* Tournament ID */}
      <InputField
        placeholder="Tournament ID"
        value={joinTournamentId}
        onChange={(e) => setJoinTournamentId(e.target.value)}
        className="w-full p-4 rounded-xl bg-white/10 mb-2"
      />

      {errors.joinTournamentId && (
        <p className="text-red-400 mb-2">
          {errors.joinTournamentId}
        </p>
      )}

      {/* Room ID */}
      <InputField
        placeholder="Room ID"
        value={joinRoomId}
        onChange={(e) => setJoinRoomId(e.target.value)}
        className="w-full p-4 rounded-xl bg-white/10 mb-2"
      />

      {errors.joinRoomId && (
        <p className="text-red-400 mb-2">
          {errors.joinRoomId}
        </p>
      )}

      {/* Player Name */}
      <InputField
        placeholder="Player Name"
        value={playerName}
        onChange={(e) => setPlayerName(e.target.value)}
        className="w-full p-4 rounded-xl bg-white/10 mb-2"
      />

      {errors.playerName && (
        <p className="text-red-400 mb-2">
          {errors.playerName}
        </p>
      )}

      {/* Score */}
      <InputField
        type="number"
        placeholder="Score"
        value={score}
        onChange={(e) => setScore(e.target.value)}
        className="w-full p-4 rounded-xl bg-white/10 mb-4"
      />

      {errors.score && (
        <p className="text-red-400 mb-2">
          {errors.score}
        </p>
      )}

      {/* Button */}
      <button
        onClick={joinRoom}
        className="w-full py-4 bg-green-600 hover:bg-green-700 rounded-xl transition"
      >
        Join Room
      </button>

      {/* Success / Error Message */}
      {message && (
        <p className="mt-4 text-center text-green-400">
          {message}
        </p>
      )}
    </>
  );
};

export default JoinRoom;