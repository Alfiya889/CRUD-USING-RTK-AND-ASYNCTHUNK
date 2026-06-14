// import { configureStore } from '@reduxjs/toolkit'
// import { userDetail } from '../features/userDetailSlice'

// export const store = configureStore({
//   reducer: {
//     app:userDetail,
    
//   },
// })

import { configureStore } from '@reduxjs/toolkit';
import userReducer from '../features/userDetailSlice';

export const store = configureStore({
  reducer: {
    app: userReducer,  // ✅ now valid reducer
  },
});