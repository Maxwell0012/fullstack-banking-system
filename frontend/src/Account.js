import React, { useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

function Account() {
    // State for user and account data
    const [user, setUser] = useState(null);
    const [account, setAccount] = useState(null);
    const { authData } = useAuth();

    // State for various forms and UI toggles
    const [amount, setAmount] = useState('');
    const [toAccountId, setToAccountId] = useState('');
    const [transferAmount, setTransferAmount] = useState('');
    const [isListening, setIsListening] = useState(false);
    const [showDetails, setShowDetails] = useState(false);
    const [showAadhar, setShowAadhar] = useState(false);
    
    // NEW: Enhanced UI states for better UX
    const [isProcessing, setIsProcessing] = useState(false);
    const [lastTransactionTime, setLastTransactionTime] = useState(null);
    const [notification, setNotification] = useState({ message: '', type: '', show: false });

    // Effect to fetch user and account details after login
    useEffect(() => {
        const fetchUserDetails = async () => {
            if (authData && authData.userId) {
                try {
                    const userResponse = await fetch(`http://localhost:8080/api/users/${authData.userId}`, {
                        headers: { 'Authorization': `Basic ${authData.token}` }
                    });
                    if (!userResponse.ok) throw new Error('Could not fetch user details.');
                    const userData = await userResponse.json();
                    setUser(userData);
                    setAccount(userData.account);
                } catch (error) {
                    console.error('Error fetching user details:', error);
                    showNotification('Error loading account details', 'error');
                }
            }
        };
        fetchUserDetails();
    }, [authData]);

    // NEW: Enhanced notification system
    const showNotification = (message, type = 'success') => {
        setNotification({ message, type, show: true });
        setTimeout(() => {
            setNotification({ message: '', type: '', show: false });
        }, 4000);
    };

    // Enhanced transaction handler with better UX feedback
    const handleTransaction = async (type, transactionAmount) => {
        if (!account) return;
        
        // Input validation
        const amount = parseFloat(transactionAmount);
        if (isNaN(amount) || amount <= 0) {
            showNotification('Please enter a valid amount greater than 0', 'error');
            return;
        }
        
        if (type === 'withdraw' && amount > account.balance) {
            showNotification('Insufficient balance for this withdrawal', 'error');
            return;
        }

        setIsProcessing(true);
        try {
            const response = await fetch(`http://localhost:8080/api/accounts/${account.id}/${type}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Basic ${authData.token}` },
                body: JSON.stringify({ amount })
            });
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || `Failed to ${type}`);
            }
            const updatedAccount = await response.json();
            setAccount(updatedAccount);
            setAmount(''); // Clear form
            setLastTransactionTime(new Date());
            showNotification(`₹${amount.toFixed(2)} ${type} successful!`, 'success');
        } catch (error) {
            console.error(`Error during ${type}:`, error);
            showNotification(`Failed to ${type}. ${error.message}`, 'error');
        } finally {
            setIsProcessing(false);
        }
    };

    // Enhanced transfer handler with better validation
    const handleTransfer = async (recipientId, transferAmountValue) => {
        const amount = parseFloat(transferAmountValue);
        const recipientAccountId = parseInt(recipientId, 10);
        
        // Enhanced validation
        if (isNaN(amount) || amount <= 0) {
            showNotification('Please enter a valid transfer amount greater than 0', 'error');
            return;
        }
        
        if (isNaN(recipientAccountId)) {
            showNotification('Please enter a valid recipient account ID', 'error');
            return;
        }
        
        if (recipientAccountId === account.id) {
            showNotification('Cannot transfer to your own account', 'error');
            return;
        }
        
        if (amount > account.balance) {
            showNotification('Insufficient balance for this transfer', 'error');
            return;
        }

        setIsProcessing(true);
        try {
            const response = await fetch('http://localhost:8080/api/transactions/transfer', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Basic ${authData.token}` },
                body: JSON.stringify({ toAccountId: recipientAccountId, amount })
            });
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Transfer failed');
            }
            
            // Refetch details to show updated balance
            const updatedAccountRes = await fetch(`http://localhost:8080/api/users/${authData.userId}`, {
                headers: { 'Authorization': `Basic ${authData.token}` }
            });
            const updatedAccountData = await updatedAccountRes.json();
            setAccount(updatedAccountData.account);
            setToAccountId('');
            setTransferAmount('');
            setLastTransactionTime(new Date());
            showNotification(`₹${amount.toFixed(2)} transferred successfully to Account ${recipientAccountId}!`, 'success');
        } catch (error) {
            console.error('Error during transfer:', error);
            showNotification(`Transfer failed. ${error.message}`, 'error');
        } finally {
            setIsProcessing(false);
        }
    };
    
    // Voice recognition remains the same
    const handleVoiceCommand = () => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            showNotification("Sorry, your browser doesn't support speech recognition", 'error');
            return;
        }
        const recognition = new SpeechRecognition();
        recognition.lang = 'en-US';
        recognition.start();
        setIsListening(true);
        recognition.onresult = (event) => {
            const speechResult = event.results[0][0].transcript.toLowerCase();
            processCommand(speechResult);
        };
        recognition.onspeechend = () => {
            recognition.stop();
            setIsListening(false);
        };
        recognition.onerror = (event) => {
            console.error('Speech recognition error:', event.error);
            setIsListening(false);
            showNotification('Voice recognition failed. Please try again.', 'error');
        };
    };

    // Voice processing remains the same
    const processCommand = (command) => {
        const numberWords = {
            'one': '1', 'two': '2', 'three': '3', 'four': '4', 'five': '5',
            'six': '6', 'seven': '7', 'eight': '8', 'nine': '9', 'ten': '10'
        };

        let processedCommand = command;
        for (const word in numberWords) {
            const regex = new RegExp(`\\b${word}\\b`, 'g');
            processedCommand = processedCommand.replace(regex, numberWords[word]);
        }
        
        const words = processedCommand.split(' ');
        const type = words.find(word => word === 'deposit' || word === 'withdraw' || word === 'transfer');
        const amountWord = words.find(word => !isNaN(parseFloat(word)));

        if (type === 'transfer') {
            const accountIndex = words.indexOf('account');
            const idWord = (accountIndex > -1 && words.length > accountIndex + 1) ? words[accountIndex + 1] : null;

            if (amountWord && idWord && !isNaN(parseInt(idWord, 10))) {
                const transferAmountValue = parseFloat(amountWord);
                const recipientId = parseInt(idWord, 10);
                showNotification(`Processing voice command: Transfer ₹${transferAmountValue} to account ${recipientId}`, 'info');
                handleTransfer(recipientId, transferAmountValue);
            } else {
                showNotification("Could not understand transfer command. Please say: 'transfer 300 to account 7'", 'error');
            }
        } else if (type === 'deposit' || type === 'withdraw') {
            if (amountWord) {
                const transactionAmount = parseFloat(amountWord);
                showNotification(`Processing voice command: ${type} ₹${transactionAmount}`, 'info');
                handleTransaction(type, transactionAmount);
            } else {
                showNotification("Could not understand. Please say: 'deposit 100' or 'withdraw 50'", 'error');
            }
        } else {
            showNotification("Command not recognized. Please say 'deposit', 'withdraw', or 'transfer'", 'error');
        }
    };

    if (!authData || !account || !user) {
        return (
            <div className="container" style={{ textAlign: 'center', padding: '60px 20px' }}>
                <div style={{ fontSize: '1.2em', color: '#667eea' }}>Loading your account...</div>
            </div>
        );
    }

    const maskedAadhar = '**** **** ' + user.idNumber.slice(-4);

    return (
        <div className="container">
            {/* Enhanced Notification System */}
            {notification.show && (
                <div 
                    className={`notification ${notification.type}`}
                    style={{
                        position: 'fixed',
                        top: '20px',
                        right: '20px',
                        zIndex: 1000,
                        padding: '15px 20px',
                        borderRadius: '8px',
                        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                        color: 'white',
                        fontWeight: '600',
                        maxWidth: '400px',
                        backgroundColor: notification.type === 'success' ? '#27ae60' : 
                                       notification.type === 'error' ? '#e74c3c' : '#3498db',
                        animation: 'slideInRight 0.3s ease-out'
                    }}
                >
                    {notification.message}
                </div>
            )}

            <div className="account-details">
                <h2>Your Account Dashboard</h2>
                <p><strong>Welcome back, {user.firstName} {user.lastName}! 👋</strong></p>
                
                {/* Enhanced balance display */}
                <div style={{ 
                    background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)', 
                    padding: '20px', 
                    borderRadius: '12px', 
                    margin: '15px 0',
                    border: '1px solid rgba(102, 126, 234, 0.1)'
                }}>
                    <p style={{ margin: '5px 0', fontSize: '0.9em', color: '#64748b' }}>
                        <strong>Account ID:</strong> {account.id}
                    </p>
                    <p style={{ margin: '10px 0 5px 0', fontSize: '1.8em', fontWeight: 'bold', color: '#2c3e50' }}>
                        ₹{account.balance.toFixed(2)}
                    </p>
                    {lastTransactionTime && (
                        <p style={{ margin: '5px 0', fontSize: '0.8em', color: '#64748b' }}>
                            Last updated: {lastTransactionTime.toLocaleTimeString()}
                        </p>
                    )}
                </div>
                
                <button 
                    onClick={() => setShowDetails(!showDetails)} 
                    style={{
                        width: 'auto', 
                        padding: '10px 20px', 
                        marginTop: '15px',
                        background: showDetails ? 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' : 'transparent',
                        color: showDetails ? 'white' : '#667eea',
                        border: showDetails ? 'none' : '2px solid rgba(102, 126, 234, 0.3)',
                        transition: 'all 0.3s ease'
                    }}
                >
                    {showDetails ? 'Hide Details' : 'Show Profile Details'}
                </button>
            </div>

            {showDetails && (
                <div className="user-details" style={{
                    marginTop: '20px',
                    background: 'white',
                    padding: '20px',
                    borderRadius: '10px',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
                    border: '1px solid #e0e0e0'
                }}>
                    <h3 style={{ color: '#667eea', marginBottom: '15px' }}>Profile Information</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '10px' }}>
                        <p><strong>Address:</strong> {user.address}</p>
                        <p><strong>District:</strong> {user.district}</p>
                        <p><strong>State:</strong> {user.state}</p>
                        <p><strong>Pincode:</strong> {user.pincode}</p>
                        <p><strong>Gender:</strong> {user.gender}</p>
                    </div>
                    <p style={{ marginTop: '15px' }}>
                        <strong>Aadhar/PAN:</strong> {showAadhar ? user.idNumber : maskedAadhar}
                        <button 
                            onClick={() => setShowAadhar(!showAadhar)} 
                            style={{
                                width: 'auto', 
                                padding: '5px 10px', 
                                marginLeft: '10px', 
                                fontSize: '0.8em',
                                background: showAadhar ? '#e74c3c' : '#27ae60',
                                border: 'none',
                                borderRadius: '4px'
                            }}
                        >
                            {showAadhar ? '🙈 Hide' : '👁️ View'}
                        </button>
                    </p>
                </div>
            )}

            <div className="forms-wrapper">
                <div className="form-container">
                    <h2>🎤 Voice Banking</h2>
                    <div style={{ background: '#f8fafc', padding: '15px', borderRadius: '8px', marginBottom: '15px' }}>
                        <p style={{ margin: '5px 0', fontSize: '0.9em', color: '#64748b' }}>Try saying:</p>
                        <p style={{ margin: '5px 0', fontStyle: 'italic', color: '#667eea' }}>"Transfer 100 to account 2"</p>
                        <p style={{ margin: '5px 0', fontStyle: 'italic', color: '#667eea' }}>"Deposit 500"</p>
                        <p style={{ margin: '5px 0', fontStyle: 'italic', color: '#667eea' }}>"Withdraw 200"</p>
                    </div>
                    <button 
                        onClick={handleVoiceCommand} 
                        disabled={isListening || isProcessing}
                        style={{
                            opacity: (isListening || isProcessing) ? 0.7 : 1,
                            background: isListening ? 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' : undefined
                        }}
                    >
                        {isListening ? '🔴 Listening...' : '🎙️ Start Voice Command'}
                    </button>
                </div>

                <div className="form-container">
                    <h2>💰 Quick Transaction</h2>
                    <form onSubmit={(e) => {
                        e.preventDefault();
                        const type = e.nativeEvent.submitter.name;
                        handleTransaction(type, amount);
                    }}>
                        <input 
                            type="number" 
                            value={amount} 
                            onChange={(e) => setAmount(e.target.value)} 
                            placeholder="Enter amount (₹)" 
                            required 
                            min="1"
                            step="0.01"
                            disabled={isProcessing}
                            style={{ opacity: isProcessing ? 0.7 : 1 }}
                        />
                        <div className="button-group">
                           <button 
                               type="submit" 
                               name="deposit" 
                               disabled={isProcessing || !amount}
                               style={{ opacity: (isProcessing || !amount) ? 0.7 : 1 }}
                           >
                               {isProcessing ? '⏳' : '💵'} Deposit
                           </button>
                           <button 
                               type="submit" 
                               name="withdraw" 
                               disabled={isProcessing || !amount}
                               style={{ opacity: (isProcessing || !amount) ? 0.7 : 1 }}
                           >
                               {isProcessing ? '⏳' : '💸'} Withdraw
                           </button>
                        </div>
                    </form>
                </div>

                <div className="form-container">
                    <h2>🔄 Transfer Funds</h2>
                    <form onSubmit={(e) => { 
                        e.preventDefault(); 
                        handleTransfer(toAccountId, transferAmount); 
                    }}>
                        <input 
                            type="number" 
                            value={toAccountId} 
                            onChange={(e) => setToAccountId(e.target.value)} 
                            placeholder="Recipient Account ID" 
                            required 
                            min="1"
                            disabled={isProcessing}
                            style={{ opacity: isProcessing ? 0.7 : 1 }}
                        />
                        <input 
                            type="number" 
                            value={transferAmount} 
                            onChange={(e) => setTransferAmount(e.target.value)} 
                            placeholder="Amount to transfer (₹)" 
                            required 
                            min="1"
                            step="0.01"
                            disabled={isProcessing}
                            style={{ opacity: isProcessing ? 0.7 : 1 }}
                        />
                        <button 
                            type="submit" 
                            disabled={isProcessing || !toAccountId || !transferAmount}
                            style={{ opacity: (isProcessing || !toAccountId || !transferAmount) ? 0.7 : 1 }}
                        >
                            {isProcessing ? '⏳ Processing...' : '🚀 Transfer'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Account;
