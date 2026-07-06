const express = require("express");
const router = express.Router();

// Import all the controller functions
const {
  createTournament,
  createRoom,
  joinRoom,
  declareWinner,
} = require("../controllers/tournamentController");



router.post("/create", createTournament);

router.post("/create-room", createRoom);


router.post("/join-room", joinRoom);


router.post("/declare-winner", declareWinner);


module.exports = router;
