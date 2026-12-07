import { Link, useParams } from "react-router-dom";
import { initialEtudiants } from "../data/student";
import "./DetailEtudiant.css";

const IMAGE_PAR_DEFAUT = "https://randomuser.me/api/portraits/lego/1.jpg";

function DetailEtudiant() {
  const { id } = useParams();

  const etudiant = initialEtudiants.find(
    (etudiant) => String(etudiant.id) === String(id)
  );

  if (!etudiant) {
    return (
      <section className="detail-etudiant">
        <h2>Étudiant introuvable !</h2>
        <Link className="retour-link" to="/etudiants">
          Retour à la liste
        </Link>
      </section>
    );
  }

  return (
    <section className="detail-etudiant">
      <Link className="retour-link" to="/etudiants">
        ← Retour à la liste
      </Link>

      <div className="detail-card">
        <img
          src={etudiant.image || IMAGE_PAR_DEFAUT}
          alt={`${etudiant.prenom} ${etudiant.nom}`}
        />

        <div className="detail-infos">
          <h2>
            {etudiant.prenom} {etudiant.nom}
          </h2>

          <p><strong>ID :</strong> {etudiant.id}</p>
          <p><strong>Nom :</strong> {etudiant.nom}</p>
          <p><strong>Prénom :</strong> {etudiant.prenom}</p>
          <p><strong>Email :</strong> {etudiant.email}</p>
          <p><strong>Téléphone :</strong> {etudiant.telephone}</p>
          <p><strong>Filière :</strong> {etudiant.filiere}</p>
          <p><strong>Année d'étude :</strong> {etudiant.anneeEtude}</p>
          <p><strong>Groupe :</strong> {etudiant.groupe}</p>
          <p><strong>Ville :</strong> {etudiant.ville}</p>
        </div>
      </div>
    </section>
  );
}

export default DetailEtudiant;
