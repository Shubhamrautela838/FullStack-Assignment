import React from "react";
import InputField from "../common/InputField";

const DeclareWinner = ({
  winnerTournamentId,
  setWinnerTournamentId,
  declareWinner,
  winner,
  message
}) => {
  return (
    <>
      <InputField
        placeholder="Tournament ID"
        value={winnerTournamentId}
        onChange={(e) =>
          setWinnerTournamentId(e.target.value)
        }
        className="w-full p-4 rounded-xl bg-white/10 mb-4"
      />

      <button
        onClick={declareWinner}
        className="w-full py-4 bg-red-600 rounded-xl"
      >
        Declare Winner
      </button>
        {message && (
        <p className="mt-4 text-center text-green-400">
          {message}
        </p>
      )}

      {winner && (
        <div className="mt-6 p-5 rounded-xl bg-white/10">
          <h2 className="text-yellow-400 text-2xl font-bold mb-3">
            🏆 Winner
          </h2>

          <p>
            <strong>Name:</strong> {winner.player_name}
          </p>

          <p>
            <strong>Score:</strong> {winner.score}
          </p>

          <p>
            <strong>Room ID:</strong> {winner.room_id}
          </p>
        </div>
      )}
    </>
  );
};

export default DeclareWinner;