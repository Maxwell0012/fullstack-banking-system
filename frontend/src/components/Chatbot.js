import React, { useState } from 'react';
import './Chatbot.css';

function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([{ from: 'bot', text: 'Hi! How can I help you with your JLM Bank account today?' }]);
    const [inputValue, setInputValue] = useState('');

    const toggleChat = () => {
        setIsOpen(!isOpen);
    };

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!inputValue.trim()) return;

        const userMessage = { from: 'user', text: inputValue };
        const botResponse = { from: 'bot', text: getBotResponse(inputValue) };

        setMessages([...messages, userMessage, botResponse]);
        setInputValue('');
    };

    // --- NEW: Function for the complaint button ---
    const handleRegisterComplaint = () => {
        alert('Your complaint has been successfully registered. Our team will get in touch with you shortly.');
        const complaintMessage = { from: 'bot', text: 'Complaint registered. We will contact you soon.' };
        setMessages([...messages, complaintMessage]);
    };

    // --- NEW: Expanded list of responses ---
    const getBotResponse = (message) => {
        const msg = message.toLowerCase();
        
        if (msg.includes("hello") || msg.includes("hi")) return "Hello! Ask me about interest rates, loans, cards, or account balance.";
        if (msg.includes("interest rate")) return "Our savings accounts offer a 5% introductory interest rate!";
        if (msg.includes("transfer limit")) return "The daily transfer limit for online transfers is ₹1,00,000.";
        if (msg.includes("voice command")) return "To use voice commands, log in to your dashboard and click the 'Start Voice Command' button.";
        if (msg.includes("balance") || msg.includes("how much money")) return "To check your account balance, please log in to your dashboard.";
        if (msg.includes("loan")) return "We offer personal, home, and vehicle loans. What type of loan are you interested in?";
        if (msg.includes("card") || msg.includes("debit") || msg.includes("credit")) return "We offer both debit and credit cards with various benefits. You can apply for a new card after logging in.";
        if (msg.includes("forgot password")) return "To reset your password, please click the 'Forgot Password' link on the login page.";
        if (msg.includes("open account") || msg.includes("register")) return "You can open a new account by clicking the 'Register' button on our homepage.";
        if (msg.includes("customer care") || msg.includes("contact")) return "You can reach our customer care 24/7 at 1800-JLM-BANK.";
        if (msg.includes("thank you") || msg.includes("thanks")) return "You're welcome! Is there anything else I can help with?";

        return "I can help with questions about interest rates, loans, cards, or checking your balance.";
    };

    return (
        <div className="chatbot-container">
            {isOpen && (
                <div className="chat-window">
                    <div className="chat-header">
                        <p>JLM Help Bot</p>
                        <button onClick={toggleChat}>-</button>
                    </div>
                    <div className="chat-body">
                        {messages.map((msg, index) => (
                            <div key={index} className={`chat-message ${msg.from}`}>
                                <p>{msg.text}</p>
                            </div>
                        ))}
                    </div>
                    <div className="chat-footer">
                        {/* --- NEW: Complaint Button --- */}
                        <button className="complaint-button" onClick={handleRegisterComplaint}>
                            Register a Complaint
                        </button>
                    </div>
                    <form className="chat-input" onSubmit={handleSendMessage}>
                        <input
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            placeholder="Ask a question..."
                        />
                        <button type="submit">Send</button>
                    </form>
                </div>
            )}
            <button className="chat-toggle-button" onClick={toggleChat}>
                {isOpen ? '✖' : '💬'}
            </button>
        </div>
    );
}

export default Chatbot;