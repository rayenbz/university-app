import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <section className="home">
      <div className="home-hero">
        <h1>Bienvenue</h1>
        <p>
          Application de gestion des étudiants avec React
        </p>

        <div className="home-actions">
          <Link className="btn-primaire" to="/etudiants">
            Voir les étudiants
          </Link>
          <Link className="btn-secondaire" to="/contact">
            Contact
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Home;
