import { useState } from 'react';
import './App.css';

const MAX_CHARACTERS = 200;
const WARNING_THRESHOLD = 20;

function App() {
  const [message, setMessage] = useState('');

  const charactersTyped = message.length;
  const charactersRemaining = MAX_CHARACTERS - charactersTyped;
  const isLimitReached = charactersTyped === MAX_CHARACTERS;
  const isNearLimit = charactersRemaining < WARNING_THRESHOLD;

  // Keeps the textarea value inside the 200 character limit even when text is pasted.
  const handleMessageChange = (event) => {
    const typedMessage = event.target.value;

    if (typedMessage.length <= MAX_CHARACTERS) {
      setMessage(typedMessage);
      return;
    }

    setMessage(typedMessage.slice(0, MAX_CHARACTERS));
  };

  return (
    <main className="app">
      <section className="counter-card" aria-labelledby="counter-title">
        <div className="card-header">
          <p className="eyebrow">200 characters max</p>
          <h1 id="counter-title">Real-Time Character Counter</h1>
        </div>

        <div className="input-group">
          <label htmlFor="message">Your message</label>
          <textarea
            id="message"
            value={message}
            onChange={handleMessageChange}
            maxLength={MAX_CHARACTERS}
            rows="8"
            placeholder="Type your message here..."
            aria-describedby="character-count character-warning"
          />
        </div>

        <div className="counter-footer">
          <p
            id="character-count"
            className={`character-count ${isNearLimit ? 'near-limit' : ''} ${
              isLimitReached ? 'limit-reached' : ''
            }`}
          >
            {charactersTyped}/{MAX_CHARACTERS} characters
          </p>
          <p className="remaining-count">
            {charactersRemaining} characters remaining
          </p>
        </div>

        {isLimitReached && (
          <p id="character-warning" className="warning-message" role="alert">
            Character limit reached! Further typing is disabled.
          </p>
        )}
      </section>
    </main>
  );
}

export default App;
