import TeamItem from "./TeamItem";

function TeamList({ teams }) {
  return (
    <ul className="team-list">
      {teams.map(team => (
        <TeamItem key={team.id} team={team} />
      ))}
    </ul>
  );
}

export default TeamList;