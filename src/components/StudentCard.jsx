import { useState } from "react";
import { Link } from "react-router-dom";
import "./StudentCard.css";

const IMAGE_PAR_DEFAUT = "https://randomuser.me/api/portraits/lego/1.jpg";

function StudentCard({ etudiant, supprimerEtudiant, modifierEtudiant }) {
  const [coordonneesVisibles, setCoordonneesVisibles] = useState(false);

  return (
    <article className="carte">
      <img
        src={etudiant.image || IMAGE_PAR_DEFAUT}
        alt={`${etudiant.prenom} ${etudiant.nom}`}
        onError={(e) => {
          e.currentTarget.src = IMAGE_PAR_DEFAUT;
        }}
      />

      <h2>
        {etudiant.prenom} {etudiant.nom}
      </h2>

      <p>Filière : {etudiant.filiere}</p>
      <p>Année d'étude : {etudiant.anneeEtude}</p>
      <p>Groupe : {etudiant.groupe}</p>
      <p>Ville : {etudiant.ville}</p>

      {coordonneesVisibles && (
        <>
          <p>Email : {etudiant.email}</p>
          <p>Téléphone : {etudiant.telephone}</p>
        </>
      )}

      <div className="carte-actions">
        <button
          type="button"
          className="btn-afficher"
          onClick={() => setCoordonneesVisibles(!coordonneesVisibles)}
        >
          {coordonneesVisibles ? "Masquer" : "Afficher"}
        </button>

        <Link className="btn-details" to={`/etudiants/${etudiant.id}`}>
          Détails
        </Link>

        <button
          type="button"
          className="btn-modifier"
          onClick={() => modifierEtudiant(etudiant)}
        >
          Modifier
        </button>

        <button
          type="button"
          className="btn-supprimer"
          onClick={() => supprimerEtudiant(etudiant)}
        >
          Supprimer
        </button>
      </div>

      <p className="carte-contact">
        <a href={`mailto:${etudiant.email}`}>Contacter l'étudiant</a>
      </p>
    </article>
  );
}

export default StudentCard;
