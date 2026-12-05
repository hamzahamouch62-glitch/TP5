import { useNavigate } from "react-router-dom";

 function About() {
  const navigate = useNavigate();

  return (
    <div>

      <button  onClick={() => navigate("/")}>
         Retour  l'accueil
      </button>
    

    </div>  
    
  );
}


export default About;