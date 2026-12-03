import React from 'react';

function LightSwitch({ isOn, toggleSwitch }) {
  return (
    <button onClick={toggleSwitch}>
      {isOn ? 'Turn OFF' : 'Turn ON'}
    </button>
  );
}

export default LightSwitch;