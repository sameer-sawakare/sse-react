import { useEffect, useState } from 'react';
import './App.css';

function App() {
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState([]);

    useEffect(() => {
        const source = new EventSource('http://localhost:4000/events');
        source.onmessage = (e) => {
            setMessages((prev) => [e.data, ...prev]);
        };

        source.onerror = () => {
            console.error('EventSource failed');
        };

        return () => source.close();
    }, []);

    const sendMessage = async () => {
        await fetch('http://localhost:4000/send', {
            method: 'POST',
            headers: { 'Content-type': 'application/json' },
            body: JSON.stringify({ message: input }),
        });
        setInput('');
    };

    return (
        <div style={{ padding: 20 }}>
            <h1>🔴 SSE Demo</h1>
            <input value={input} onChange={(e) => setInput(e.target.value)} />
            <button onClick={sendMessage}>Send</button>

            <ul>
                {messages.map((msg, i) => (
                    <li key={i}>{msg}</li>
                ))}
            </ul>
        </div>
    );
}

export default App;
