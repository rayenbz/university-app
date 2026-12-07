import { useState } from "react";
import StudentCard from "../components/StudentCard";
import StudentForm from "../components/StudentForm";
import { initialEtudiants } from "../data/student";
import "./Etudiants.css";

function Etudiants() {
  const [recherche, setRecherche] = useState("");
  const [etudiants, setEtudiants] = useState(initialEtudiants);
  const [etudiantAModifier, setEtudiantAModifier] = useState(null);
  const [afficherFormulaire, setAfficherFormulaire] = useState(false);

  function handleAjouter(nouvelEtudiant) {
    const etudiantAvecId = {
      ...nouvelEtudiant,
      id: Date.now(),
    };

    setEtudiants((liste) => [...liste, etudiantAvecId]);
    setAfficherFormulaire(false);
  }

  function handleModifier(etudiantModifie) {
    setEtudiants((liste) =>
      liste.map((etudiant) =>
        etudiant.id === etudiantModifie.id ? etudiantModifie : etudiant
      )
    );

    setEtudiantAModifier(null);
    setAfficherFormulaire(false);
  }

  function handleSupprimer(etudiant) {
    setEtudiants((liste) =>
      liste.filter((element) => element.id !== etudiant.id)
    );
  }

  const etudiantsFiltres = etudiants.filter((etudiant) =>
    `${etudiant.nom} ${etudiant.prenom}`
      .toLowerCase()
      .includes(recherche.toLowerCase())
  );

  return (
    <div className="etudiants-container">
      <h1>Gestion des étudiants</h1>

      <div className="etudiants-toolbar">
        <input
          type="text"
          placeholder="Rechercher un étudiant..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />

        <button
          className="btn-ajouter"
          onClick={() => {
            setEtudiantAModifier(null);
            setAfficherFormulaire(true);
          }}
        >
          Ajouter un étudiant
        </button>
      </div>

      {afficherFormulaire && (
        <StudentForm
          key={etudiantAModifier ? etudiantAModifier.id : "nouveau"}
          ajouterEtudiant={handleAjouter}
          etudiantAModifier={etudiantAModifier}
          enregistrerModification={handleModifier}
          fermerFormulaire={() => {
            setAfficherFormulaire(false);
            setEtudiantAModifier(null);
          }}
        />
      )}

      {etudiantsFiltres.length === 0 ? (
        <p className="etudiants-vide">Aucun étudiant trouvé.</p>
      ) : (
        <div className="etudiants-list">
          {etudiantsFiltres.map((etudiant) => (
            <StudentCard
              key={etudiant.id}
              etudiant={etudiant}
              supprimerEtudiant={handleSupprimer}
              modifierEtudiant={(etudiantSelectionne) => {
                setEtudiantAModifier(etudiantSelectionne);
                setAfficherFormulaire(true);
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Etudiants;
