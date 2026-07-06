const Tournament = require("../models/Tournament_model");



const createTournament = async (req, res) => {
  try {

    const { tournament_name, creator_name } = req.body;


    if (!tournament_name || !creator_name) {
      return res.status(400).json({ message: "tournament_name and creator_name are required" });
    }
   

    
    const newTournament = new Tournament({
      tournament_name: tournament_name,
      creator_name: creator_name,
    });

    const savedTournament = await newTournament.save();

   
    res.status(201).json({
      message: "Tournament created successfully",
      tournament: savedTournament,
    });

  } catch (error) {
    res.status(500).json({ message: "Something went wrong", error: error.message });
  }
};



const createRoom = async (req, res) => {
  try {
   
    const { tournament_id, creator_name, room_id } = req.body;

  
    if (!tournament_id || !creator_name || !room_id) {
      return res.status(400).json({ message: "tournament_id is required" });
    }
   

    
    const tournament = await Tournament.findById(tournament_id);

    
    if (!tournament) {
      return res.status(404).json({ message: "Tournament not found" });
    }

   
    if (tournament.creator_name !== creator_name) {
      return res.status(403).json({ message: "Only the creator can create rooms" });
    }

    
    const roomAlreadyExists = tournament.rooms.find((room) => room.room_id === room_id);
    if (roomAlreadyExists) {
      return res.status(400).json({ message: "A room with this room_id already exists" });
    }

  
    tournament.rooms.push({
      room_id: room_id,
      players: [], 
    });

  
    const updatedTournament = await tournament.save();

   
    res.status(201).json({
      message: "Room created successfully",
      tournament: updatedTournament,
    });

  } catch (error) {
    res.status(500).json({ message: "Something went wrong", error: error.message });
  }
};



const joinRoom = async (req, res) => {
  try {
   
    const { tournament_id, room_id, player_name, score } = req.body;

    
    if (!tournament_id ) {
      return res.status(400).json({ message: "tournament_id is required" });
    }
    if (!room_id) {
      return res.status(400).json({ message: "room_id is required" });
    }
    if (!player_name) {
      return res.status(400).json({ message: "player_name is required" });
    }
    if (score === undefined || score === null) {
      return res.status(400).json({ message: "score is required" });
    }
    if (typeof score !== "number") {
      return res.status(400).json({ message: "score must be a number" });
    }
    if (score < 0) {
      return res.status(400).json({ message: "score cannot be negative" });
    }

   
    const tournament = await Tournament.findById(tournament_id);


    if (!tournament) {
      return res.status(404).json({ message: "Tournament not found" });
    }

    
    const room = tournament.rooms.find((r) => r.room_id === room_id);

   
    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

   
    const playerAlreadyJoined = room.players.find((p) => p.player_name === player_name);
    if (playerAlreadyJoined) {
      return res.status(400).json({ message: "This player has already joined this room" });
    }

    
    room.players.push({
      player_name: player_name,
      score: score,
    });

   
    const updatedTournament = await tournament.save();

    res.status(200).json({
      message: "Player joined room successfully",
      tournament: updatedTournament,
    });

  } catch (error) {
    res.status(500).json({ message: "Something went wrong", error: error.message });
  }
};


const declareWinner = async (req, res) => {
  try {
    
    const { tournament_id } = req.body;

  
    if (!tournament_id) {
      return res.status(400).json({ message: "tournament_id is required" });
    }

    
    const tournament = await Tournament.findById(tournament_id);

   
    if (!tournament) {
      return res.status(404).json({ message: "Tournament not found" });
    }

    
    let allPlayers = [];

    for (let i = 0; i < tournament.rooms.length; i++) {
      const room = tournament.rooms[i];

      for (let j = 0; j < room.players.length; j++) {
        const player = room.players[j];

       
        allPlayers.push({
          player_name: player.player_name,
          score: player.score,
          room_id: room.room_id,
        });
      }
    }

  
    if (allPlayers.length === 0) {
      return res.status(400).json({ message: "No players found in any room" });
    }


    let winner = allPlayers[0];

    for (let i = 1; i < allPlayers.length; i++) {
      if (allPlayers[i].score > winner.score) {
        winner = allPlayers[i]; 
      }
    }

   
    tournament.winner_name = winner.player_name;
    const updatedTournament = await tournament.save();

    
    res.status(200).json({
      message: "Winner declared successfully",
      winner: {
        player_name: winner.player_name,
        score: winner.score,
        room_id: winner.room_id,
      },
      tournament: updatedTournament,
    });

  } catch (error) {
    res.status(500).json({ message: "Something went wrong", error: error.message });
  }
};


module.exports = {
  createTournament,
  createRoom,
  joinRoom,
  declareWinner,
};
