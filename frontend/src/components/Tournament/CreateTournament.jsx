import React from "react";
import InputField from "../common/InputField";

const CreateTournament = ({
  tournamentName,
  setTournamentName,
  creatorName,
  setCreatorName,
  errors,
  createTournament,
  message
}) => {
  return (
    <>
      <InputField
        type="text"
        placeholder="Tournament Name"
        value={tournamentName}
        onChange={(e) => setTournamentName(e.target.value)}
        className="w-full p-4 rounded-xl bg-white/10 mb-2"
      />

      {errors.tournamentName && (
        <p className="text-red-400 mb-2">
          {errors.tournamentName}
        </p>
      )}

      <InputField
        type="text"
        placeholder="Creator Name"
        value={creatorName}
        onChange={(e) => setCreatorName(e.target.value)}
        className="w-full p-4 rounded-xl bg-white/10 mb-2"
      />

      {errors.creatorName && (
        <p className="text-red-400 mb-2">
          {errors.creatorName}
        </p>
      )}

      <button
        onClick={createTournament}
        className="w-full py-4 bg-blue-600 rounded-xl"
      >
        Create Tournament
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

export default CreateTournament;