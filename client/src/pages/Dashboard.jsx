import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CollegeSelector from '../components/CollegeSelector';
import axios from 'axios';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const [selectedCollege, setSelectedCollege] = useState('');
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (!token) {
      navigate('/login');
      return;
    }

    fetch('http://localhost:5000/api/auth/me', {
      method: 'GET',
      headers: {
        Authorization: token,
      },
    })
      .then((res) => {
        if (res.status === 401) {
          localStorage.removeItem('token');
          navigate('/login');
          return null;
        }
        return res.json();
      })
      .then((data) => {
        if (data) setUser(data);
      })
      .catch(() => {
        localStorage.removeItem('token');
        navigate('/login');
      });
  }, [navigate]);

  useEffect(() => {
    if (selectedCollege) {
      axios
        .get(`http://localhost:5000/api/users?college/${selectedCollege}`)
        .then(res => setStudents(res.data))
        .catch(err => console.error(err));
    } else {
      setStudents([]);
    }
  }, [selectedCollege]);

  if (!user) return <p>Loading...</p>;

  return (
    <div style={{ padding: '20px' }}>
      <h1>Welcome, {user.name}!</h1>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>College:</strong> {user.college}</p>

      <hr style={{ margin: '20px 0' }} />

      <CollegeSelector selectedCollege={selectedCollege} onChange={setSelectedCollege} />

      {selectedCollege && (
        <div>
          <h3 style={{ marginTop: '20px' }}>Students from {selectedCollege}</h3>
          {students.length > 0 ? (
            <ul>
              {students.map(student => (
                <li key={student._id}>
                  {student.name} - {student.email}
                </li>
              ))}
            </ul>
          ) : (
            <p>No students found.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
