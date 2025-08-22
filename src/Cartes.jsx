import "./Cartes.css";

function Cartes({ image, titre, description }) {
  return (
    <div className="div_carte">
      <img src={image} alt={titre} className="carte_image" />
      <h2 className="carte_titre">{titre}</h2>
      <p className="carte_description">{description}</p>
    </div>
  );
}

export default Cartes;
