import axios from "axios";

const API = "http://localhost:5000/api/tournament";

export const createTournamentApi = (data) =>
  axios.post(`${API}/create`, data);

export const createRoomApi = (data) =>
  axios.post(`${API}/create-room`, data);

export const joinRoomApi = (data) =>
  axios.post(`${API}/join-room`, data);

export const declareWinnerApi = (data) =>
  axios.post(`${API}/declare-winner`, data);