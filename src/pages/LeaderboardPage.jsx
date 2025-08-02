import React, { useState, useEffect } from 'react';

const ModernQuizLeaderboard = () => {
  // Generate 60 users for the all-time leaderboard
  const generateLeaderboardData = () => {
    const names = [
      "Emma Thompson", "Liam Chen", "Sofia Rodriguez", "Noah Williams", "Olivia Kim",
      "Lucas Garcia", "Ava Patel", "Ethan Johnson", "Isabella Martinez", "Mason Lee",
      "Sophia Anderson", "Alexander Wright", "Mia Davis", "Jackson Brown", "Charlotte Taylor",
      "Benjamin Wilson", "Amelia Moore", "William Turner", "Harper White", "James Scott",
      "Evelyn Adams", "Michael Robinson", "Abigail King", "Daniel Lewis", "Emily Clark",
      "David Hall", "Elizabeth Green", "Joseph Hill", "Victoria Ross", "Samuel Baker",
      "Grace Morgan", "Christopher Allen", "Chloe Nelson", "Andrew Carter", "Zoe Phillips",
      "Nathan Reed", "Lily Cooper", "Ryan Murphy", "Hannah Price", "Dylan Wood",
      "Scarlett Bennett", "Tyler Richardson", "Lucy Stewart", "Austin Collins", "Madison Evans",
      "Brandon Foster", "Nora Gray", "Kevin Powell", "Layla Butler", "Aaron Simpson",
      "Audrey Barnes", "Kyle Henderson", "Claire Watson", "Bryan Hayes", "Bella Coleman",
      "Isaac Perry", "Anna Russell", "Colin Griffin", "Julia Fisher", "Marcus Kelly"
    ];
    
    const users = [];
    for (let i = 1; i <= 60; i++) {
      const isCurrentUser = i === 45;
      const quizzesTaken = Math.floor(Math.random() * 50) + 10;
      const avgScore = Math.floor(Math.random() * 30) + 70; // Scores between 70-100
      users.push({
        name: isCurrentUser ? "You" : names[i - 1],
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${names[i - 1]}`,
        score: avgScore,
        quizzesTaken: quizzesTaken,
        reward: Math.floor((avgScore * quizzesTaken) / 10),
        perfectQuizzes: Math.floor(Math.random() * quizzesTaken)
      });
    }
    // Sort by score and quizzes taken
    return users.sort((a, b) => (b.score * b.quizzesTaken) - (a.score * a.quizzesTaken))
               .map((user, index) => ({ ...user, rank: index + 1 }));
  };

  const leaderboardData = generateLeaderboardData();

  // State
  const [searchTerm, setSearchTerm] = useState('');
  const [displayedCount, setDisplayedCount] = useState(5);

  // Computed values
  const currentData = leaderboardData;
  const filteredData = currentData.filter(user => 
    searchTerm === '' || 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.name.toLowerCase().replace(' ', '').includes(searchTerm.toLowerCase())
  );
  const top3 = filteredData.slice(0, 3).sort((a, b) => a.rank - b.rank);
  const tableData = filteredData.slice(3, displayedCount);

  // No countdown needed for all-time leaderboard

  // Event handlers
  const handleSearch = (value) => {
    setSearchTerm(value);
    setDisplayedCount(5);
  };

  const loadMorePlayers = () => {
    setDisplayedCount(prev => Math.min(prev + 5, filteredData.length));
  };

  const getPodiumIcon = (rank) => {
    const icons = { 1: '🏆', 2: '🥈', 3: '🥉' };
    return icons[rank] || '';
  };

  return (
    <div style={{
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 50%, #0f172a 100%)',
      minHeight: '100vh',
      color: 'white',
      padding: '2rem 1rem'
    }}>
        <br /><br /><br /><br />
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{
            fontSize: '2.5rem',
            fontWeight: '700',
            background: 'linear-gradient(135deg, #60a5fa, #a855f7)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: '0.5rem'
          }}>
            Quiz Leaderboard
          </h1>
          <p style={{ color: '#cbd5e1', fontSize: '1.1rem' }}>
            Compete with players worldwide
          </p>
        </div>

        {/* Podium Section */}
        <div style={{ marginBottom: '3rem' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'end',
            gap: '2rem',
            marginBottom: '2rem',
            flexWrap: 'wrap'
          }}>
            {top3.map((user) => {
              const podiumStyles = {
                1: { order: 2, transform: 'scale(1.1)', borderColor: 'rgba(234, 179, 8, 0.3)', boxShadow: '0 12px 40px rgba(234, 179, 8, 0.2)', height: '320px' },
                2: { order: 1, borderColor: 'rgba(148, 163, 184, 0.3)', boxShadow: '0 8px 32px rgba(148, 163, 184, 0.2)', height: '288px' },
                3: { order: 3, borderColor: 'rgba(217, 119, 6, 0.3)', boxShadow: '0 8px 32px rgba(217, 119, 6, 0.2)', height: '256px' }
              };

              const rankBadgeStyles = {
                1: { background: '#eab308', color: 'black' },
                2: { background: '#94a3b8', color: 'black' },
                3: { background: '#d97706', color: 'white' }
              };

              return (
                <div
                  key={user.rank}
                  style={{
                    background: 'linear-gradient(145deg, rgba(30, 41, 59, 0.9), rgba(15, 23, 42, 0.9))',
                    backdropFilter: 'blur(10px)',
                    borderRadius: '1.5rem',
                    padding: '1.5rem',
                    textAlign: 'center',
                    border: '1px solid rgba(71, 85, 105, 0.5)',
                    minWidth: '200px',
                    transition: 'all 0.3s ease',
                    position: 'relative',
                    cursor: 'pointer',
                    ...podiumStyles[user.rank]
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = `${podiumStyles[user.rank].transform || ''} translateY(-5px) scale(${user.rank === 1 ? '1.12' : '1.02'})`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = podiumStyles[user.rank].transform || '';
                  }}
                >
                  <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>
                    {getPodiumIcon(user.rank)}
                  </div>
                  
                  <div style={{ position: 'relative', display: 'inline-block', marginBottom: '1rem' }}>
                    <img 
                      src={user.avatar} 
                      alt={user.name}
                      style={{
                        width: '5rem',
                        height: '5rem',
                        borderRadius: '50%',
                        border: '4px solid rgba(255, 255, 255, 0.2)',
                        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)'
                      }}
                    />
                    <div style={{
                      position: 'absolute',
                      top: '-8px',
                      right: '-8px',
                      width: '2rem',
                      height: '2rem',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: '700',
                      fontSize: '0.875rem',
                      ...rankBadgeStyles[user.rank]
                    }}>
                      {user.rank}
                    </div>
                  </div>
                  
                  <h3 style={{ fontSize: '1.125rem', fontWeight: '700', marginBottom: '0.5rem' }}>
                    {user.name}
                  </h3>
                  
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    color: '#60a5fa',
                    fontWeight: '600',
                    marginBottom: '0.5rem'
                  }}>
                    <span>⚡</span>
                    <span>{user.score.toLocaleString()}</span>
                  </div>
                  
                  <div style={{ color: '#94a3b8', fontSize: '0.875rem', marginBottom: '1rem' }}>
                    Prize
                  </div>
                  

                </div>
              );
            })}
          </div>
<br /><br /><br />
          {/* Stats Bar */}
          <div style={{
            textAlign: 'center',
            background: 'rgba(30, 41, 59, 0.3)',
            backdropFilter: 'blur(10px)',
            borderRadius: '1rem',
            padding: '1rem',
            border: '1px solid rgba(71, 85, 105, 0.5)',
            color: '#94a3b8'
          }}>
            
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              flexWrap: 'wrap'
            }}>
                
              <span>You earned</span>
              <span>⚡</span>
              <span style={{ color: '#60a5fa', fontWeight: '600' }}>5</span>
              <span>| Your Current Rank:</span>
              <span style={{ color: 'white', fontWeight: '600' }}>45 users</span>
            </div>
          </div>
        </div>

        {/* Search */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
          <input 
            type="text" 
            placeholder="Search players..."
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value)}
            style={{
              maxWidth: '400px',
              width: '100%',
              padding: '0.75rem 1rem',
              background: 'rgba(30, 41, 59, 0.5)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(71, 85, 105, 0.5)',
              borderRadius: '0.75rem',
              color: 'white',
              outline: 'none',
              transition: 'all 0.3s ease'
            }}
            onFocus={(e) => {
              e.target.style.borderColor = 'rgba(37, 99, 235, 0.5)';
              e.target.style.boxShadow = '0 0 0 3px rgba(37, 99, 235, 0.1)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = 'rgba(71, 85, 105, 0.5)';
              e.target.style.boxShadow = 'none';
            }}
          />
        </div>

        {/* Leaderboard Table */}
        <div style={{
          background: 'rgba(30, 41, 59, 0.5)',
          backdropFilter: 'blur(10px)',
          borderRadius: '1.5rem',
          border: '1px solid rgba(71, 85, 105, 0.5)',
          overflow: 'hidden',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)'
        }}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  <th style={{
                    background: 'rgba(15, 23, 42, 0.5)',
                    padding: '1rem 1.5rem',
                    textAlign: 'left',
                    color: '#cbd5e1',
                    fontWeight: '600',
                    borderBottom: '1px solid rgba(71, 85, 105, 0.5)'
                  }}>Rank</th>
                  <th style={{
                    background: 'rgba(15, 23, 42, 0.5)',
                    padding: '1rem 1.5rem',
                    textAlign: 'left',
                    color: '#cbd5e1',
                    fontWeight: '600',
                    borderBottom: '1px solid rgba(71, 85, 105, 0.5)'
                  }}>User name</th>
                  <th style={{
                    background: 'rgba(15, 23, 42, 0.5)',
                    padding: '1rem 1.5rem',
                    textAlign: 'left',
                    color: '#cbd5e1',
                    fontWeight: '600',
                    borderBottom: '1px solid rgba(71, 85, 105, 0.5)'
                  }}>Avg. Score</th>
                  <th style={{
                    background: 'rgba(15, 23, 42, 0.5)',
                    padding: '1rem 1.5rem',
                    textAlign: 'left',
                    color: '#cbd5e1',
                    fontWeight: '600',
                    borderBottom: '1px solid rgba(71, 85, 105, 0.5)'
                  }}>Quizzes Taken</th>
                  <th style={{
                    background: 'rgba(15, 23, 42, 0.5)',
                    padding: '1rem 1.5rem',
                    textAlign: 'left',
                    color: '#cbd5e1',
                    fontWeight: '600',
                    borderBottom: '1px solid rgba(71, 85, 105, 0.5)'
                  }}>Perfect Quizzes</th>
                </tr>
              </thead>
              <tbody>
                {tableData.map((user) => (
                  <tr 
                    key={user.rank}
                    style={{
                      borderBottom: '1px solid rgba(71, 85, 105, 0.3)',
                      cursor: 'pointer',
                      transition: 'background 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(71, 85, 105, 0.3)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'transparent';
                    }}
                  >
                    <td style={{
                      padding: '1rem 1.5rem',
                      color: 'white',
                      fontWeight: '600',
                      fontSize: '1.125rem'
                    }}>
                      {user.rank}
                    </td>
                    <td style={{ padding: '1rem 1.5rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <img 
                          src={user.avatar} 
                          alt={user.name}
                          style={{
                            width: '2.5rem',
                            height: '2.5rem',
                            borderRadius: '50%',
                            border: '2px solid #475569'
                          }}
                        />
                        <div>
                          <div style={{ color: 'white', fontWeight: '600' }}>{user.name}</div>
                          <div style={{ color: '#94a3b8', fontSize: '0.875rem' }}>
                            @{user.name.toLowerCase().replace(' ', '')}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '1rem 1.5rem' }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        color: '#60a5fa',
                        fontWeight: '600'
                      }}>
                        <span>{user.score}%</span>
                      </div>
                    </td>
                    <td style={{ padding: '1rem 1.5rem', color: 'white', fontWeight: '600' }}>
                      {user.quizzesTaken}
                    </td>
                    <td style={{ padding: '1rem 1.5rem' }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        color: '#60a5fa',
                        fontWeight: '600'
                      }}>
                        <span>🎯</span>
                        <span>{user.perfectQuizzes}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Load More */}
        {displayedCount < filteredData.length && (
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <button
              onClick={loadMorePlayers}
              style={{
                padding: '0.75rem 2rem',
                background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
                color: 'white',
                border: 'none',
                borderRadius: '0.75rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'linear-gradient(135deg, #1d4ed8, #6d28d9)';
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 8px 20px rgba(37, 99, 235, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'linear-gradient(135deg, #2563eb, #7c3aed)';
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 12px rgba(37, 99, 235, 0.3)';
              }}
            >
              Load More Players
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ModernQuizLeaderboard;