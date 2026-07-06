import React from "react";

const TournamentNavbar = ({ activeTab, setActiveTab, setMessage, setWinner, setErrors }) => {

  const tabs = [
    {
      key: "createTournament",
      label: "Create Tournament",
      color: "bg-blue-600"
    },
    {
      key: "createRoom",
      label: "Create Room",
      color: "bg-purple-600"
    },
    {
      key: "joinRoom",
      label: "Join Room",
      color: "bg-green-600"
    },
    {
      key: "declareWinner",
      label: "Declare Winner",
      color: "bg-red-600"
    }
  ];

  return (
    <div className="flex flex-wrap justify-center gap-4 mb-10">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => {
            setActiveTab(tab.key);
            setMessage("");
            setWinner(null);
            setErrors({});
          }}
          className={`px-6 py-3 rounded-full font-semibold transition-all duration-300
          ${
            activeTab === tab.key
              ? `${tab.color} scale-105`
              : "bg-white/10 hover:bg-white/20"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default TournamentNavbar;