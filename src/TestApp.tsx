import React, { useState } from 'react';

function TestApp() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Simple Test App - React is Working!</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <h2>Counter Test</h2>
        <p>Count: {count}</p>
        <button onClick={() => setCount(count + 1)}>
          Increment
        </button>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h2>Input Test</h2>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type something..."
        />
        <p>You typed: {text}</p>
      </div>

      <div>
        <h2>Form Test</h2>
        <form onSubmit={(e) => {
          e.preventDefault();
          alert('Form submitted with: ' + text);
        }}>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter text for form..."
          />
          <button type="submit">Submit Form</button>
        </form>
      </div>
    </div>
  );
}

export default TestApp;