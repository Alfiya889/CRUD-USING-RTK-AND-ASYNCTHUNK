import React from 'react'
import "./CustomModel.css"
import { useSelector } from 'react-redux';

function CustomModel({id,showPopup,setShowPopup}) {

    const allusers=useSelector((state)=>state.app.users)

    const singleUser=allusers.filter((ele)=>ele.id===id);
  return (
    <div className='modalBackground'>
        <div className="modalContainer"></div>
       <button onClick={()=>setShowPopup(false)}>Close</button>
       <h2>{singleUser[0].name}</h2>
       <h3>{singleUser[0].email}</h3>
       <h4>{singleUser[0].age}</h4>
       <p>{singleUser[0].gender}</p>
      
    </div>
  )
}

export default CustomModel
