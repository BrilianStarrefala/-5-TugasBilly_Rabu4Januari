import { useState } from "react";

function TeamForm({ onAddTeam }) {
  const [name, setName] = useState("");
  const [stadium, setStadium] = useState("");
  const [founded, setFounded] = useState("");
  const [trophies, setTrophies] = useState("");
  const [logo, setLogo] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!logo) return;

    onAddTeam({
      id: Date.now(),
      name,
      stadium,
      founded,
      trophies,
      logo: URL.createObjectURL(logo)
    });

    setName("");
    setStadium("");
    setFounded("");
    setTrophies("");
    setLogo(null);
  };

  return (
    <form className="team-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Team Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Stadium"
        value={stadium}
        onChange={(e) => setStadium(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder="Founded Year"
        value={founded}
        onChange={(e) => setFounded(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder="All-Time Trophies"
        value={trophies}
        onChange={(e) => setTrophies(e.target.value)}
        required
      />

      <input
        type="file"
        accept="image/*"
        onChange={(e) => setLogo(e.target.files[0])}
        required
      />

      <button type="submit">Add Team</button>
    </form>
  );
}

export default TeamForm;