import { Link } from "react-router-dom";

function NavBar() {
  return (
    <header >
      <div className="nav-inner">
        
        <nav>
          <Link to="/">Accueil</Link>
          <Link to="/about">À propos</Link>
          <Link to="/articles">Articles</Link>
        </nav>
      </div>
    </header>
  );
}







export default NavBar;