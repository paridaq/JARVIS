import React, { useEffect, useState } from 'react';

const cardStyle: React.CSSProperties = {
  background: '#fff',
  border: '1px solid #e0e0e0',
  borderRadius: 8,
  padding: 16,
  boxShadow: '0 1px 3px rgba(0,0,0,0.06)'
};

type TokenResponse = {
  accessToken?: string;
  refreshToken?: string;
};

const Home: React.FC = () => {
    const [token, setToken] = useState<TokenResponse | null>(null);

    useEffect(() => {
        tokenrecived();
    }, []);

    const tokenrecived = async () => {
        try {
            const res = await fetch("http://localhost:8080/oauth2/token", {
                credentials: "include",
            });
            if (!res.ok) {
                throw new Error(`Token request failed: ${res.status}`);
            }
            const result: TokenResponse = await res.json();
            console.log(result);
            setToken(result);
        } catch (error) {
            console.log(error);
            setToken(null);
        }
    };
       
  return (
    <div style={{ minHeight: 'calc(100vh - 60px)', paddingBottom: 40 }}>
      <h1 style={{ marginTop: 0 }}>Welcome to J.A.R.V.I.S.</h1>

      <section style={{ marginTop: 20 }}>
        <h2>Quick Actions</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
          <div style={cardStyle}>
            <h3>New Chat</h3>
            <p>Start a conversation with the assistant.</p>
          </div>
          <div style={cardStyle}>
            <h3>Search</h3>
            <p>Search your data and messages quickly.</p>
          </div>
          <div style={cardStyle}>
            <h3>Settings</h3>
            <p>Manage your preferences and account.</p>
          </div>
          <div style={cardStyle}>
            <h3>Integrations</h3>
            <p>Connect external services like Gmail and Google.</p>
          </div>
        </div>
      </section>

      <section style={{ marginTop: 32 }}>
        <h2>Overview</h2>
        <div style={cardStyle}>
          <p>{token?"both accesstoken and refreshtoken recived":"didn't recived the token"}</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
