import Header from "./Header";
import Body from "./Body";
import Careau from "./Careau";
import "./App.css";

function App() {
  const box = [
    [
      {
        image: "https://tse1.mm.bing.net/th/id/OIP.eFvcOqPj3J32ErK-tHgOUgHaLH?rs=1&pid=ImgDetMain&o=7&rm=3",
        titre: "The Poison Rose (2023)",
        description: "Dans ce film dramatique et policier, Travis (Travolta), ancien joueur de football devenu détective privé, est engagé pour retrouver la fille d’un médecin (Freeman) introuvable.",
      },
      {
        image: "https://www.framerated.co.uk/frwpcontent/uploads/2020/04/extraction01-978x652.jpg",
        titre: "Extraction (2020)",
        description: "Un mercenaire (Chris Hemsworth) est envoyé au Bangladesh pour sauver l’enfant enlevé d’un baron de la drogue. Effets spectaculaires, combats brutaux et course-poursuites haletantes.",
      },
      {
        image: "https://www.themoviedb.org/t/p/original/lfA4GW15zJd7Xn4pWkFMyMUDOyi.jpg",
        titre: "The Notebook (2004)",
        description: "Une histoire d’amour passionnelle entre Noah et Allie, séparés par les classes sociales. Un drame romantique émouvant, riche en souvenirs et émotions brutes.",
      },
      {
        image: "https://m.media-amazon.com/images/M/MV5BMjQ1MTYzZmItMTkzYy00NzdmLTlhYmMtMzk5YjhiOThmZDgwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        titre: "Tesla: The Electric Mind (2025)",
        description: "Film sur l’inventeur Nikola Tesla, son génie visionnaire, ses innovations et rivalités.",
      },
    ],
    [
      {
        image: "https://image.tmdb.org/t/p/original/8IB2e4r4oVhHnANbnm7O3Tj6tF8.jpg",
        titre: "Inception (2010)",
        description: "Un voleur (DiCaprio) infiltre les rêves pour y voler des informations. Un labyrinthe visuel, intrigues en couches temporelles et ambiances oniriques sublimes.",
      },
      {
        image: "https://www.themoviedb.org/t/p/original/pt7ZeF0RKJZgFe11YUxaO4J8GCc.jpg",
        titre: "Spotlight (2015)",
        description: "Le New York Times enquête sur les abus du clergé catholique. Une plongée dans le journalisme d’investigation, la vérité et l’éthique.",
      },
      {
        image: "https://th.bing.com/th/id/R.e8324c225c5cba7f5eaa0f565958d626?rik=3V0EwXNOo6gPfQ&riu=http%3a%2f%2fwww.truemovie.com%2f2014Poster%2ftheory_of_everything_ver2.jpg&ehk=27OpZSR7zxVsucz0nPFdcnB4Mc7dAX9gtrFHNEiLcls%3d&risl=&pid=ImgRaw&r=0",
        titre: "The Theory of Everything (2014)",
        description: "Le parcours du physicien Stephen Hawking, de sa rencontre avec Jane à sa maladie dégénérative. Un film inspirant, porté par Eddie Redmayne et Felicity Jones.",
      },
      {
        image: "https://m.media-amazon.com/images/M/MV5BMjQ1MTYzZmItMTkzYy00NzdmLTlhYmMtMzk5YjhiOThmZDgwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        titre: "Tesla: The Electric Mind (2025)",
        description: "Film sur l’inventeur Nikola Tesla, son génie visionnaire, ses innovations et rivalités.",
      },
    ],
  ]

  return (
    <>
      <Header />
      <Body />
      {box.map((carr, i) => (
        <Careau key={i} carr={carr} />
      ))}
    </>
  );
}

export default App;