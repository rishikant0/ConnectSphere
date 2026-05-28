import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentRoomId: null,
  participants: [],
  isMuted: false,
  isCameraOff: false,
  isScreenSharing: false,
};

const roomSlice = createSlice({
  name: 'room',
  initialState,
  reducers: {
    setRoom: (state, action) => {
      state.currentRoomId = action.payload;
    },
    setParticipants: (state, action) => {
      state.participants = action.payload;
    },
    toggleMute: (state) => {
      state.isMuted = !state.isMuted;
    },
    toggleCamera: (state) => {
      state.isCameraOff = !state.isCameraOff;
    },
    setScreenSharing: (state, action) => {
      state.isScreenSharing = action.payload;
    },
  },
});

export const { setRoom, setParticipants, toggleMute, toggleCamera, setScreenSharing } = roomSlice.actions;
export default roomSlice.reducer;
