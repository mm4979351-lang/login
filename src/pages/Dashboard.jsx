import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { BarChart3, Users, FileText } from 'lucide-react';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1000);
  }, []);

  if (loading) {
    return (
      <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh'}}>
        <div style={{padding: '20px', background: '#f0f0f0', borderRadius: '10px'}}>
          Loading Dashboard...
        </div>
      </div>
    );
  }

  return (
    <div style={{
      padding: '20px',
      maxWidth: '1200px',
      margin: '0 auto'
    }}>
      <header style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '30px',
        paddingBottom: '20px',
        borderBottom: '2px solid #eee'
      }}>
        <div style={{display: 'flex', alignItems: 'center', gap: '20px'}}>
          <div style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: 'bold',
            fontSize: '20px'
          }}>
            {user?.name?.[0] || 'U'}
          </div>
          <div>
            <h1 style={{margin: 0, fontSize: '28px'}}>{user?.name || 'User'}</h1>
            <p style={{margin: '5px 0 0 0', color: '#666'}}>{user?.email || 'user@example.com'}</p>
          </div>
        </div>
        <button onClick={logout} style={{
          background: '#ff4757',
          color: 'white',
          border: 'none',
          padding: '12px 24px',
          borderRadius: '25px',
          cursor: 'pointer',
          fontWeight: '500'
        }}>
          Logout
        </button>
      </header>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '20px',
        marginBottom: '30px'
      }}>
        <div style={{
          background: 'white',
          padding: '25px',
          borderRadius: '12px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          display: 'flex',
          alignItems: 'center',
          gap: '20px'
        }}>
          <div style={{
            width: '60px',
            height: '60px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #2ed573, #1e90ff)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <BarChart3 size={24} style={{color: 'white'}} />
          </div>
          <div>
            <span style={{fontSize: '32px', fontWeight: 'bold', color: '#333', display: 'block'}}>42</span>
            <span style={{color: '#666', fontSize: '14px'}}>Posts</span>
          </div>
        </div>

        <div style={{
          background: 'white',
          padding: '25px',
          borderRadius: '12px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          display: 'flex',
          alignItems: 'center',
          gap: '20px'
        }}>
          <div style={{
            width: '60px',
            height: '60px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #ff6b6b, #ffa726)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Users size={24} style={{color: 'white'}} />
          </div>
          <div>
            <span style={{fontSize: '32px', fontWeight: 'bold', color: '#333', display: 'block'}}>1,567</span>
            <span style={{color: '#666', fontSize: '14px'}}>Followers</span>
          </div>
        </div>

        <div style={{
          background: 'white',
          padding: '25px',
          borderRadius: '12px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          display: 'flex',
          alignItems: 'center',
          gap: '20px'
        }}>
          <div style={{
            width: '60px',
            height: '60px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #00d2d3, #74b9ff)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Users size={24} style={{color: 'white'}} />
          </div>
          <div>
            <span style={{fontSize: '32px', fontWeight: 'bold', color: '#333', display: 'block'}}>234</span>
            <span style={{color: '#666', fontSize: '14px'}}>Following</span>
          </div>
        </div>
      </div>

      <div style={{
        background: 'white',
        padding: '25px',
        borderRadius: '12px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
      }}>
        <h3 style={{marginBottom: '20px', color: '#333'}}>Recent Activity</h3>
        <ul style={{listStyle: 'none', padding: 0}}>
          <li style={{padding: '12px 0', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <span><FileText size={18} style={{marginRight: '10px', verticalAlign: 'middle'}} /> New post published</span>
            <span style={{color: '#666', fontSize: '14px'}}>2 min ago</span>
          </li>
          <li style={{padding: '12px 0', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <span>User followed you</span>
            <span style={{color: '#666', fontSize: '14px'}}>1 hour ago</span>
          </li>
          <li style={{padding: '12px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <span>Comment liked</span>
            <span style={{color: '#666', fontSize: '14px'}}>3 hours ago</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;
