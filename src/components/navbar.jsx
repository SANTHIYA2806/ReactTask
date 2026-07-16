function Navbar({ search, setSearch, setCurrentPage }) {
  return (
    <div className="top">
      <nav className="navbar">
        <h2 className="heading">PLAYERS</h2>

        <input type="text" placeholder="Search Player" className="search" value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
        />
      </nav>
    </div>
  );
}

export default Navbar;