import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function ArticleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [articleTitle, setArticleTitle] = useState("");

  useEffect(() => {

    setTimeout(() => {
      

      if (id === "1") {
        setArticleTitle("article 1");
      } 
      if (id === "2") {
        setArticleTitle("article 2");
      }
    }, 500);

  }, [id]);

  function handleDeleteAndRedirect() {
    console.log("Article supprimé !");
    navigate("/articles");
  }

  return (
    
      <div >
        <h2>Detail de l'article : {id}</h2>
        <button  onClick={handleDeleteAndRedirect}>
          Supprimer l'Article
        </button>
      </div>
  );
}



export default ArticleDetail;