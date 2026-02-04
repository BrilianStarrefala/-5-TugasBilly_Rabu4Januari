function TeamItem({ team }) {
  return (
    <li className="team-item">
      <img
        src={team.logo}
        alt={team.name}
        className="team-logo"
      />

      <div className="team-info">
        <h3>{team.name}</h3>
        <p>Stadium: {team.stadium}</p>
        <p>Founded: {team.founded}</p>
        <p className="trophy">
          All-Time Trophies: {team.trophies}
        </p>
      </div>
    </li>
  );
}

export default TeamItem;