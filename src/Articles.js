import { Link } from "react-router-dom";



function Articles() {
  return (
    

      <div >
        <h1> Liste des articles : l’article 1</h1>
        <Link to="/articles/1">article 1</Link><br />
        <Link to="/articles/2">article 2</Link>
      </div>
    
  );
}

export default Articles;