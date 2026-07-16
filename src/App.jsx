import "./App.css";
import Navbar from "./components/navbar";
import Alphabets from "./components/alphabets";
import players from "./data/players.json";
import { useState } from "react";

function App() {
  const playersPerPage = 20;
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedLetter, setSelectedLetter] = useState("");
  const [search, setSearch] = useState("");

  const filteredPlayers = players.filter((player) => {
    const name = player.personalInfo.fullName.toLowerCase();

    const matchesLetter = selectedLetter === "" || name.startsWith(selectedLetter.toLowerCase());
    const matchesSearch = search === "" || name.startsWith(search.toLowerCase());
    return matchesLetter && matchesSearch;
  });

  const totalPages = Math.ceil(filteredPlayers.length / playersPerPage);

  const startIndex = (currentPage - 1) * playersPerPage;

  const currentPlayers = filteredPlayers.slice(startIndex,startIndex + playersPerPage);

  return (
    <>
      <Navbar
        search={search}
        setSearch={setSearch}
        setCurrentPage={setCurrentPage}
      />

      <Alphabets
        selectedLetter={selectedLetter}
        setSelectedLetter={setSelectedLetter}
        setCurrentPage={setCurrentPage}
      />

      <table className="players-table">
        <thead>
          <tr>
            <th>PLAYER</th>
            <th>FORMAT</th>
            <th>ROLE</th>
            <th>BAT</th>
            <th>BOWL</th>
            <th>EXP</th>
            <th>COUNTRY</th>
          </tr>
        </thead>

        <tbody>
          {currentPlayers.map((player) => (
            <tr key={player.playerId}>
              <td>{player.personalInfo.fullName}</td>
              <td>{player.team.format.join(", ")}</td>
              <td>{player.profile.role}</td>
              <td>{player.profile.battingStyle}</td>
              <td>{player.profile.bowlingStyle}</td>
              <td>{player.profile.experience} Years</td>
              <td>{player.personalInfo.country}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="pagination">
        <button
          onClick={() => setCurrentPage((prev) => prev - 1)}
          disabled={currentPage === 1}
        >
          Previous
        </button>

        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index + 1}
            className={currentPage === index + 1 ? "active-page" : ""}
            onClick={() => setCurrentPage(index + 1)}
          >
            {index + 1}
          </button>
        ))}

        <button
          onClick={() => setCurrentPage((prev) => prev + 1)}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </>
  );
}

export default App;