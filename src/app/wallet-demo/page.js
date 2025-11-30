'use client';

import React, { useState, useEffect } from 'react';

export default function WalletDemo() {
  const [walletConnected, setWalletConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState('');
  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState([]);
  const [simulationMode, setSimulationMode] = useState(false);
  const [simulationData, setSimulationData] = useState({
    recipient: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
    amount: 0.01
  });
  const [loading, setLoading] = useState(false);

  // Mock wallet data for demo purposes
  const mockWalletData = {
    address: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
    balance: 2.5,
    transactions: [
      {
        signature: '2ZE7R2K9oXfTGhC3A1sF6J8P4N5mQ1w...',
        type: 'Received',
        amount: 0.5,
        from: '9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM',
        timestamp: new Date(Date.now() - 3600000).toISOString(),
        status: 'Confirmed'
      },
      {
        signature: '5FJ8H3K1pXfTGhC3A1sF6J8P4N5mQ1w...',
        type: 'Sent',
        amount: 0.1,
        to: '9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM',
        timestamp: new Date(Date.now() - 7200000).toISOString(),
        status: 'Confirmed'
      },
      {
        signature: '8KL9M4L2qXfTGhC3A1sF6J8P4N5mQ1w...',
        type: 'Received',
        amount: 2.0,
        from: 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v',
        timestamp: new Date(Date.now() - 86400000).toISOString(),
        status: 'Confirmed'
      }
    ]
  };

  useEffect(() => {
    // Check if wallet is already "connected" (for demo purposes)
    const savedConnection = localStorage.getItem('walletDemoConnected');
    if (savedConnection === 'true') {
      connectWallet();
    }
  }, []);

  const connectWallet = async () => {
    setLoading(true);
    
    // Simulate wallet connection delay
    setTimeout(() => {
      setWalletConnected(true);
      setWalletAddress(mockWalletData.address);
      setBalance(mockWalletData.balance);
      setTransactions(mockWalletData.transactions);
      localStorage.setItem('walletDemoConnected', 'true');
      setLoading(false);
    }, 1500);
  };

  const disconnectWallet = () => {
    setWalletConnected(false);
    setWalletAddress('');
    setBalance(0);
    setTransactions([]);
    localStorage.removeItem('walletDemoConnected');
  };

  const simulateTransaction = () => {
    if (!simulationData.recipient || simulationData.amount <= 0) {
      alert('Please enter valid recipient address and amount');
      return;
    }

    setLoading(true);
    
    // Simulate transaction processing
    setTimeout(() => {
      const newTransaction = {
        signature: Math.random().toString(36).substring(2, 15) + '...',
        type: 'Sent',
        amount: simulationData.amount,
        to: simulationData.recipient,
        timestamp: new Date().toISOString(),
        status: 'Confirmed'
      };

      setTransactions([newTransaction, ...transactions]);
      setBalance(balance - simulationData.amount);
      setLoading(false);
      
      alert(`Transaction simulated successfully!\n\nSent ${simulationData.amount} SOL to ${simulationData.recipient.substring(0, 20)}...\n\nNote: This is a simulation - no real SOL was transferred.`);
    }, 2000);
  };

  const formatAddress = (address) => {
    if (!address) return '';
    return `${address.substring(0, 8)}...${address.substring(address.length - 8)}`;
  };

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp).toLocaleString();
  };

  return (
    <div className="container py-5">
      <div className="row mb-4">
        <div className="col-12">
          <h1 className="display-5 fw-bold">🔗 Web3 Wallet Demo</h1>
          <p className="lead">
            Explore Web3 concepts with this read-only Solana wallet demonstration. 
            No real money or transactions required!
          </p>
          
          {/* Safety Notice */}
          <div className="alert alert-warning alert-dismissible fade show" role="alert">
            <strong>⚠️ Safe Demo Notice:</strong> This is a read-only demonstration. 
            No real money will be transferred. Your wallet is completely safe.
            <button type="button" className="btn-close" data-bs-dismiss="alert"></button>
          </div>
        </div>
      </div>

      <div className="row">
        {/* Wallet Connection Panel */}
        <div className="col-lg-6">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">💼 Wallet Connection</h5>
            </div>
            <div className="card-body">
              {!walletConnected ? (
                <div className="text-center py-4">
                  <div className="mb-4">
                    <svg width="80" height="80" viewBox="0 0 24 24" fill="currentColor" className="text-primary">
                      <path d="M21,18V19A2,2 0 0,1 19,21H5A2,2 0 0,1 3,19V18A2,2 0 0,1 5,16H19A2,2 0 0,1 21,18M19,18H5V19H19V18M17,8V5H7V8H17M17,3A2,2 0 0,1 19,5V8A2,2 0 0,1 17,10H7A2,2 0 0,1 5,8V5A2,2 0 0,1 7,3H17M17,12H7A2,2 0 0,0 5,14V15H19V14A2,2 0 0,0 17,12Z"/>
                    </svg>
                  </div>
                  <h5>Connect Your Wallet</h5>
                  <p className="text-muted mb-4">
                    Experience Web3 by connecting a digital wallet. This demo uses mock data for safety.
                  </p>
                  <button 
                    className="btn btn-primary btn-lg"
                    onClick={connectWallet}
                    disabled={loading}
                  >
                    {loading && (
                      <span className="spinner-border spinner-border-sm me-2"></span>
                    )}
                    🔗 Connect Wallet
                  </button>
                </div>
              ) : (
                <div>
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h6>Wallet Connected</h6>
                    <span className="badge bg-success">✓ Connected</span>
                  </div>
                  
                  <div className="mb-3">
                    <label className="form-label fw-bold">Address:</label>
                    <div className="input-group">
                      <input 
                        type="text" 
                        className="form-control" 
                        value={walletAddress} 
                        readOnly
                      />
                      <button 
                        className="btn btn-outline-secondary"
                        onClick={() => navigator.clipboard.writeText(walletAddress)}
                      >
                        📋 Copy
                      </button>
                    </div>
                    <small className="text-muted">This is your public wallet address - safe to share!</small>
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-bold">Balance:</label>
                    <div className="display-6 text-primary">
                      {balance} SOL
                    </div>
                    <small className="text-muted">≈ ${(balance * 150).toFixed(2)} USD (mock rate)</small>
                  </div>

                  <button 
                    className="btn btn-outline-danger"
                    onClick={disconnectWallet}
                  >
                    🚪 Disconnect Wallet
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Transaction Simulation */}
          {walletConnected && (
            <div className="card mt-4">
              <div className="card-header">
                <h5 className="mb-0">🧪 Transaction Simulation</h5>
              </div>
              <div className="card-body">
                <p className="text-muted mb-3">
                  Simulate a transaction to understand how Web3 transfers work (no real money involved).
                </p>
                
                <div className="mb-3">
                  <label className="form-label">Recipient Address:</label>
                  <input 
                    type="text" 
                    className="form-control"
                    value={simulationData.recipient}
                    onChange={(e) => setSimulationData({...simulationData, recipient: e.target.value})}
                    placeholder="Enter wallet address"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Amount (SOL):</label>
                  <input 
                    type="number" 
                    className="form-control"
                    value={simulationData.amount}
                    onChange={(e) => setSimulationData({...simulationData, amount: parseFloat(e.target.value)})}
                    step="0.01"
                    min="0.01"
                    max={balance}
                  />
                  <small className="text-muted">Available: {balance} SOL</small>
                </div>

                <button 
                  className="btn btn-primary w-100"
                  onClick={simulateTransaction}
                  disabled={loading}
                >
                  {loading && (
                    <span className="spinner-border spinner-border-sm me-2"></span>
                  )}
                  🧪 Simulate Transaction
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Transaction History */}
        <div className="col-lg-6">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">📊 Transaction History</h5>
            </div>
            <div className="card-body">
              {!walletConnected ? (
                <div className="text-center py-4 text-muted">
                  <svg width="60" height="60" viewBox="0 0 24 24" fill="currentColor" className="mb-3">
                    <path d="M13,2.03C17.73,2.5 21.5,6.25 21.95,11C22.5,16.5 18.5,21.38 13,21.93V19.93C16.64,19.5 19.5,16.61 19.96,12.97C20.5,8.58 17.39,4.59 13,4.05V2.05L13,2.03M11,2.06V4.06C9.57,4.26 8.22,4.84 7.1,5.74L5.67,4.26C7.19,3 9.05,2.25 11,2.06M4.26,5.67L5.69,7.1C4.8,8.23 4.24,9.58 4.05,11H2.05C2.25,9.04 3,7.19 4.26,5.67M2.06,13H4.06C4.24,14.42 4.81,15.77 5.69,16.9L4.27,18.33C3.03,16.81 2.26,14.96 2.06,13M7.1,18.37C8.23,19.25 9.58,19.82 11,20V22C9.04,21.79 7.18,21 5.67,19.74L7.1,18.37M12,16.5L7.5,12L8.91,10.59L11,12.67V7H13V12.67L15.09,10.59L16.5,12L12,16.5Z"/>
                  </svg>
                  <p>Connect your wallet to see transaction history</p>
                </div>
              ) : (
                <div>
                  {transactions.length === 0 ? (
                    <div className="text-center py-4 text-muted">
                      <p>No transactions found</p>
                    </div>
                  ) : (
                    <div className="transaction-list">
                      {transactions.map((tx, index) => (
                        <div key={index} className="border-bottom pb-3 mb-3">
                          <div className="d-flex justify-content-between align-items-start">
                            <div>
                              <div className="d-flex align-items-center mb-1">
                                <span className={`badge ${tx.type === 'Received' ? 'bg-success' : 'bg-danger'} me-2`}>
                                  {tx.type === 'Received' ? '↓' : '↑'} {tx.type}
                                </span>
                                <span className="badge bg-light text-dark">
                                  {tx.status}
                                </span>
                              </div>
                              <div className="fw-bold">
                                {tx.type === 'Received' ? '+' : '-'}{tx.amount} SOL
                              </div>
                              <div className="text-muted small">
                                {tx.type === 'Received' ? 'From: ' : 'To: '}
                                {formatAddress(tx.from || tx.to)}
                              </div>
                              <div className="text-muted small">
                                {formatTimestamp(tx.timestamp)}
                              </div>
                            </div>
                            <button 
                              className="btn btn-sm btn-outline-secondary"
                              onClick={() => navigator.clipboard.writeText(tx.signature)}
                            >
                              📋
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Web3 Concepts */}
          <div className="card mt-4">
            <div className="card-header">
              <h5 className="mb-0">🎓 Web3 Concepts Explained</h5>
            </div>
            <div className="card-body">
              <div className="concept-item mb-3">
                <h6>🔐 Public & Private Keys</h6>
                <p className="small text-muted">
                  Your wallet has a public address (safe to share) and private keys (keep secret!). 
                  The demo shows only the public address for safety.
                </p>
              </div>

              <div className="concept-item mb-3">
                <h6>⛓️ Blockchain Transactions</h6>
                <p className="small text-muted">
                  Every transaction is recorded on the blockchain. They're public, permanent, 
                  and can't be changed once confirmed.
                </p>
              </div>

              <div className="concept-item mb-3">
                <h6>💰 Digital Ownership</h6>
                <p className="small text-muted">
                  In Web3, you truly own your digital assets. No one can take them without 
                  your private keys - that's the power of decentralization!
                </p>
              </div>

              <div className="concept-item">
                <h6>🌐 Decentralization</h6>
                <p className="small text-muted">
                  Unlike banks that can freeze accounts, blockchain networks run on thousands 
                  of computers worldwide, making them censorship-resistant.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Educational Resources */}
      <div className="row mt-4">
        <div className="col-12">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">📚 Learn More About Web3</h5>
              <div className="row g-4">
                <div className="col-md-4">
                  <div className="text-center">
                    <div className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                         style={{width: '60px', height: '60px'}}>
                      <span style={{fontSize: '24px'}}>🔐</span>
                    </div>
                    <h6>Wallet Security</h6>
                    <p className="small text-muted">
                      Never share your private keys or seed phrase. Use hardware wallets for extra security.
                    </p>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="text-center">
                    <div className="bg-success text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                         style={{width: '60px', height: '60px'}}>
                      <span style={{fontSize: '24px'}}>⚡</span>
                    </div>
                    <h6>Gas Fees</h6>
                    <p className="small text-muted">
                      Transactions require small fees (gas) to process. Solana has very low gas fees.
                    </p>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="text-center">
                    <div className="bg-info text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                         style={{width: '60px', height: '60px'}}>
                      <span style={{fontSize: '24px'}}>🌍</span>
                    </div>
                    <h6>Real-World Use</h6>
                    <p className="small text-muted">
                      Web3 enables digital art ownership, decentralized finance, and verifiable credentials.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
