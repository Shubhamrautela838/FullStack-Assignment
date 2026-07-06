import React, { useState } from "react";

import DeclareWinner from "../components/Tournament/DeclareWinner";
import TournamentNavbar from "../components/Tournament/TournamentNavbar";
import CreateTournament from "../components/Tournament/CreateTournament";
import CreateRoom from "../components/Tournament/CreateRoom";
import JoinRoom from "../components/Tournament/JoinRoom";
import useTournament from "../hooks/useTournament";


const TournamentPage = () => {
   const {
  createTournament,
  createRoom,
  joinRoom,
  declareWinner,
} = useTournament();
 
  const [activeTab, setActiveTab] = useState("createTournament");

  // Create Tournament
  const [tournamentName, setTournamentName] = useState("");
  const [creatorName, setCreatorName] = useState("");

  // Create Room
  const [tournamentId, setTournamentId] = useState("");
  const [roomId, setRoomId] = useState("");

  // Join Room
  const [joinTournamentId, setJoinTournamentId] = useState("");
  const [joinRoomId, setJoinRoomId] = useState("");
  const [playerName, setPlayerName] = useState("");
  const [score, setScore] = useState("");

  // Declare Winner
  const [winnerTournamentId, setWinnerTournamentId] =
    useState("");

  const [winner, setWinner] = useState(null);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  

  
 

  return (
    <section className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#1e293b] text-white py-28 px-4">

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-black mb-4">
            TOURNAMENT MANAGEMENT
          </h1>

          <p className="text-gray-400">
            Manage tournaments, rooms and winners.
          </p>
        </div>

        {/* NAVBAR */}
        

          <TournamentNavbar
  activeTab={activeTab}
  setActiveTab={setActiveTab}
  setMessage={setMessage}
  setWinner={setWinner}
  setErrors={setErrors}
/>
        

       

       {activeTab === "createTournament" && (
 <CreateTournament
  tournamentName={tournamentName}
  setTournamentName={setTournamentName}
  creatorName={creatorName}
  setCreatorName={setCreatorName}
  errors={errors}
  
  message={message}

  createTournament={() =>
  createTournament({
    tournamentName,
    creatorName,
    setTournamentName,
    setCreatorName,
    setErrors,
    setMessage,
  })
}
/>
)}
 {activeTab === "createRoom" && (
 <CreateRoom
  tournamentId={tournamentId}
  setTournamentId={setTournamentId}
  creatorName={creatorName}
  setCreatorName={setCreatorName}
  roomId={roomId}
  setRoomId={setRoomId}
  
  errors={errors}
  message={message}
  createRoom={() =>
  createRoom({
    tournamentId,
    creatorName,
    roomId,
    setTournamentId,
    setCreatorName,
    setRoomId,
    setErrors,
    setMessage,
  })
}
/>
 )}



{activeTab === "joinRoom" && (
  <JoinRoom
  joinTournamentId={joinTournamentId}
  setJoinTournamentId={setJoinTournamentId}
  joinRoomId={joinRoomId}
  setJoinRoomId={setJoinRoomId}
  playerName={playerName}
  setPlayerName={setPlayerName}
  score={score}
  setScore={setScore}
  
  errors={errors}
  message={message}
  joinRoom={() =>
  joinRoom({
    joinTournamentId,
    joinRoomId,
    playerName,
    score,
    setJoinTournamentId,
    setJoinRoomId,
    setPlayerName,
    setScore,
    setErrors,
    setMessage,
  })
}
/>
)}

{activeTab === "declareWinner" && (
  <DeclareWinner
  winnerTournamentId={winnerTournamentId}
  setWinnerTournamentId={setWinnerTournamentId}
  
  winner={winner}
  errors={errors}
  message={message}
  declareWinner={() =>
  declareWinner({
    winnerTournamentId,
    setWinnerTournamentId,
    setWinner,
    setErrors,
    setMessage,
  })
}
/>
)}
      </div>
    </section>
  );
};

export default TournamentPage;