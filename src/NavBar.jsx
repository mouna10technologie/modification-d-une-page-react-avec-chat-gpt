import "./NavBar.css";

function NavBar() {
  return (
    <nav className="navbar">
      <ul className="nav_list">
        <li><a href="#home" className="nav_link">Accueil</a></li>
        <li><a href="#films" className="nav_link">Films</a></li>
        <li><a href="#contact" className="nav_link">Contact</a></li>
      </ul>
    </nav>
  );
}

export default NavBar;