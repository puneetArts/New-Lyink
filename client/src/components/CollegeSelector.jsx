// src/components/CollegeSelector.jsx
import React from 'react';
import { colleges } from '../data/colleges';

const CollegeSelector = ({ selectedCollege, onChange }) => {
  return (
    <div>
      <label>Select your college: </label>
      <select value={selectedCollege} onChange={e => onChange(e.target.value)}>
        <option value="">--Select College--</option>
        {colleges.map(college => (
          <option key={college} value={college}>
            {college}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CollegeSelector;
