import {
  createTournamentApi,
  createRoomApi,
  joinRoomApi,
  declareWinnerApi,
} from "../services/tournamentApi";

const useTournament = () => {
  // CREATE TOURNAMENT
  const createTournament = async ({
    tournamentName,
    creatorName,
    setTournamentName,
    setCreatorName,
    setErrors,
    setMessage,
  }) => {
    let newErrors = {};

    if (!tournamentName.trim()) {
      newErrors.tournamentName = "Tournament name is required";
    }

    if (!creatorName.trim()) {
      newErrors.creatorName = "Creator name is required";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setMessage("");

    try {
      const response = await createTournamentApi({
        tournament_name: tournamentName,
        creator_name: creatorName,
      });

      setMessage(response.data.message);

      setTournamentName("");
      setCreatorName("");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Something went wrong"
      );
    }
  };

  // CREATE ROOM 
  const createRoom = async ({
    tournamentId,
    creatorName,
    roomId,
    setTournamentId,
    setCreatorName,
    setRoomId,
    setErrors,
    setMessage,
  }) => {
    let newErrors = {};

    if (!tournamentId.trim()) {
      newErrors.tournamentId = "Tournament ID is required";
    }

    if (!creatorName.trim()) {
      newErrors.roomCreator = "Creator name is required";
    }

    if (!roomId.trim()) {
      newErrors.roomId = "Room ID is required";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setMessage("");

    try {
      const response = await createRoomApi({
        tournament_id: tournamentId,
        creator_name: creatorName,
        room_id: roomId,
      });

      setMessage(response.data.message);

      setTournamentId("");
      setCreatorName("");
      setRoomId("");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Something went wrong"
      );
    }
  };

  // JOIN ROOM 
  const joinRoom = async ({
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
  }) => {
    let newErrors = {};

    if (!joinTournamentId.trim())
      newErrors.joinTournamentId = "Tournament ID is required";

    if (!joinRoomId.trim())
      newErrors.joinRoomId = "Room ID is required";

    if (!playerName.trim())
      newErrors.playerName = "Player name is required";

    if (!score)
      newErrors.score = "Score is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setMessage("");

    try {
      const response = await joinRoomApi({
        tournament_id: joinTournamentId,
        room_id: joinRoomId,
        player_name: playerName,
        score: Number(score),
      });

      setMessage(response.data.message);

      setJoinTournamentId("");
      setJoinRoomId("");
      setPlayerName("");
      setScore("");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Something went wrong"
      );
    }
  };

  // DECLARE WINNER 
  const declareWinner = async ({
    winnerTournamentId,
    setWinnerTournamentId,
    setWinner,
    setErrors,
    setMessage,
  }) => {
    if (!winnerTournamentId.trim()) {
      setErrors({
        winnerTournamentId: "Tournament ID is required",
      });
      return;
    }

    setErrors({});
    setMessage("");
    setWinner(null);

    try {
      const response = await declareWinnerApi({
        tournament_id: winnerTournamentId,
      });

      setWinner(response.data.winner);
      setMessage(response.data.message);

      setWinnerTournamentId("");
    } catch (error) {
      setWinner(null);

      setMessage(
        error.response?.data?.message || "Something went wrong"
      );
    }
  };

  return {
    createTournament,
    createRoom,
    joinRoom,
    declareWinner,
  };
};

export default useTournament;