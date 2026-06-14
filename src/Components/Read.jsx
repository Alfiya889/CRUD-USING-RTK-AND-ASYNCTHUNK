

import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { deleteUser, showUser } from '../features/userDetailSlice';
import CustomModel from './CustomModel';
import { Link } from 'react-router-dom';

function Read() {
  const dispatch = useDispatch();

  const [id, setId] = useState();
  const [showPopup, setShowPopup] = useState(false);
  const [radioData, setRadioData] = useState(""); // "" = All

  const { users, loading, searchData } = useSelector((state) => state.app);

  useEffect(() => {
    dispatch(showUser());
  }, [dispatch]);

  if (loading) {
    return <h2 className="text-center">Loading...</h2>;
  }

  return (
    <div>
      {/* Modal */}
      {showPopup && (
        <CustomModel
          id={id}
          showPopup={showPopup}
          setShowPopup={setShowPopup}
        />
      )}

      <h2 className="text-center">All Data</h2>

      {/* 🔥 Gender Filter */}
      <div className="text-center mb-3">

        {/* All */}
        <input
          className="form-check-input"
          type="radio"
          name="gender"
          checked={radioData === ""}
          onChange={() => setRadioData("")}
        />
        <label className="form-check-label me-3">All</label>

        {/* Male */}
        <input
          className="form-check-input"
          type="radio"
          name="gender"
          value="Male"
          checked={radioData === "Male"}
          onChange={(e) => setRadioData(e.target.value)}
        />
        <label className="form-check-label me-3">Male</label>

        {/* Female */}
        <input
          className="form-check-input"
          type="radio"
          name="gender"
          value="Female"
          checked={radioData === "Female"}
          onChange={(e) => setRadioData(e.target.value)}
        />
        <label className="form-check-label">Female</label>
      </div>

      {/* Cards */}
      <div className="d-flex justify-content-center flex-wrap mt-4 gap-3">

        {users &&
          users
            // ✅ Search filter
            .filter((ele) =>
              (ele.name || "")
                .toLowerCase()
                .includes((searchData || "").toLowerCase())
            )

            // ✅ Gender filter
            .filter((ele) => {
              if (!radioData) return true; // All
              return ele.gender === radioData;
            })

            .map((ele) => (
              <div
                className="card"
                style={{ width: "18rem" }}
                key={ele.id}
              >
                <div className="card-body">
                  <h5 className="card-title">{ele.name}</h5>

                  <h6 className="card-subtitle mb-2 text-body-secondary">
                    {ele.email}
                  </h6>

                  <p>Age: {ele.age}</p>
                  <p>Gender: {ele.gender}</p>

                  {/* View */}
                  <button
                    className="card-link"
                    onClick={() => {
                      setId(ele.id);
                      setShowPopup(true);
                    }}
                  >
                    View
                  </button>

                  {/* Edit */}
                  <Link to={`/edit/${ele.id}`} className="card-link">
                    Edit
                  </Link>

                  {/* Delete */}
                  <button
                    className="card-link"
                    onClick={() => dispatch(deleteUser(ele.id))}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}

      </div>
    </div>
  );
}

export default Read;