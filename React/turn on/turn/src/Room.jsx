import React, { useState } from 'react';
import LightSwitch from './LightSwitch';

function Room() {
  const [isOn, setIsOn] = useState(false);

  const toggleSwitch = () => {
    setIsOn((prevIsOn) => !prevIsOn);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>{isOn ? 'The room is bright' : 'The room is dark'}</h1>
      <LightSwitch isOn={isOn} toggleSwitch={toggleSwitch} />
    </div>
  );
}

export default Room;