import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div>
      <p >404</p>
      <h1>Page non trouvée</h1>
      <Link  to="/">Retour  l'accueil</Link>
    </div>
  );
}









export default NotFound;