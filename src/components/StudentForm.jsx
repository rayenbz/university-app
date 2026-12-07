import { useState } from "react";
import "./StudentForm.css";

const FORMULAIRE_VIDE = {
  nom: "",
  prenom: "",
  email: "",
  telephone: "",
  filiere: "",
  anneeEtude: "",
  groupe: "",
  ville: "",
  image: "",
};

function StudentForm({
  ajouterEtudiant,
  etudiantAModifier,
  enregistrerModification,
  fermerFormulaire,
}) {
  // Le formulaire est prérempli lorsque l'on modifie un étudiant.
  const [formulaire, setFormulaire] = useState(() =>
    etudiantAModifier
      ? { ...FORMULAIRE_VIDE, ...etudiantAModifier }
      : FORMULAIRE_VIDE
  );

  function handleChange(e) {
    const { name, value } = e.target;
    setFormulaire((ancien) => ({ ...ancien, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (etudiantAModifier) {
      enregistrerModification({ ...etudiantAModifier, ...formulaire });
    } else {
      ajouterEtudiant(formulaire);
    }
  }

  function choisirImage(e) {
    const fichier = e.target.files[0];

    if (fichier) {
      setFormulaire((ancien) => ({
        ...ancien,
        image: URL.createObjectURL(fichier),
      }));
    }
  }

  return (
    <form onSubmit={handleSubmit} className="student-form">
      <h2>
        {etudiantAModifier ? "Modifier un étudiant" : "Ajouter un étudiant"}
      </h2>

      <label htmlFor="nom">Nom :</label>
      <input
        type="text"
        id="nom"
        name="nom"
        value={formulaire.nom}
        onChange={handleChange}
        required
      />

      <label htmlFor="prenom">Prénom :</label>
      <input
        type="text"
        id="prenom"
        name="prenom"
        value={formulaire.prenom}
        onChange={handleChange}
        required
      />

      <label htmlFor="email">Email :</label>
      <input
        type="email"
        id="email"
        name="email"
        value={formulaire.email}
        onChange={handleChange}
        required
      />

      <label htmlFor="telephone">Téléphone :</label>
      <input
        type="tel"
        id="telephone"
        name="telephone"
        value={formulaire.telephone}
        onChange={handleChange}
        required
      />

      <label htmlFor="filiere">Filière :</label>
      <select
        id="filiere"
        name="filiere"
        value={formulaire.filiere}
        onChange={handleChange}
        required
      >
        <option value="">Choisir une filière</option>
        <option value="Informatique">Informatique</option>
        <option value="Gestion">Gestion</option>
        <option value="Multimédia">Multimédia</option>
        <option value="GLSI">GLSI</option>
        <option value="RT">RT</option>
      </select>

      <label htmlFor="anneeEtude">Année d'étude :</label>
      <input
        type="text"
        id="anneeEtude"
        name="anneeEtude"
        value={formulaire.anneeEtude}
        onChange={handleChange}
        required
      />

      <label htmlFor="groupe">Groupe :</label>
      <input
        type="text"
        id="groupe"
        name="groupe"
        value={formulaire.groupe}
        onChange={handleChange}
        required
      />

      <label htmlFor="ville">Ville :</label>
      <input
        type="text"
        id="ville"
        name="ville"
        value={formulaire.ville}
        onChange={handleChange}
        required
      />

      <label htmlFor="image">Photo :</label>
      <input
        type="file"
        id="image"
        accept="image/*"
        onChange={choisirImage}
      />

      {formulaire.image && (
        <img
          className="apercu-image"
          src={formulaire.image}
          alt="Aperçu de la photo"
        />
      )}

      <div className="form-actions">
        <button type="submit">
          {etudiantAModifier ? "Enregistrer" : "Ajouter"}
        </button>

        {etudiantAModifier && (
          <button
            type="button"
            className="btn-annuler"
            onClick={fermerFormulaire}
          >
            Annuler
          </button>
        )}
      </div>
    </form>
  );
}

export default StudentForm;
