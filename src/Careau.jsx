import Cartes from "./Cartes";
import "./Careau.css";

function Careau({ carr }) {
  return (
    <div className="div_carreau">
      {carr.map((valeur, i) => (
        <Cartes
          key={i}
          image={valeur.image}
          titre={valeur.titre}
          description={valeur.description}
        />
      ))}
    </div>
  );
}

export default Careau;
