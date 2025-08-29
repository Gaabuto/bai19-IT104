import React, { useState } from 'react';

export default function Form() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const [nameError, setNameError] = useState('');
  const [emailError, setEmailError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameError && !emailError && name && email) {
      alert('Form is valid');
    } else {
      alert('Form is invalid, please check again');
    }
  };

  const checkName = (value: string) => {
    setName(value);
    if (value.length < 2) {
      setNameError('Name must be at least 2 characters');
    } else {
      setNameError('');
    }
  };

  const checkEmail = (value: string) => {
    setEmail(value);
    if (value.length < 2) {
      setEmailError('Email must be at least 2 characters');
    } else if (!value.includes('@gmail.com')) {
      setEmailError('Email must include @gmail.com');
    } else {
      setEmailError('');
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name: </label>
          <input 
            type="text"
            value={name}
            onChange={(e) => checkName(e.target.value)}
          />
          <p style={{ color: 'red' }}>{nameError}</p>
        </div>
        <div>
          <label>Email: </label>
          <input 
            type="text"
            value={email}
            onChange={(e) => checkEmail(e.target.value)}
          />
          <p style={{ color: 'red' }}>{emailError}</p>
        </div>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
