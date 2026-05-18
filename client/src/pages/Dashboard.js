import React, {
  useEffect,
  useState
} from 'react';

import axios from 'axios';

function Dashboard() {

  const [records, setRecords] = useState([]);

  const [formData, setFormData] = useState({
    calories: '',
    water: '',
    bmi: ''
  });

  const fetchRecords = async () => {

    try {

      const res = await axios.get(
        'http://localhost:5000/api/records'
      );

      setRecords(res.data);

    } catch (error) {

      console.log(error);
    }
  };

  useEffect(() => {

    fetchRecords();

  }, []);

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        'http://localhost:5000/api/records',
        formData
      );

      alert('Record Added');

      fetchRecords();

    } catch (error) {

      alert('Error Adding Record');
    }
  };

  return (

    <div className="container">

      <h2>Health Tracker Dashboard</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="number"
          name="calories"
          placeholder="Calories"
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="water"
          placeholder="Water Intake"
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="bmi"
          placeholder="BMI"
          onChange={handleChange}
          required
        />

        <button type="submit">
          Add Record
        </button>

      </form>

      <h3>Health Records</h3>

      {
        records.map((record) => (

          <div key={record._id}>

            <p>
              Calories: {record.calories}
            </p>

            <p>
              Water Intake: {record.water}L
            </p>

            <p>
              BMI: {record.bmi}
            </p>

            <hr />

          </div>
        ))
      }

    </div>
  );
}

export default Dashboard;