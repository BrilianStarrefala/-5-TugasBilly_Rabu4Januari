import { useState } from "react";
import TeamList from "./components/TeamList";
import TeamForm from "./components/TeamForm";
import teamsData from "./data/teams";
import "./App.css";

function App() {
  const [teams, setTeams] = useState(teamsData);

  const addTeam = (newTeam) => {
    setTeams([...teams, newTeam]);
  };

  return (
    <div className="container">
      <img 
      src="EnglishPremierLeague.svg"
      alt = "EPL LOGO"
      className ="epl-logo"
      />
      <h1>EPL Team List 25/26</h1>
      <TeamForm onAddTeam={addTeam} />
      <TeamList teams={teams} />
    </div>
  );
}

export default App;