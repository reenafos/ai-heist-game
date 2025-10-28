"use client";

import React, { useState, useEffect } from 'react';
import { Users, Zap, Globe, Brain, Lock, Trophy, Home, Clock, Star, Target } from 'lucide-react';

const AIHeistPartyGame = () => {
  const [gameState, setGameState] = useState('setup');
  const [teamName, setTeamName] = useState('');
  const [currentMission, setCurrentMission] = useState(0);
  const [score, setScore] = useState(0);
  const [missionScores, setMissionScores] = useState([0, 0, 0, 0]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [glitch, setGlitch] = useState(false);
  const [missionStartTime, setMissionStartTime] = useState(null);
  const [timeBonus, setTimeBonus] = useState(0);

  const missions = [
    {
      id: 1,
      title: "CODE BREAKER RELAY",
      subtitle: "4 Challenges • 4 Team Members",
      icon: Brain,
      color: "cyan",
      description: "Each team member solves ONE challenge. Work together!",
      timeLimit: 240,
      questions: [
        {
          q: "Math: What is 15 × 8?",
          options: ["120", "115", "125", "130"],
          correct: 0,
          member: "Player 1"
        },
        {
          q: "Logic: If all Bloops are Razzies and all Razzies are Lazzies, are all Bloops Lazzies?",
          options: ["Yes", "No", "Maybe", "Not enough info"],
          correct: 0,
          member: "Player 2"
        },
        {
          q: "Pattern: What comes next? 🔴 🔵 🔴 🔵 🔴 ___",
          options: ["🔴", "🔵", "🟡", "🟢"],
          correct: 1,
          member: "Player 3"
        },
        {
          q: "Riddle: I speak without a mouth and hear without ears. What am I?",
          options: ["Echo", "Shadow", "Mirror", "Wind"],
          correct: 0,
          member: "Player 4"
        }
      ]
    },
    {
      id: 2,
      title: "CULTURAL CIPHER",
      subtitle: "Southeast Asia Edition",
      icon: Globe,
      color: "magenta",
      description: "Test your knowledge of Filipino, Japanese & Indonesian culture!",
      timeLimit: 240,
      questions: [
        {
          q: "🇵🇭 What is the main ingredient in Filipino 'Adobo'?",
          options: ["Chicken or Pork", "Fish", "Vegetables", "Noodles"],
          correct: 0,
          culture: "Filipino"
        },
        {
          q: "🇯🇵 What does 'Arigatou' mean in Japanese?",
          options: ["Hello", "Thank you", "Goodbye", "Sorry"],
          correct: 1,
          culture: "Japanese"
        },
        {
          q: "🇮🇩 Which Indonesian island is famous for Komodo dragons?",
          options: ["Bali", "Java", "Komodo Island", "Sumatra"],
          correct: 2,
          culture: "Indonesian"
        },
        {
          q: "🌏 Which of these is a traditional Christmas celebration in the Philippines?",
          options: ["Simbang Gabi", "Hanami", "Galungan", "Diwali"],
          correct: 0,
          culture: "Filipino"
        }
      ]
    },
    {
      id: 3,
      title: "SPEED STACK CHALLENGE",
      subtitle: "Fast Thinking Required",
      icon: Zap,
      color: "yellow",
      description: "Quick-fire questions! Speed matters!",
      timeLimit: 180,
      questions: [
        {
          q: "Unscramble: TASHICRMS",
          options: ["CHRISTMAS", "BIRTHDAY", "HALLOWEEN", "NEWYEAR"],
          correct: 0
        },
        {
          q: "Quick Math: 100 - 37 + 12 = ?",
          options: ["75", "65", "85", "95"],
          correct: 0
        },
        {
          q: "Which one is different? 🎄 🎁 🎅 🌴",
          options: ["🎄", "🎁", "🎅", "🌴"],
          correct: 3
        },
        {
          q: "How many days until January 1, 2026? (from Dec 25, 2025)",
          options: ["5 days", "6 days", "7 days", "8 days"],
          correct: 2
        }
      ]
    },
    {
      id: 4,
      title: "THE VAULT",
      subtitle: "Final Heist • All Hands On Deck",
      icon: Lock,
      color: "green",
      description: "Everyone must contribute to crack the vault!",
      timeLimit: 240,
      questions: [
        {
          q: "Vault Code Part 1: What year was AI invented? (Take the last 2 digits)",
          options: ["56 (1956)", "50 (1950)", "60 (1960)", "45 (1945)"],
          correct: 0,
          hint: "Remember: 19__"
        },
        {
          q: "Vault Code Part 2: How many continents are there?",
          options: ["5", "6", "7", "8"],
          correct: 2,
          hint: "Think geography"
        },
        {
          q: "Vault Code Part 3: What is 3² (3 squared)?",
          options: ["6", "9", "12", "15"],
          correct: 1,
          hint: "Basic math"
        },
        {
          q: "Final Question: Combine the answers (56-7-9). What do you get?",
          options: ["56-7-9 ✓", "50-6-12", "60-8-6", "56-6-9"],
          correct: 0,
          hint: "Use your previous answers!"
        }
      ]
    }
  ];

  const triggerGlitch = () => {
    setGlitch(true);
    setTimeout(() => setGlitch(false), 300);
  };

  const startGame = () => {
    if (teamName.trim()) {
      triggerGlitch();
      setTimeout(() => {
        setGameState('briefing');
      }, 300);
    }
  };

  const startMission = (missionIndex) => {
    triggerGlitch();
    setTimeout(() => {
      setGameState('mission');
      setCurrentMission(missionIndex);
      setCurrentQuestion(0);
      setAnswers({});
      setMissionStartTime(Date.now());
    }, 300);
  };

  const handleAnswer = (questionIndex, answerIndex) => {
    const mission = missions[currentMission];
    const question = mission.questions[questionIndex];
    const isCorrect = answerIndex === question.correct;
    
    const newAnswers = { ...answers, [questionIndex]: { answerIndex, isCorrect } };
    setAnswers(newAnswers);

    if (isCorrect) {
      const basePoints = 250;
      const newMissionScores = [...missionScores];
      newMissionScores[currentMission] += basePoints;
      setMissionScores(newMissionScores);
      setScore(score + basePoints);
    }

    if (questionIndex < mission.questions.length - 1) {
      setTimeout(() => setCurrentQuestion(questionIndex + 1), 500);
    } else {
      const timeTaken = (Date.now() - missionStartTime) / 1000;
      const timeLeft = mission.timeLimit - timeTaken;
      const bonus = Math.max(0, Math.floor(timeLeft * 10));
      setTimeBonus(bonus);
      setScore(score + bonus);
      
      const newMissionScores = [...missionScores];
      newMissionScores[currentMission] += bonus;
      setMissionScores(newMissionScores);

      setTimeout(() => {
        triggerGlitch();
        setTimeout(() => {
          if (currentMission < missions.length - 1) {
            setCurrentMission(currentMission + 1);
            setGameState('briefing');
          } else {
            setGameState('complete');
          }
        }, 300);
      }, 1500);
    }
  };

  const returnToLobby = () => {
    triggerGlitch();
    setTimeout(() => {
      setGameState('setup');
      setTeamName('');
      setCurrentMission(0);
      setScore(0);
      setMissionScores([0, 0, 0, 0]);
      setCurrentQuestion(0);
      setAnswers({});
      setTimeBonus(0);
    }, 300);
  };

  if (gameState === 'setup') {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500 rounded-full filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-magenta-500 rounded-full filter blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        </div>
        
        <div className="relative z-10 text-center max-w-2xl w-full">
          <div className="mb-8 animate-bounce">
            <Zap className="w-24 h-24 mx-auto text-cyan-400" strokeWidth={1.5} />
          </div>
          
          <h1 className="text-7xl font-bold mb-4 text-cyan-400" style={{textShadow: '0 0 10px #06b6d4, 0 0 20px #06b6d4, 0 0 30px #06b6d4'}}>
            AI HEIST
          </h1>
          <p className="text-2xl text-magenta-400 mb-2 tracking-widest">GLOBAL SYNDICATE</p>
          
          <div className="h-1 w-64 mx-auto bg-gradient-to-r from-transparent via-cyan-400 to-transparent mb-8"></div>
          
          <div className="bg-gray-900/80 border border-cyan-500/50 rounded-lg p-8 mb-8 backdrop-blur">
            <Users className="w-12 h-12 mx-auto mb-4 text-cyan-400" />
            <h2 className="text-2xl text-cyan-300 mb-4">TEAM REGISTRATION</h2>
            <p className="text-gray-400 mb-6">6 Teams • 4 Members Each • 20 Minutes</p>
            
            <input
              type="text"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              placeholder="Enter Team Name..."
              className="w-full bg-black border-2 border-cyan-500/50 text-white px-6 py-4 rounded-lg text-xl focus:border-cyan-400 focus:outline-none mb-4"
              maxLength={20}
              autoComplete="off"
            />
            
            <button
              onClick={startGame}
              disabled={!teamName.trim()}
              className={`w-full text-xl font-bold px-8 py-4 rounded-lg transition-all transform ${
                teamName.trim()
                  ? 'bg-gradient-to-r from-cyan-500 to-magenta-500 text-black hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/50'
                  : 'bg-gray-700 text-gray-500 cursor-not-allowed'
              }`}
            >
              BEGIN HEIST
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {missions.map((mission, idx) => {
              const MIcon = mission.icon;
              return (
                <div key={idx} className="bg-gray-900/50 border border-gray-700 p-4 rounded-lg">
                  <MIcon className={`w-8 h-8 mx-auto mb-2 text-${mission.color}-400`} />
                  <div className="text-gray-400 text-xs">MISSION {idx + 1}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (gameState === 'briefing') {
    const mission = missions[currentMission];
    const MissionIcon = mission.icon;
    
    return (
      <div className="min-h-screen bg-black text-white p-8 flex items-center justify-center">
        <div className="max-w-3xl w-full">
          <div className="text-center mb-8">
            <div className="inline-block bg-gray-900 border-2 border-cyan-500 rounded-full px-6 py-2 mb-4">
              <span className="text-cyan-400 font-mono">TEAM: {teamName}</span>
              <span className="mx-4 text-gray-600">|</span>
              <span className="text-magenta-400 font-mono">SCORE: {score}</span>
            </div>
          </div>

          <div className={`border-4 border-${mission.color}-500 bg-gray-900/80 rounded-lg p-12 backdrop-blur text-center`}>
            <MissionIcon className={`w-24 h-24 mx-auto mb-6 text-${mission.color}-400 animate-pulse`} />
            
            <div className="mb-4">
              <div className="text-sm text-gray-400 mb-2">MISSION {mission.id} OF 4</div>
              <h2 className={`text-5xl font-bold text-${mission.color}-400 mb-2`}>{mission.title}</h2>
              <p className="text-xl text-gray-300">{mission.subtitle}</p>
            </div>

            <div className={`h-1 w-48 mx-auto bg-gradient-to-r from-transparent via-${mission.color}-400 to-transparent mb-6`}></div>

            <p className="text-lg text-gray-300 mb-8">{mission.description}</p>

            <div className="flex items-center justify-center gap-4 mb-8 text-yellow-400">
              <Clock className="w-6 h-6" />
              <span className="text-xl font-bold">Time Limit: {mission.timeLimit}s</span>
            </div>

            <button
              onClick={() => startMission(currentMission)}
              className={`bg-gradient-to-r from-${mission.color}-500 to-cyan-500 text-black font-bold text-2xl px-16 py-6 rounded-lg hover:scale-105 transition-all shadow-2xl`}
            >
              START MISSION
            </button>
          </div>

          {currentMission > 0 && (
            <div className="mt-8 text-center">
              <div className="text-gray-400 mb-2">PROGRESS</div>
              <div className="flex gap-2 justify-center">
                {missions.map((_, idx) => (
                  <div
                    key={idx}
                    className={`h-2 w-16 rounded-full ${
                      idx < currentMission ? 'bg-green-500' : idx === currentMission ? 'bg-cyan-500' : 'bg-gray-700'
                    }`}
                  ></div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (gameState === 'mission') {
    const mission = missions[currentMission];
    const question = mission.questions[currentQuestion];
    const answered = answers[currentQuestion];

    return (
      <div className={`min-h-screen bg-black text-white p-8 transition-all ${glitch ? 'opacity-50' : ''}`}>
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <div className="flex gap-4">
              <div className="bg-gray-900 border border-cyan-500/50 px-4 py-2 rounded-lg">
                <span className="text-gray-400 text-sm">TEAM: </span>
                <span className="text-cyan-400 font-bold">{teamName}</span>
              </div>
              <div className="bg-gray-900 border border-magenta-500/50 px-4 py-2 rounded-lg">
                <span className="text-gray-400 text-sm">SCORE: </span>
                <span className="text-magenta-400 font-bold">{score}</span>
              </div>
            </div>
            <div className="text-yellow-400 font-mono text-xl">
              Q {currentQuestion + 1}/{mission.questions.length}
            </div>
          </div>

          <div className="border-2 border-cyan-500 bg-gray-900/50 rounded-lg p-8 backdrop-blur mb-8">
            <div className="flex items-center gap-4 mb-6">
              <mission.icon className={`w-10 h-10 text-${mission.color}-400`} />
              <div>
                <h3 className={`text-2xl font-bold text-${mission.color}-400`}>{mission.title}</h3>
                {question.member && (
                  <p className="text-gray-400 text-sm">{question.member}'s Turn</p>
                )}
                {question.culture && (
                  <p className="text-gray-400 text-sm">🌏 {question.culture} Culture</p>
                )}
              </div>
            </div>

            <div className={`h-1 w-full bg-gradient-to-r from-${mission.color}-500 to-magenta-500 mb-8 rounded`}></div>

            <div className="mb-8">
              <p className="text-3xl text-white mb-4 leading-relaxed">{question.q}</p>
              {question.hint && (
                <p className="text-yellow-400 text-sm italic border-l-2 border-yellow-400 pl-4">
                  💡 Hint: {question.hint}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {question.options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => !answered && handleAnswer(currentQuestion, idx)}
                  disabled={answered}
                  className={`p-6 rounded-lg font-semibold text-lg transition-all transform ${
                    answered
                      ? idx === question.correct
                        ? 'bg-green-600 border-2 border-green-400 scale-105'
                        : answered.answerIndex === idx
                        ? 'bg-red-600 border-2 border-red-400'
                        : 'bg-gray-800 border-2 border-gray-700 opacity-50'
                      : 'bg-gray-800 border-2 border-cyan-500/50 hover:border-cyan-400 hover:bg-gray-700 hover:scale-105 cursor-pointer'
                  }`}
                >
                  {option}
                  {answered && idx === question.correct && ' ✓'}
                  {answered && answered.answerIndex === idx && idx !== question.correct && ' ✗'}
                </button>
              ))}
            </div>
          </div>

          {answered && currentQuestion === mission.questions.length - 1 && (
            <div className="text-center animate-pulse">
              <p className="text-cyan-400 text-xl">Mission Complete! Calculating bonus...</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (gameState === 'complete') {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-cyan-500 rounded-full filter blur-3xl animate-ping"></div>
          <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-magenta-500 rounded-full filter blur-3xl animate-ping" style={{animationDelay: '0.5s'}}></div>
          <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-yellow-500 rounded-full filter blur-3xl animate-ping" style={{animationDelay: '1s'}}></div>
        </div>

        <div className="relative z-10 text-center max-w-3xl w-full">
          <Trophy className="w-40 h-40 mx-auto mb-8 text-yellow-400 animate-bounce" />
          
          <h1 className="text-7xl font-bold mb-4 text-cyan-400" style={{textShadow: '0 0 10px #06b6d4, 0 0 20px #ec4899, 0 0 30px #eab308'}}>
            HEIST COMPLETE
          </h1>
          
          <div className="h-1 w-64 mx-auto bg-gradient-to-r from-cyan-400 via-magenta-400 to-yellow-400 mb-8"></div>

          <div className="bg-gray-900 border-4 border-cyan-500 rounded-lg p-8 mb-8">
            <div className="text-cyan-400 text-2xl mb-4">TEAM: {teamName}</div>
            
            <div className="mb-6">
              <Star className="w-16 h-16 mx-auto text-yellow-400 mb-4" />
              <div className="text-gray-400 mb-2">FINAL SCORE</div>
              <div className="text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-magenta-400 to-yellow-400 mb-2">
                {score}
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              {missions.map((mission, idx) => {
                const MIcon = mission.icon;
                return (
                  <div key={idx} className={`bg-gray-800 border-2 border-${mission.color}-500/50 rounded-lg p-4`}>
                    <MIcon className={`w-8 h-8 mx-auto mb-2 text-${mission.color}-400`} />
                    <div className="text-gray-400 text-xs mb-1">MISSION {idx + 1}</div>
                    <div className={`text-2xl font-bold text-${mission.color}-400`}>
                      {missionScores[idx]}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="bg-black/50 rounded-lg p-4 border border-yellow-500/30">
              <Target className="w-6 h-6 inline-block text-yellow-400 mr-2" />
              <span className="text-yellow-400">Amazing teamwork! 🎉</span>
            </div>
          </div>

          <button
            onClick={returnToLobby}
            className="bg-gradient-to-r from-cyan-500 via-magenta-500 to-yellow-500 text-black font-bold text-2xl px-12 py-6 rounded-lg hover:shadow-2xl hover:shadow-cyan-500/50 transition-all transform hover:scale-105 flex items-center gap-3 mx-auto"
          >
            <Home className="w-8 h-8" />
            RETURN TO LOBBY
          </button>

          <p className="text-gray-400 mt-8">Merry Christmas & Happy New Year! 🎄✨</p>
        </div>
      </div>
    );
  }

  return null;
};

export default AIHeistPartyGame;