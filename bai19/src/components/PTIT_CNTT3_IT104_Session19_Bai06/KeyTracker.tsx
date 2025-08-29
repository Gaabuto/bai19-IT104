import React, { useEffect, useState } from 'react'


export default function KeyTracker() {
    const [key, setKey] = useState('');

    useEffect(() => {
    const handle = (event: KeyboardEvent) => {
      setKey(event.key);
    };

    window.addEventListener("keydown", handle);

    return () => {
      window.removeEventListener("keydown", handle);
    };
  }, []);

  return (
    <div style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
    }}>
            {key}
    </div>
  )
}
