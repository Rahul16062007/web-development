import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MatchCard from "./components/MatchCard";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
const [team, setTeam] = useState("All");
  const matches = [
    {
      match: "RCB vs CSK",
      venue: "Bengaluru",
      price: 1500
    },
    {
      match: "MI vs KKR",
      venue: "Mumbai",
      price: 1200
    },
    {
      match: "SRH vs RR",
      venue: "Hyderabad",
      price: 1000
    }
  ];

  return (
    <>
      <Navbar />
      <Hero />

      <h1 id="matches">IPL Match Schedule</h1>
      <select value={team} onChange={(e) => setTeam(e.target.value)}>
  <option value="All">All Matches</option>
  <option value="RCB">RCB</option>
  <option value="MI">MI</option>
  <option value="SRH">SRH</option>
</select>
      <div className="matches">
        {matches
  .filter(item => team === "All" || item.match.includes(team))
  .map((item, index) => (
    <MatchCard key={index} {...item} />
  ))}
      </div>

      <h2>Selected Tickets: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Add Ticket
      </button>

      <button onClick={() => setCount(Math.max(0, count - 1))}>
        Remove Ticket
      </button>
    </>
  );
}

export default App;