import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const games = [
    { id: 1, name: 'Endless Runner', category: 'Running', icon: '🏃', color: 'from-red-500 to-orange-500', description: 'Jump over obstacles!' },
    { id: 2, name: 'Parkour Master', category: 'Running', icon: '🤸', color: 'from-orange-500 to-yellow-500', description: 'Wall jumps and flips' },
    { id: 3, name: 'Obstacle Course', category: 'Running', icon: '🏋️', color: 'from-yellow-500 to-green-500', description: 'Timing challenges' },
    { id: 4, name: 'Speed Racer', category: 'Driving', icon: '🏎️', color: 'from-green-500 to-teal-500', description: 'High-speed racing' },
    { id: 5, name: 'Drift King', category: 'Driving', icon: '🚗', color: 'from-teal-500 to-cyan-500', description: 'Master the drift' },
    { id: 6, name: 'Traffic Dodger', category: 'Driving', icon: '🚙', color: 'from-cyan-500 to-blue-500', description: 'Avoid traffic' },
    { id: 7, name: 'Platform Hero', category: 'Adventure', icon: '🦸', color: 'from-blue-500 to-indigo-500', description: 'Classic platformer' },
    { id: 8, name: 'Space Shooter', category: 'Adventure', icon: '🚀', color: 'from-indigo-500 to-purple-500', description: 'Shoot asteroids' },
    { id: 9, name: 'Maze Runner', category: 'Adventure', icon: '🧩', color: 'from-purple-500 to-pink-500', description: 'Navigate mazes' },
    { id: 10, name: 'Sky Jumper', category: 'Adventure', icon: '☁️', color: 'from-pink-500 to-rose-500', description: 'Climb to the sky' },
    { id: 11, name: 'Cave Explorer', category: 'Adventure', icon: '⛏️', color: 'from-rose-500 to-red-500', description: 'Underground quest' },
    { id: 12, name: 'Jungle Run', category: 'Running', icon: '🌴', color: 'from-green-600 to-emerald-600', description: 'Wildlife obstacles' },
    { id: 13, name: 'Desert Dash', category: 'Driving', icon: '🏜️', color: 'from-amber-500 to-orange-600', description: 'Sand dune racing' },
    { id: 14, name: 'Mountain Climber', category: 'Adventure', icon: '⛰️', color: 'from-slate-500 to-gray-600', description: 'Vertical challenge' },
    { id: 15, name: 'Ocean Surfer', category: 'Adventure', icon: '🏄', color: 'from-blue-400 to-cyan-400', description: 'Ride the waves' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const playGame = (gameId) => {
    navigate(`/game/${gameId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900">
      {/* Header */}
      <header className="bg-black bg-opacity-50 backdrop-blur-md border-b border-gray-700">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
              <span className="text-2xl">🎮</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Adventure Games Hub</h1>
              <p className="text-sm text-gray-300">Welcome, {user?.username}!</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold transition duration-200"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-2">Choose Your Adventure</h2>
          <p className="text-gray-300">15 exciting games ready to play!</p>
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {games.map((game) => (
            <div
              key={game.id}
              onClick={() => playGame(game.id)}
              className="group cursor-pointer transform hover:scale-105 transition duration-300"
            >
              <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-xl overflow-hidden border border-gray-700 hover:border-gray-500 shadow-xl">
                <div className={`h-32 bg-gradient-to-br ${game.color} flex items-center justify-center`}>
                  <span className="text-6xl group-hover:scale-110 transition duration-300">{game.icon}</span>
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-bold text-white mb-1">{game.name}</h3>
                  <p className="text-xs text-gray-400 mb-2">{game.category}</p>
                  <p className="text-sm text-gray-300">{game.description}</p>
                  {user?.scores?.[game.id] && (
                    <div className="mt-2 text-xs text-yellow-400">
                      High Score: {user.scores[game.id]}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-xl p-6 border border-gray-700">
            <div className="text-center">
              <div className="text-4xl mb-2">🏆</div>
              <div className="text-3xl font-bold text-white">{Object.keys(user?.scores || {}).length}</div>
              <div className="text-gray-300">Games Played</div>
            </div>
          </div>
          <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-xl p-6 border border-gray-700">
            <div className="text-center">
              <div className="text-4xl mb-2">⭐</div>
              <div className="text-3xl font-bold text-white">
                {Object.values(user?.scores || {}).reduce((a, b) => a + b, 0)}
              </div>
              <div className="text-gray-300">Total Score</div>
            </div>
          </div>
          <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-xl p-6 border border-gray-700">
            <div className="text-center">
              <div className="text-4xl mb-2">🎯</div>
              <div className="text-3xl font-bold text-white">
                {Math.max(...Object.values(user?.scores || {}), 0)}
              </div>
              <div className="text-gray-300">Best Score</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
