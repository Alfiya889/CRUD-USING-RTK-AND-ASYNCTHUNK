// import React, { useEffect, useState } from 'react';
// import { useSelector } from 'react-redux';
// import { useParams } from 'react-router-dom';

// function Update() {
//   const { id } = useParams();

//   const [updateData, setUpdateData] = useState([]);

//   const { users, loading } = useSelector((state) => state.app);

//   useEffect(() => {
//     if (id && users.length > 0) {
//       const singleUser = users.filter((ele) => ele.id === id);
//       setUpdateData(singleUser);
//     }
//   }, [id, users]);

//   return (
//     <div>
//       <h2 className="text-center">Edit the data</h2>

//       <form className="w-50 mx-auto my-5">

//         {/* Name */}
//         <div className="mb-3">
//           <label className="form-label">Name</label>
//           <input
//             type="text"
//             name="name"
//             value={updateData[0]?.name || ""}
//             className="form-control"
//           />
//         </div>

//         {/* Email */}
//         <div className="mb-3">
//           <label className="form-label">Email</label>
//           <input
//             type="email"
//             name="email"
//             value={updateData[0]?.email || ""}
//             className="form-control"
//           />
//         </div>

//         {/* Age */}
//         <div className="mb-3">
//           <label className="form-label">Age</label>
//           <input
//             type="text"
//             name="age"
//             value={updateData[0]?.age || ""}
//             className="form-control"
//           />
//         </div>

//         {/* Gender */}
//         <div className="mb-3">
//           <input
//             className="form-check-input"
//             type="radio"
//             name="gender"
//             value="Male"
//             checked={updateData[0]?.gender === "Male"}
//           />
//           <label className="form-check-label">Male</label>
//         </div>

//         <div className="mb-3">
//           <input
//             className="form-check-input"
//             type="radio"
//             name="gender"
//             value="Female"
//             checked={updateData[0]?.gender === "Female"}
//           />
//           <label className="form-check-label">Female</label>
//         </div>

//         <button type="submit" className="btn btn-primary">
//           Submit
//         </button>

//       </form>
//     </div>
//   );
// }

// export default Update;

import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {  useParams } from 'react-router-dom';
import { updateUser } from '../features/userDetailSlice';
import { useNavigate } from "react-router-dom";

function Update() {
  const { id } = useParams();

  const dispatch=useDispatch();
  const navigate = useNavigate();

  // ✅ use object instead of array (cleaner)
  const [updateData, setUpdateData] = useState({});

  const { users, loading } = useSelector((state) => state.app);

  // ✅ get single user
  useEffect(() => {
    if (id && users.length > 0) {
      const singleUser = users.find((ele) => ele.id === id);
      if (singleUser) {
        setUpdateData(singleUser);
      }
    }
  }, [id, users]);

  // ✅ handle input change
  const handleChange = (e) => {
    setUpdateData({
      ...updateData,
      [e.target.name]: e.target.value,
    });
  };
  
  // ✅ handle submit (for now console)
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Updated Data:", updateData);
    dispatch(updateUser(updateData))
    navigate('/read')
  };

  if (loading) {
    return <h2 className="text-center">Loading...</h2>;
  }

  return (
    <div>
      <h2 className="text-center">Edit the data</h2>

      <form className="w-50 mx-auto my-5" onSubmit={handleSubmit}>

        {/* Name */}
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            type="text"
            name="name"
            value={updateData.name || ""}
            onChange={handleChange}
            className="form-control"
          />
        </div>

        {/* Email */}
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            name="email"
            value={updateData.email || ""}
            onChange={handleChange}
            className="form-control"
          />
        </div>

        {/* Age */}
        <div className="mb-3">
          <label className="form-label">Age</label>
          <input
            type="text"
            name="age"
            value={updateData.age || ""}
            onChange={handleChange}
            className="form-control"
          />
        </div>

        {/* Gender */}
        <div className="mb-3">
          <input
            className="form-check-input"
            type="radio"
            name="gender"
            value="Male"
            checked={updateData.gender === "Male"}
            onChange={handleChange}
          />
          <label className="form-check-label"> Male </label>
        </div>

        <div className="mb-3">
          <input
            className="form-check-input"
            type="radio"
            name="gender"
            value="Female"
            checked={updateData.gender === "Female"}
            onChange={handleChange}
          />
          <label className="form-check-label"> Female </label>
        </div>

        <button type="submit" className="btn btn-primary">
          Update
        </button>

      </form>
    </div>
  );
}

export default Update;