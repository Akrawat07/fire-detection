export default function Sidebar({ setPage, page }) {
  return (
    <div className="sidebar">
      <h2 className="logo">dashboard</h2>

      <ul className="menu">
        <li
          className={page === "home" ? "active" : ""}
          onClick={() => setPage("home")}
        >
          🏠 Home
        </li>

        <li
          className={page === "history" ? "active" : ""}
          onClick={() => setPage("history")}
        >
          📜 History
        </li>
      </ul>
    </div>
  );
}
