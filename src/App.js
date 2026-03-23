import React, { useState, useMemo } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, 
  ResponsiveContainer, ReferenceLine, ReferenceDot 
} from 'recharts';
import { 
  AlertTriangle, TrendingDown, TrendingUp, Zap, 
  Briefcase, CheckCircle2, Skull, Trophy, Timer,
  ChevronRight, ChevronLeft, PlayCircle, BookOpen,
  ShieldCheck, CloudLightning, HeartHandshake, Flame
} from 'lucide-react';

export default function App() {
  // State for the interactive traits
  const [hasRespect, setHasRespect] = useState(false);
  const [hasStructure, setHasStructure] = useState(false);
  const [hasWorkEthic, setHasWorkEthic] = useState(false);
  const [hasWillingness, setHasWillingness] = useState(false);
  const [hasAccountability, setHasAccountability] = useState(false);
  
  // State for procrastination, reality, and parental support
  const [ageOfChange, setAgeOfChange] = useState(15);
  const [showCurveballs, setShowCurveballs] = useState(false);
  const [hasParentSupport, setHasParentSupport] = useState(false); // Default to burnt bridge
  
  // State for Presentation Mode
  const [step, setStep] = useState(1);
  const totalSteps = 5;

  const stepText = [
    { title: "Step 1: The Playing Field", desc: "This is your life timeline. Age is on the bottom (0-30). Your 'Success Score' is on the left (0-10)." },
    { title: "Step 2: The Expectation", desc: "The gray dashed line is normal growth. The green line is the score (8) you MUST hit by age 22-25 to get a decent job and be independent." },
    { title: "Step 3: The Reality Check", desc: "You are the solid line. Notice what happened between ages 12 and 15? Disrespect and laziness caused a massive drop-off." },
    { title: "Step 4: The Consequence", desc: "If nothing changes, you hit the 'Maturity Wall' at 18. The real world doesn't care about excuses, and your score plummets." },
    { title: "Step 5: The Power to Fix It", desc: "Use the controls to build your 'Armor'. Turn on Curveballs to see how you survive the real world." }
  ];

  // Calculate how many traits are active (0 to 5) to determine resilience
  const equippedCount = [hasRespect, hasStructure, hasWorkEthic, hasWillingness, hasAccountability].filter(Boolean).length;
  
  // Line thickness scales with equipped traits (min 2, max 8)
  const lineThickness = step < 5 ? 5 : 2 + (equippedCount * 1.2);

  // Generate the data based on the current active traits
  const chartData = useMemo(() => {
    const data = [];
    let currentScore = 0;

    for (let age = 0; age <= 30; age++) {
      const idealScore = Math.min(10, (age / 22) * 10);
      let myPath = null;
      let lifeEvent = null;

      if (age <= 11) {
        myPath = idealScore;
        currentScore = myPath;
      } else if (age <= 15) {
        const dropRate = 0.2; 
        currentScore = Math.max(0, currentScore - dropRate);
        myPath = currentScore;
      } else {
        if (age <= ageOfChange) {
          currentScore = Math.max(0, currentScore - 0.4); 
        } else {
          // Equipping traits changes the trajectory.
          let growth = -0.6; // Base penalty 
          if (hasRespect) growth += 0.4;     
          if (hasStructure) growth += 0.4;   
          if (hasWillingness) growth += 0.4; 
          if (hasAccountability) growth += 0.4; 
          if (hasWorkEthic) growth += 0.5;   
          
          // Having a good relationship with parents gives a very slight baseline stability boost
          if (hasParentSupport) growth += 0.1;

          currentScore += growth;

          // REALITY SCENARIOS (Curveballs)
          if (showCurveballs) {
            if (age === 19) {
              // Age 19 Event: First big adult failure
              let damage = Math.max(0.3, 2.5 - (equippedCount * 0.45)); 
              
              if (hasParentSupport) {
                damage = damage * 0.5; // Parents soften the blow
                lifeEvent = "Lost Job (Mom & Dad Helped)";
              } else {
                damage = damage * 1.25; // No safety net
                lifeEvent = "Lost Job (Burnt Bridge, No Help)";
              }
              currentScore -= damage;
            }
            if (age === 23) {
              // Age 23 Event: Major financial/life stress
              let damage = Math.max(0.3, 2.5 - (equippedCount * 0.45)); 
              
              if (hasParentSupport) {
                damage = damage * 0.5; 
                lifeEvent = "Unexpected Bill (Parents Helped)";
              } else {
                damage = damage * 1.25; 
                lifeEvent = "Eviction/Debt (Burnt Bridge, No Help)";
              }
              currentScore -= damage;
            }
          }

          currentScore = Math.max(0, Math.min(10, currentScore));
        }
        myPath = currentScore;
      }

      data.push({
        age,
        "Expected Maturity": Number(idealScore.toFixed(1)),
        "Your Trajectory": Number(myPath.toFixed(1)),
        "Past Trajectory": age <= 15 ? Number(myPath.toFixed(1)) : null,
        "Future Trajectory": age >= 15 ? Number(myPath.toFixed(1)) : null,
        "Event": lifeEvent
      });
    }
    return data;
  }, [hasRespect, hasStructure, hasWorkEthic, hasWillingness, hasAccountability, ageOfChange, showCurveballs, equippedCount, hasParentSupport]);

  const finalScore = chartData[30]["Your Trajectory"];
  const catchUpAge = chartData.find(d => d["Your Trajectory"] >= 8 && d.age >= 15)?.age;
  
  let outcome = {
    title: "Failure to Launch",
    desc: "Living in your childhood bedroom, broke, arguing with parents. Zero real independence.",
    color: "text-red-500",
    bgColor: "bg-red-500/10",
    borderColor: "border-red-500/30",
    icon: <Skull className="w-8 h-8 md:w-10 md:h-10 text-red-500 shrink-0" />
  };

  if (finalScore >= 4 && finalScore < 7) {
    outcome = {
      title: "The Struggle",
      desc: "Working a job you hate, living paycheck to paycheck. Still needing Mom and Dad to bail you out.",
      color: "text-yellow-500",
      bgColor: "bg-yellow-500/10",
      borderColor: "border-yellow-500/30",
      icon: <AlertTriangle className="w-8 h-8 md:w-10 md:h-10 text-yellow-500 shrink-0" />
    };
  } else if (finalScore >= 7 && finalScore < 9) {
    outcome = {
      title: "Doing Okay",
      desc: "You have a solid job, pay your own bills, and have decent freedom. A functional adult.",
      color: "text-blue-400",
      bgColor: "bg-blue-400/10",
      borderColor: "border-blue-400/30",
      icon: <TrendingUp className="w-8 h-8 md:w-10 md:h-10 text-blue-400 shrink-0" />
    };
  } else if (finalScore >= 9) {
    outcome = {
      title: "Total Independence",
      desc: "You call the shots. Own money, own place. You make your own rules because you earned them.",
      color: "text-green-500",
      bgColor: "bg-green-500/10",
      borderColor: "border-green-500/30",
      icon: <Trophy className="w-8 h-8 md:w-10 md:h-10 text-green-500 shrink-0" />
    };
  }

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const event = payload[0].payload.Event;
      return (
        <div className="bg-slate-800 border border-slate-600 p-3 rounded-lg shadow-xl text-sm">
          <p className="text-white font-bold mb-1">Age: {label}</p>
          {payload.map((entry, index) => {
            if (entry.name === "Past Trajectory" || entry.name === "Future Trajectory" || entry.name === "Expected Maturity") {
              return (
                <p key={index} style={{ color: entry.color }} className="font-medium text-xs">
                  {entry.name === "Past Trajectory" || entry.name === "Future Trajectory" ? "Your Trajectory" : entry.name}: {entry.value} / 10
                </p>
              );
            }
            return null;
          })}
          
          {label === 15 && (
            <p className="text-red-400 mt-2 text-xs font-bold border-t border-slate-600 pt-1">
              YOU ARE HERE: The Drop-Off
            </p>
          )}
          {event && (
            <div className="mt-2 p-1.5 bg-red-900/50 border border-red-500 rounded text-red-300 text-xs font-bold flex items-center gap-1.5">
              <CloudLightning className="w-3 h-3 shrink-0" /> <span className="leading-tight">{event}</span>
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen lg:h-screen w-full bg-slate-950 text-slate-200 p-2 md:p-4 font-sans flex flex-col lg:overflow-hidden box-border">
      <div className="max-w-7xl mx-auto w-full flex-1 flex flex-col space-y-3 min-h-0">
        
        {/* Header Section */}
        <div className="text-center shrink-0">
          <h1 className="text-2xl md:text-4xl font-black text-white tracking-tight">
            THE GAME OF LIFE: <span className="text-blue-500">YOUR STATS</span>
          </h1>
          {step < 5 && (
             <p className="text-slate-400 text-sm max-w-2xl mx-auto mt-1 hidden md:block">
               Success at 18 isn't magic. It's built level by level. You are currently at Age 15.
             </p>
          )}
        </div>

        {/* Presentation Controls */}
        <div className="bg-slate-800 rounded-xl p-2 md:px-4 md:py-2 border border-slate-700 flex flex-col md:flex-row items-center justify-between gap-2 shadow-lg shrink-0">
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-base md:text-lg font-bold text-blue-400 flex items-center justify-center md:justify-start gap-1.5">
              <PlayCircle className="w-5 h-5 shrink-0" /> {stepText[step - 1].title}
            </h2>
            <p className="text-xs text-slate-300 mt-0.5 hidden md:block">{stepText[step - 1].desc}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button 
              onClick={() => setStep(Math.max(1, step - 1))}
              disabled={step === 1}
              className="p-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="font-bold text-slate-400 text-sm w-12 text-center">
              {step} / {totalSteps}
            </span>
            <button 
              onClick={() => setStep(Math.min(totalSteps, step + 1))}
              disabled={step === totalSteps}
              className="p-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-white"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Dashboard Area */}
        <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-3 gap-3 transition-all duration-500">
          
          {/* Main Chart Section */}
          <div className={`${step === 5 ? 'lg:col-span-2' : 'lg:col-span-3'} bg-slate-900 rounded-xl p-3 md:p-4 border border-slate-800 shadow-2xl flex flex-col min-h-0 transition-all duration-500`}>
            <div className="flex justify-between items-center mb-2 px-1 shrink-0">
              <h2 className="text-base md:text-lg font-bold text-slate-300">Readiness for Adulthood (0 to 10)</h2>
              {step === 5 && (
                <div className="flex items-center gap-1.5 bg-slate-800 px-2 py-1 rounded-md border border-slate-700">
                  <span className="text-[10px] md:text-xs font-bold text-slate-400">Line Armor:</span>
                  <div className="flex gap-0.5 md:gap-1">
                    {[1,2,3,4,5].map(i => (
                      <div key={i} className={`w-2 h-2 md:w-2.5 md:h-2.5 rounded-full ${i <= equippedCount ? 'bg-blue-500' : 'bg-slate-600'}`} />
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            <div className="flex-1 min-h-0 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                  <XAxis 
                    dataKey="age" 
                    stroke="#94a3b8" 
                    ticks={[0, 5, 10, 15, 18, 22, 25, 30]}
                    tick={{fontSize: 12}}
                    label={{ value: 'Your Age', position: 'insideBottom', offset: -5, fill: '#94a3b8', fontSize: 12 }}
                  />
                  <YAxis 
                    domain={[0, 10]} 
                    stroke="#94a3b8"
                    tick={{fontSize: 12}}
                    label={{ value: 'Score (1-10)', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 12, offset: 15 }}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend verticalAlign="top" height={24} iconType="circle" wrapperStyle={{ fontWeight: 'bold', fontSize: '12px' }} />
                  
                  {step >= 2 && <Line type="monotone" dataKey="Expected Maturity" stroke="#475569" strokeWidth={3} strokeDasharray="5 5" dot={false} />}
                  {step >= 2 && <ReferenceLine y={8} stroke="#22c55e" strokeWidth={1.5} strokeDasharray="4 4" label={{ position: 'insideBottomLeft', value: 'Score 8: Decent Job', fill: '#22c55e', fontSize: 11, fontWeight: 'bold' }} />}
                  
                  {step >= 3 && <Line type="monotone" dataKey="Past Trajectory" name="Your Path (So far)" stroke="#ef4444" strokeWidth={4} dot={false} />}
                  {step >= 3 && <ReferenceLine x={15} stroke="#cbd5e1" strokeWidth={1.5} strokeDasharray="3 3" />}
                  {step >= 3 && <ReferenceDot x={15} y={chartData[15]["Your Trajectory"]} r={5} fill="#ef4444" stroke="#fff" strokeWidth={2} />}

                  {step >= 4 && (
                    <Line 
                      type="monotone" 
                      dataKey="Future Trajectory" 
                      name="Your Path (Future)" 
                      stroke={step < 5 ? '#ef4444' : (finalScore >= 8 ? '#22c55e' : finalScore >= 5 ? '#eab308' : '#ef4444')} 
                      strokeWidth={lineThickness} 
                      strokeDasharray={step < 5 ? "8 8" : ""} 
                      dot={false} 
                      activeDot={{ r: 6, fill: '#fff' }} 
                    />
                  )}
                  {step >= 4 && <ReferenceLine x={18} stroke="#f59e0b" strokeWidth={1} strokeDasharray="3 3" label={{ position: 'insideTopLeft', value: 'Maturity Wall', fill: '#f59e0b', fontSize: 10 }} />}

                  {step >= 5 && ageOfChange > 15 && <ReferenceDot x={ageOfChange} y={chartData[ageOfChange]["Your Trajectory"]} r={5} fill="#eab308" stroke="#fff" strokeWidth={2} />}
                  
                  {/* Curveball Dots */}
                  {step >= 5 && showCurveballs && chartData.map((d, i) => {
                    if (d.Event) {
                      return <ReferenceDot key={i} x={d.age} y={d["Your Trajectory"]} r={6} fill="#ef4444" stroke="#fff" strokeWidth={2} />
                    }
                    return null;
                  })}
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* SIDE PANEL DASHBOARD */}
          {step === 5 && (
            <div className="flex flex-col gap-2.5 overflow-y-auto custom-scrollbar pr-1 pb-1 animate-in slide-in-from-right duration-500 h-full">
              
              {/* Top Row: Curveballs & Safety Net (Side by Side Grid) */}
              <div className="grid grid-cols-2 gap-2 shrink-0">
                {/* Curveballs Toggle Button */}
                <button 
                  onClick={() => setShowCurveballs(!showCurveballs)}
                  className={`relative overflow-hidden rounded-xl p-2.5 border-2 transition-all flex items-center justify-between text-left ${showCurveballs ? 'bg-red-900/20 border-red-500' : 'bg-slate-900 border-slate-800 hover:border-slate-700'}`}
                >
                  <div className="relative z-10">
                    <h3 className={`text-[11px] md:text-xs font-bold flex items-center gap-1 ${showCurveballs ? 'text-red-400' : 'text-slate-400'}`}>
                      <CloudLightning className="w-3.5 h-3.5" /> Curveballs
                    </h3>
                    <p className="text-[9px] text-slate-500 mt-0.5">{showCurveballs ? 'Disasters ON' : 'Disasters OFF'}</p>
                  </div>
                  <div className={`w-8 h-4 md:w-9 md:h-5 rounded-full transition-colors flex items-center px-0.5 ${showCurveballs ? 'bg-red-500' : 'bg-slate-700'}`}>
                    <div className={`w-3 h-3 md:w-4 md:h-4 bg-white rounded-full transition-transform ${showCurveballs ? 'translate-x-4' : 'translate-x-0'}`} />
                  </div>
                </button>

                {/* Safety Net Toggle Button */}
                <button 
                  onClick={() => setHasParentSupport(!hasParentSupport)}
                  className={`rounded-xl p-2.5 border-2 transition-all flex items-center gap-2 text-left ${
                    hasParentSupport ? 'bg-pink-500/10 border-pink-500' : 'bg-red-500/10 border-red-500 hover:border-red-400'
                  }`}
                >
                  <div className={`p-1.5 rounded-lg shrink-0 ${hasParentSupport ? 'bg-pink-500 text-white' : 'bg-red-500 text-white'}`}>
                    {hasParentSupport ? <HeartHandshake className="w-4 h-4" /> : <Flame className="w-4 h-4" />}
                  </div>
                  <div>
                    <h3 className={`text-[11px] md:text-xs font-bold leading-tight ${hasParentSupport ? 'text-pink-400' : 'text-red-400'}`}>
                      {hasParentSupport ? 'Bridge Intact' : 'Burnt Bridge'}
                    </h3>
                    <p className={`text-[9px] leading-tight mt-0.5 ${hasParentSupport ? 'text-slate-400' : 'text-red-300'}`}>
                      {hasParentSupport ? 'Parents help' : 'No safety net'}
                    </p>
                  </div>
                </button>
              </div>

              {/* Procrastination Slider */}
              <div className="bg-slate-900 rounded-xl p-3 border border-slate-800 shadow-xl shrink-0">
                <div className="flex justify-between items-end mb-2">
                  <h3 className="text-xs font-bold text-white flex items-center gap-1">
                    <Timer className="w-4 h-4 text-yellow-500" /> Start Trying: Age {ageOfChange}
                  </h3>
                  <span className="text-[10px] text-slate-400">Max: Age 22</span>
                </div>
                <input 
                  type="range" min="15" max="22" value={ageOfChange} 
                  onChange={(e) => setAgeOfChange(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-yellow-500"
                />
                <div className="mt-2 text-[10px] font-medium leading-tight">
                  {equippedCount === 0 && !hasParentSupport ? (
                     <span className="text-slate-400">Equip traits below to catch up.</span>
                  ) : catchUpAge ? (
                    <span className="text-slate-300">Reach Decent Job at <strong className="text-green-400">Age {catchUpAge}</strong>.</span>
                  ) : (
                    <span className="text-red-400 font-bold">You NEVER reach the Decent Job line. Too late.</span>
                  )}
                </div>
              </div>

              {/* Traits Skill Tree Grid */}
              <div className="bg-slate-900 rounded-xl p-3 border border-slate-800 shadow-xl flex-1 flex flex-col min-h-0">
                <div className="flex justify-between items-end mb-2 shrink-0">
                  <h3 className="text-xs font-bold text-white flex items-center gap-1">
                    <Zap className="w-4 h-4 text-blue-500" /> Equip Armor
                  </h3>
                  <span className="text-[9px] text-slate-400">{equippedCount}/5 Equipped</span>
                </div>

                <div className="grid grid-cols-2 gap-2 overflow-y-auto custom-scrollbar pr-1 flex-1">
                  <button onClick={() => setHasRespect(!hasRespect)} className={`p-2 rounded-lg border-2 transition-all flex flex-col gap-1 text-left ${hasRespect ? 'bg-blue-500/10 border-blue-500' : 'bg-slate-800 border-slate-700 hover:border-slate-600'}`}>
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${hasRespect ? 'text-blue-400' : 'text-slate-500'}`} />
                      <h4 className={`text-[11px] font-bold ${hasRespect ? 'text-blue-400' : 'text-slate-300'}`}>Respect</h4>
                    </div>
                    <p className="text-[9px] text-slate-400 leading-tight">No arguing, true integrity.</p>
                  </button>

                  <button onClick={() => setHasStructure(!hasStructure)} className={`p-2 rounded-lg border-2 transition-all flex flex-col gap-1 text-left ${hasStructure ? 'bg-indigo-500/10 border-indigo-500' : 'bg-slate-800 border-slate-700 hover:border-slate-600'}`}>
                    <div className="flex items-center gap-1.5">
                      <Briefcase className={`w-3.5 h-3.5 shrink-0 ${hasStructure ? 'text-indigo-400' : 'text-slate-500'}`} />
                      <h4 className={`text-[11px] font-bold ${hasStructure ? 'text-indigo-400' : 'text-slate-300'}`}>Structure</h4>
                    </div>
                    <p className="text-[9px] text-slate-400 leading-tight">Waking up, handling routines.</p>
                  </button>

                  <button onClick={() => setHasWorkEthic(!hasWorkEthic)} className={`p-2 rounded-lg border-2 transition-all flex flex-col gap-1 text-left ${hasWorkEthic ? 'bg-green-500/10 border-green-500' : 'bg-slate-800 border-slate-700 hover:border-slate-600'}`}>
                    <div className="flex items-center gap-1.5">
                      <TrendingUp className={`w-3.5 h-3.5 shrink-0 ${hasWorkEthic ? 'text-green-400' : 'text-slate-500'}`} />
                      <h4 className={`text-[11px] font-bold ${hasWorkEthic ? 'text-green-400' : 'text-slate-300'}`}>Work Ethic</h4>
                    </div>
                    <p className="text-[9px] text-slate-400 leading-tight">Pushing through hard things.</p>
                  </button>

                  <button onClick={() => setHasWillingness(!hasWillingness)} className={`p-2 rounded-lg border-2 transition-all flex flex-col gap-1 text-left ${hasWillingness ? 'bg-purple-500/10 border-purple-500' : 'bg-slate-800 border-slate-700 hover:border-slate-600'}`}>
                    <div className="flex items-center gap-1.5">
                      <BookOpen className={`w-3.5 h-3.5 shrink-0 ${hasWillingness ? 'text-purple-400' : 'text-slate-500'}`} />
                      <h4 className={`text-[11px] font-bold ${hasWillingness ? 'text-purple-400' : 'text-slate-300'}`}>Coachability</h4>
                    </div>
                    <p className="text-[9px] text-slate-400 leading-tight">Taking feedback, adapting.</p>
                  </button>

                  <button onClick={() => setHasAccountability(!hasAccountability)} className={`col-span-2 p-2 rounded-lg border-2 transition-all flex items-center gap-2 text-left ${hasAccountability ? 'bg-orange-500/10 border-orange-500' : 'bg-slate-800 border-slate-700 hover:border-slate-600'}`}>
                    <ShieldCheck className={`w-4 h-4 shrink-0 ${hasAccountability ? 'text-orange-400' : 'text-slate-500'}`} />
                    <div>
                      <h4 className={`text-[11px] font-bold ${hasAccountability ? 'text-orange-400' : 'text-slate-300'}`}>Accountability</h4>
                      <p className="text-[9px] text-slate-400 leading-tight mt-0.5">Owning mistakes instead of blaming others.</p>
                    </div>
                  </button>
                </div>
              </div>

              {/* Horizontal Outcome Box */}
              <div className={`shrink-0 rounded-xl p-3 border-2 transition-all duration-500 flex items-center gap-3 ${outcome.bgColor} ${outcome.borderColor}`}>
                <div className="shrink-0 flex items-center justify-center">
                  {React.cloneElement(outcome.icon, { className: `w-8 h-8 ${outcome.color}` })}
                </div>
                <div className="text-left flex-1 min-w-0">
                  <h3 className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Reality at Age 30:</h3>
                  <h2 className={`text-sm font-black mb-0.5 leading-none truncate ${outcome.color}`}>{outcome.title}</h2>
                  <p className="text-[9px] text-slate-300 leading-tight line-clamp-2">
                    {outcome.desc}
                  </p>
                </div>
              </div>

            </div>
          )}
        </div>
      </div>
      
      {/* Scrollbar styling */}
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #334155; border-radius: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #475569; }
      `}} />
    </div>
  );
}