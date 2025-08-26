// Un array de objetos que representa una colección de películas
// Cada objeto contiene información sobre una película, incluyendo su título, género, año de lanzamiento,
export const movies = [
  {
    id: 1,
    titulo: "El Padrino",
    genero: "Crimen",
    año: 1972,
    director: "Francis Ford Coppola",
    imagen:
      "https://tse4.mm.bing.net/th/id/OIP.ZkJXLF-c-7_qHrNP2pxbmQAAAA?rs=1&pid=ImgDetMain&o=7&rm=3",
    sinopsis:
      "La historia de la familia mafiosa Corleone, centrada en el patriarca Vito Corleone y su hijo Michael, quien se ve arrastrado al mundo del crimen organizado.",
  },
  {
    id: 2,
    titulo: "El Señor de los Anillos: La Comunidad del Anillo",
    genero: "Fantasía",
    año: 2001,
    director: "Peter Jackson",
    imagen:
      "https://images-na.ssl-images-amazon.com/images/S/pv-target-images/83967252b9249d87243b933872e50782152c762f936f158f1301e4e29f03d990._RI_V_TTW_.jpg",
    sinopsis:
      "Un joven hobbit llamado Frodo Bolsón se embarca en una peligrosa misión para destruir un anillo mágico que podría traer la ruina a la Tierra Media.",
  },
  {
    id: 3,
    titulo: "Pulp Fiction",
    genero: "Crimen",
    año: 1994,
    director: "Quentin Tarantino",
    imagen:
      "https://tse1.mm.bing.net/th/id/OIP.z6bKjfyEmcYCRRPy4b0_KgHaLH?rs=1&pid=ImgDetMain&o=7&rm=3",
    sinopsis:
      "Una serie de historias entrelazadas que siguen a criminales, gánsteres y un boxeador en Los Ángeles.",
  },
  {
    id: 4,
    titulo: "Forrest Gump",
    genero: "Drama-Romance",
    año: 1994,
    director: "Robert Zemeckis",
    imagen:
      "https://image.tmdb.org/t/p/original/saHP97rTPS5eLmrLQEcANmKrsFl.jpg",
    sinopsis:
      "La vida extraordinaria de Forrest Gump, un hombre con un coeficiente intelectual bajo, que se convierte en testigo de algunos de los eventos más importantes de la historia estadounidense.",
  },
  {
    id: 5,
    titulo: "Inception (Origen)",
    genero: "Ciencia-Ficción-Thriller",
    año: 2010,
    director: "Christopher Nolan",
    imagen:
      "https://imd2019cls.home.blog/wp-content/uploads/2019/03/el-origen-inception-nolan-leonardo-dicaprio-pelicula-dvd-d_nq_np_3039-mlm3795101757_022013-f.jpg",
    sinopsis:
      "Un ladrón especializado en robar secretos del subconsciente es contratado para implantar una idea en la mente de un objetivo.",
  },
  {
    id: 6,
    titulo: "El Club de la Pelea",
    genero: "Drama",
    año: 1999,
    director: "David Fincher",
    imagen:
      "https://tse4.mm.bing.net/th/id/OIP.wluNwrVi5y3mN70fAzVAPwHaLH?rs=1&pid=ImgDetMain&o=7&rm=3",
    sinopsis:
      "Un hombre insatisfecho con su vida se une a un club secreto de lucha, donde conoce a un carismático vendedor de jabón.",
  },
  {
    id: 7,
    titulo: "La Lista de Schindler",
    genero: "Drama-Historia",
    año: 1993,
    director: "Steven Spielberg",
    imagen:
      "https://tse1.explicit.bing.net/th/id/OIP.heKs0YzrU-O8U-DE5cjHSAHaKe?rs=1&pid=ImgDetMain&o=7&rm=3",
    sinopsis:
      "La historia real de Oskar Schindler, un empresario alemán que salvó a más de mil judíos durante el Holocausto.",
  },
  {
    id: 8,
    titulo: "Matrix",
    genero: "Ciencia-Ficción-Acción",
    año: 1999,
    director: "Lana y Lilly Wachowski",
    imagen:
      "https://tse4.mm.bing.net/th/id/OIP.wYiE8w7D_xhUBDHqD-KjjgHaLH?rs=1&pid=ImgDetMain&o=7&rm=3",
    sinopsis:
      "Un hacker descubre que la realidad que conoce es una simulación creada por máquinas y se une a una rebelión para liberarse.",
  },
  {
    id: 9,
    titulo: "Gladiator",
    genero: "Acción-Aventura",
    año: 2000,
    director: "Ridley Scott",
    imagen:
      "https://th.bing.com/th/id/R.f792ab4e7096be98eced17efed51a41d?rik=%2b83HIPoI6UhHdA&pid=ImgRaw&r=0",
    sinopsis:
      "Un general romano es traicionado y convertido en esclavo, pero se convierte en gladiador y busca venganza contra el emperador que lo traicionó.",
  },
  {
    id: 10,
    titulo: "El Gran Lebowski",
    genero: "Comedia-Crimen",
    año: 1998,
    director: "Joel y Ethan Coen",
    imagen:
      "https://th.bing.com/th/id/R.0fe596d063ff7cea9d3392f3dce763e8?rik=URg2ZIeNW7rs%2fA&pid=ImgRaw&r=0",
    sinopsis:
      "Un hombre apodado 'El Nota' se ve envuelto en una confusión de identidad y secuestro cuando dos criminales confunden su alfombra con la de un millonario.",
    precio: 100,
  },
  {
    id: 11,
    titulo: "Interstellar",
    genero: "Ciencia-Ficción-Aventura",
    año: 2014,
    director: "Christopher Nolan",
    imagen:
      "https://cdna.artstation.com/p/assets/images/images/063/201/604/large/ian-papa-inter.jpg?1684955718",
    sinopsis:
      "Un grupo de astronautas viaja a través de un agujero de gusano en busca de un nuevo hogar para la humanidad, mientras enfrentan desafíos en el espacio y el tiempo.",
    precio: 120,
  },
  {
    id: 12,
    titulo: "El Silencio de los Corderos",
    genero: "Thriller-Crimen",
    año: 1991,
    director: "Jonathan Demme",
    imagen:
      "https://th.bing.com/th/id/R.b50b1c06978f01fcdee244ef181cb805?rik=ER%2buI9fCdiGCGw&riu=http%3a%2f%2fwww.pandora-magazine.com%2fwp-content%2fuploads%2f2013%2f11%2fel_silencio_de_los_corderos_.jpg&ehk=AqoQmQNDE1BQClB%2b1Cevl%2bB955IW0hqWw%2bBRVpOKafI%3d&risl=&pid=ImgRaw&r=0",
    sinopsis:
      "Una joven agente del FBI busca la ayuda de un asesino en serie encarcelado para atrapar a otro asesino que está suelto.",
    precio: 90,
  },
];
