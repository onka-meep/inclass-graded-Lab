import React, { useEffect } from 'react';
function StudentCard({ fullName, studentNumber, qualification, likes, handleLike, profilePic }) {

  useEffect(() => {
    if (likes > 0) {
      console.log('Profile liked.'); //if there is a like it displays that the profile is liked
    }
  }, [likes]); 
  return ( //container to hold the 'card' 
    <div className="card"> 
      <img src={profilePic} alt="Student Profile" className="profile-img" />
      <h2>{fullName}</h2>
      <p>Student Number:{studentNumber}</p>
      <p>Qualification: {qualification}</p>
      
      <div className="likes-section">
        <button onClick={handleLike} className="like-btn">Like Profile</button>
        <p className="likes-count">Likes: {likes}</p>
      </div>
    </div>
  );
}
export default StudentCard;