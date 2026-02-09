import { useEffect, useMemo, useState } from "react";
import "./App.css";

const STORAGE_KEY = "rmTrackerState_v1";

const trainingData = {
  1: [
    { day: 1, title: "1.5 Mile Run + Bodyweight", type: "run", rpe: 6, details: ["5 min warm-up run", "1.5 mile run at RPE 6", "2-3 sets: press ups, sit ups, squats, pull ups"] },
    { day: 2, title: "Circuit 1", type: "circuit", rpe: 6, details: ["3 rounds", "Press up, squat, crunch, wide press up", "Lunge, half sit, close press up, hill climbs, v-sit"] },
    { day: 3, title: "Stretch Session", type: "stretch", rpe: 3, details: ["10 min gentle run warm-up", "Full body stretch", "Hold each stretch 30-60 seconds"] },
    { day: 4, title: "Circuit 2", type: "circuit", rpe: 6, details: ["3 rounds", "Stand/sit, hill climbs, diamond press up", "Sky diver press up, lunge, flutter kicks, burpees, squats"] },
    { day: 5, title: "Fartlek Session", type: "run", rpe: 7, details: ["5 min warm-up", "30s fast / 30s walk x3", "Rest, repeat x2"] },
    { day: 6, title: "Rest", type: "rest", rpe: 0, details: ["Sleep and recover"] },
    { day: 7, title: "Rest", type: "rest", rpe: 0, details: ["Sleep and recover"] },
  ],
  2: [
    { day: 1, title: "2 Mile Run + Bodyweight", type: "run", rpe: 6, details: ["5 min warm-up", "2 mile run at RPE 6", "2-3 sets bodyweight"] },
    { day: 2, title: "Circuit 1", type: "circuit", rpe: 6, details: ["3 rounds", "Same movement flow as Week 1"] },
    { day: 3, title: "Interval Run", type: "run", rpe: 7, details: ["400m hard", "200m walk", "4-6 sets"] },
    { day: 4, title: "Circuit 2", type: "circuit", rpe: 6, details: ["3 rounds", "Same movement flow as Week 1"] },
    { day: 5, title: "Stretch Session", type: "stretch", rpe: 3, details: ["10 min warm-up", "Full body mobility"] },
    { day: 6, title: "Rest", type: "rest", rpe: 0, details: ["Sleep and recover"] },
    { day: 7, title: "Rest", type: "rest", rpe: 0, details: ["Sleep and recover"] },
  ],
  3: [
    { day: 1, title: "3 Mile Run + Best Effort", type: "run", rpe: 7, details: ["5 min warm-up", "3 mile run RPE 6-7", "Best effort bodyweight (sub-max preferred)"] },
    { day: 2, title: "Circuit 1", type: "circuit", rpe: 6, details: ["3 rounds", "Keep form strict"] },
    { day: 3, title: "Hill Sprints", type: "run", rpe: 8, details: ["800m warm-up", "Progressive hill sprints", "Cool down walk/jog"] },
    { day: 4, title: "Stretch Session", type: "stretch", rpe: 3, details: ["10 min warm-up", "Full body mobility"] },
    { day: 5, title: "Circuit 2", type: "circuit", rpe: 6, details: ["3 rounds", "Keep quality high"] },
    { day: 6, title: "Rest", type: "rest", rpe: 0, details: ["Sleep and recover"] },
    { day: 7, title: "Rest", type: "rest", rpe: 0, details: ["Sleep and recover"] },
  ],
  4: [
    { day: 1, title: "3 Mile Run + Best Effort", type: "run", rpe: 8, details: ["10 min warm-up", "3 mile run RPE 7-8", "Best effort bodyweight"] },
    { day: 2, title: "Circuit 1", type: "circuit", rpe: 6, details: ["3 rounds", "Push quality + control"] },
    { day: 3, title: "Hill Climbs + Leg Circuit", type: "run", rpe: 7, details: ["Run up / jog down", "Mini strength at bottom", "6-10 rounds"] },
    { day: 4, title: "800m Intervals + Best Effort", type: "run", rpe: 9, details: ["800m hard + 400m walk", "3-4 sets", "Then best effort bodyweight"] },
    { day: 5, title: "Circuit 2", type: "circuit", rpe: 6, details: ["3 rounds", "Final hard circuit"] },
    { day: 6, title: "Rest", type: "rest", rpe: 0, details: ["Sleep and recover"] },
    { day: 7, title: "Rest", type: "rest", rpe: 0, details: ["Sleep and recover"] },
  ],
};

const dayLabels = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
const typeEmoji = { run: "🏃", circuit: "💪", stretch: "🧘", rest: "😴" };

function RpeBar({ rpe }) {
  if (!rpe) return null;
  const color = rpe <= 3 ? "#4ade80" : rpe <= 6 ? "#fbbf24" : rpe <= 8 ? "#f97316" : "#ef4444";
  return (
    <div className="rpe-row">
      <span>RPE {rpe}</span>
      <div className="rpe-track">
        <div className="rpe-fill" style={{ width: `${rpe * 10}%`, background: color }} />
      </div>
    </div>
  );
}

export default function App() {
  const [activeWeek, setActiveWeek] = useState(1);
  const [expandedDay, setExpandedDay] = useState(null);
  const [completed, setCompleted] = useState({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setCompleted(JSON.parse(raw));
    } catch {
      // no-op
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
  }, [completed]);

  const weekDays = trainingData[activeWeek];
  const totalDays = Object.values(trainingData).flat().length;
  const totalCompleted = useMemo(() => Object.values(completed).filter(Boolean).length, [completed]);
  const weekDone = weekDays.filter((d) => completed[`${activeWeek}-${d.day}`]).length;

  const toggleDone = (week, day, e) => {
    e.stopPropagation();
    const key = `${week}-${day}`;
    setCompleted((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <main className="app">
      <header className="header">
        <h1>⚔️ RM PRE-ROP</h1>
        <p>4-week pre-entry fitness tracker</p>
      </header>

      <section className="progress">
        <div className="progress-top">
          <span>Overall Progress</span>
          <strong>{totalCompleted}/{totalDays}</strong>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${(totalCompleted / totalDays) * 100}%` }} />
        </div>
      </section>

      <section className="week-tabs">
        {[1, 2, 3, 4].map((week) => (
          <button
            key={week}
            className={week === activeWeek ? "tab active" : "tab"}
            onClick={() => {
              setActiveWeek(week);
              setExpandedDay(null);
            }}
          >
            Week {week}
          </button>
        ))}
      </section>

      <div className="week-status">Week {activeWeek}: {weekDone}/7 complete</div>

      <section className="cards">
        {weekDays.map((session) => {
          const key = `${activeWeek}-${session.day}`;
          const done = !!completed[key];
          const isExpanded = expandedDay === session.day;

          return (
            <article
              key={key}
              className={done ? "card done" : "card"}
              onClick={() => session.type !== "rest" && setExpandedDay((prev) => (prev === session.day ? null : session.day))}
            >
              <div className="card-top">
                <button className={done ? "check on" : "check"} onClick={(e) => toggleDone(activeWeek, session.day, e)}>
                  {done ? "✓" : ""}
                </button>
                <div className="title-wrap">
                  <div className="title-row">
                    <span className="day-label">{dayLabels[session.day - 1]}</span>
                    <h3>{session.title}</h3>
                  </div>
                  <RpeBar rpe={session.rpe} />
                </div>
                <span className="emoji">{typeEmoji[session.type]}</span>
              </div>

              {isExpanded && !done && (
                <ul className="details">
                  {session.details.map((line, idx) => (
                    <li key={idx}>{line}</li>
                  ))}
                </ul>
              )}
            </article>
          );
        })}
      </section>
    </main>
  );
}
