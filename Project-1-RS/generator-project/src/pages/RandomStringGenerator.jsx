import React, { useState, useCallback, useEffect } from 'react';

function RandomStringGenerator() {
  // 1. useState: This is a memory spot to hold the string. 
  const [randomString, setRandomString] = useState('Click "Generate" to start!');

  // 2. useCallback: This is a "super-function" that is built only once.
  const generateString = useCallback(() => {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    const length = 10;
    
    // Loop 10 times to pick 10 random letters/numbers
    for (let i = 0; i < length; i++) {
      result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    
    // Put the new random code into the memory spot (useState)
    setRandomString(result); 
  }, []); // The empty array [] means "NEVER REBUILD THIS FUNCTION."

  // 3. useEffect: This is a "worker" that runs *after* the component shows up.
  //    We use it to set up an automatic timer.
  useEffect(() => {
    // Start the timer to run the 'generateString' function every 3 seconds (3000ms)
    const intervalId = setInterval(() => {
      generateString();
    }, 3000);

    // IMPORTANT: This cleans up the timer when the component is removed.
    return () => clearInterval(intervalId);

  }, [generateString]); // Tells the worker to watch the 'generateString' function.

  // The part that the user actually sees on the screen (the HTML)
  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px', maxWidth: '400px', margin: '50px auto', textAlign: 'center', fontFamily: 'Arial, sans-serif' }}>
      <h2>Random Code Generator</h2>
      <p>This code changes every 3 seconds automatically.</p>
      
      {/* Display the random code from the memory spot */}
      <h3 style={{ color: 'darkgreen', border: '2px solid lightgray', padding: '15px', letterSpacing: '2px' }}>
        {randomString}
      </h3>

      {/* A button to let the user generate a new code immediately */}
      <button 
        onClick={generateString}
        style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer', marginTop: '15px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '5px' }}
      >
        Generate Now (Manual)
      </button>
      <p style={{ marginTop: '20px', fontSize: '12px' }}>
        *Task Completed: useState, useCallback, useEffect used.
      </p>
    </div>
  );
}

export default RandomStringGenerator;