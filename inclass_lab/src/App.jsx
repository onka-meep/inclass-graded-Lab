import React, { useState } from 'react';
import Header from './components/Header';
import StudentCard from './components/StudentCard';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [studentData] = useState({
    fullName: 'Onkarabetse Motale', 
    studentNumber: '225101016',
    qualification: 'Diploma in B.I.T'
  });


  const [likes, setLikes] = useState(0);

  const handleLike = () => {
    setLikes(likes + 1);
  };

  return (
    <div className="app-container">
      <Header /> 
      <StudentCard // from studentcard component
        fullName={studentData.fullName}
        studentNumber={studentData.studentNumber}
        qualification={studentData.qualification}
        likes={likes}
        handleLike={handleLike}
        
      />
      <Footer />
    </div>
  );
}

export default App;

