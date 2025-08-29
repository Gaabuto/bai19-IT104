import React, { useEffect, useState, useRef } from 'react'


export default function RenderCounter() {
    const [value, setValue] = useState('');
    const renderCount = useRef(0);
    useEffect(() => {
        renderCount.current++;
    }, [value])

  return (
    <div>
      <h2>Component Render Counter</h2>
      <div>
        <label>Input: </label>
        <input 
          type="text" 
          value={value} 
          onChange={(e) => setValue(e.target.value)} 
        />
      </div>
      <p>Component đã render: {renderCount.current} lần</p>
    </div>
  );
}
