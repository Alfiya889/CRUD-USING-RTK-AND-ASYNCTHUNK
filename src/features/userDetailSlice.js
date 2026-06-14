import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// ✅ Create Action
export const createUser = createAsyncThunk(
  "createUser",
  async (data, { rejectWithValue }) => {
    const response = await fetch(
      "https://69e86f7755d62f34797903ab.mockapi.io/Crud",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      }
    );

    try {
      const result = await response.json();
      return result;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

// ✅ Update Action
export const updateUser = createAsyncThunk(
  "updateUser",
  async (data, { rejectWithValue }) => {
    console.log("updated data",data)
    const response = await fetch(
      `https://69e86f7755d62f34797903ab.mockapi.io/Crud/${data.id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      }
    );

    try {
      const result = await response.json();
      return result;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

//read action
  export const showUser=createAsyncThunk("showUser",async (args, { rejectWithValue })=>{

    const response= await fetch("https://69e86f7755d62f34797903ab.mockapi.io/Crud");

    try{
       const result=await response.json();
       return result;
    }catch(error){
        return rejectWithValue(error);

    }

 })

 //delete action
  export const deleteUser=createAsyncThunk("deleteUser",async (id, { rejectWithValue })=>{

    const response= await fetch(`https://69e86f7755d62f34797903ab.mockapi.io/Crud/${id}`,{method:"DELETE"});

    try{
       const result=await response.json();
       return result;
    }catch(error){
        return rejectWithValue(error);

    }

 })


// ✅ Slice
export const userDetail = createSlice({
  name: "userDetail",

  initialState: {
    users: [],
    loading: false,
    error: null,
    searchData:"",
  },

  reducers:{
    searchUser:(state,action)=>{
        state.searchData=action.payload;
    }
  },

  extraReducers: (builder) => {
    builder
      .addCase(createUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(createUser.fulfilled, (state, action) => {
        state.loading = false;
        state.users.push(action.payload);
      })
      .addCase(createUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(showUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(showUser.fulfilled, (state, action) => {
        state.loading = false;
        state.users=action.payload;
      })
      .addCase(showUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(deleteUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.loading = false;

        const{id}=action.payload;
        if(id){
            console.log(id)
            state.users=state.users.filter((ele)=>ele.id!==id);
        }
        console.log("delete action",action.payload);
        
      })
      .addCase(deleteUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;

       
      })
    
      .addCase(updateUser.pending, (state) => {
        state.loading = true;
      })
         .addCase(updateUser.fulfilled, (state, action) => {
          state.loading = false;

          state.users = state.users.map((ele) =>
          ele.id === action.payload.id ? action.payload : ele
         );
        })
      .addCase(updateUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
  },
});

export default userDetail.reducer;

export const {searchUser}=userDetail.actions;