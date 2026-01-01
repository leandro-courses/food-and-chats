const sql = require('better-sqlite3');
const db = sql('meals.db');

const dummyMeals = [
  {
    title: 'Cheeseburger Suculento',
    slug: 'cheeseburger-suculento',
    image: '/images/burger.jpg',
    summary:
      'Um hambúrguer de dar água na boca, com carne bovina suculenta e queijo derretido, servido em um pão macio.',
    instructions: `
      1. Prepare o hambúrguer:
         Misture 200g de carne moída com sal e pimenta. Modele em formato de hambúrguer.

      2. Cozinhe o hambúrguer:
         Aqueça uma frigideira com um pouco de óleo. Cozinhe o hambúrguer por 2 a 3 minutos de cada lado, até dourar.

      3. Monte o hambúrguer:
         Torre as metades do pão. Coloque alface e tomate na metade de baixo, adicione o hambúrguer cozido e uma fatia de queijo por cima.

      4. Sirva:
         Finalize com a metade superior do pão e sirva quente.
    `,
    creator: 'John Doe',
    creator_email: 'johndoe@example.com',
  },
  {
    title: 'Curry Picante',
    slug: 'curry-picante',
    image: '/images/curry.jpg',
    summary: 'Um curry rico e picante, com especiarias exóticas e cremoso leite de coco.',
    instructions: `
      1. Corte os vegetais:
         Pique os vegetais de sua preferência em pedaços pequenos.

      2. Refogue os vegetais:
         Em uma frigideira com óleo, refogue até começarem a amolecer.

      3. Adicione a pasta de curry:
         Misture 2 colheres de sopa de pasta de curry e cozinhe por mais um minuto.

      4. Cozinhe com leite de coco:
         Adicione 500ml de leite de coco e deixe ferver em fogo baixo por cerca de 15 minutos.

      5. Sirva:
         Aprecie este curry cremoso com arroz ou pão.
    `,
    creator: 'Max Schwarz',
    creator_email: 'max@example.com',
  },
  {
    title: 'Guiozas Caseiras',
    slug: 'guiozas-caseiras',
    image: '/images/dumplings.jpg',
    summary:
      'Guiozas macias recheadas com carne e legumes temperados, cozidas no vapor até ficarem perfeitas.',
    instructions: `
      1. Prepare o recheio:
         Misture carne moída, legumes ralados e temperos.

      2. Recheie as guiozas:
         Coloque uma colher de recheio no centro de cada massa. Umedeça as bordas e dobre para selar.

      3. Cozinhe no vapor:
         Arrume as guiozas em uma panela de vapor e cozinhe por cerca de 10 minutos.

      4. Sirva:
         Sirva quente, com um molho de sua preferência para mergulhar.
    `,
    creator: 'Emily Chen',
    creator_email: 'emilychen@example.com',
  },
  {
    title: 'Macarrão com Queijo Clássico',
    slug: 'macarrao-com-queijo-classico',
    image: '/images/macncheese.jpg',
    summary: 'Macarrão cremoso e cheio de queijo — um clássico reconfortante que agrada a todos.',
    instructions: `
      1. Cozinhe o macarrão:
         Ferva o macarrão conforme as instruções da embalagem até ficar al dente.

      2. Prepare o molho de queijo:
         Em uma panela, derreta manteiga, adicione farinha e misture com leite até engrossar. Junte o queijo ralado e mexa até derreter.

      3. Misture:
         Combine o molho de queijo com o macarrão escorrido.

      4. Asse:
         Coloque em uma assadeira, cubra com farinha de rosca e asse até dourar.

      5. Sirva:
         Sirva quente, decorado com salsinha se desejar.
    `,
    creator: 'Laura Smith',
    creator_email: 'laurasmith@example.com',
  },
  {
    title: 'Pizza Autêntica',
    slug: 'pizza-autentica',
    image: '/images/pizza.jpg',
    summary:
      'Pizza de massa artesanal com molho de tomate encorpado, coberturas frescas e queijo derretido.',
    instructions: `
      1. Prepare a massa:
         Sove a massa de pizza e deixe crescer até dobrar de tamanho.

      2. Modele e adicione as coberturas:
         Abra a massa, espalhe o molho de tomate e adicione suas coberturas e queijos preferidos.

      3. Asse a pizza:
         Leve ao forno pré-aquecido a 220°C por cerca de 15 a 20 minutos.

      4. Sirva:
         Corte quente e finalize com folhas de manjericão.
    `,
    creator: 'Mario Rossi',
    creator_email: 'mariorossi@example.com',
  },
  {
    title: 'Wiener Schnitzel',
    slug: 'wiener-schnitzel',
    image: '/images/schnitzel.jpg',
    summary:
      'Filé de vitela empanado e dourado, crocante por fora e macio por dentro — um clássico austríaco.',
    instructions: `
      1. Prepare a vitela:
         Bata os filés de vitela até ficarem com espessura uniforme.

      2. Empane a carne:
         Passe cada filé na farinha, depois nos ovos batidos e, por fim, na farinha de rosca.

      3. Frite o schnitzel:
         Aqueça óleo em uma frigideira e frite até dourar dos dois lados.

      4. Sirva:
         Sirva quente com uma fatia de limão e salada de batata ou folhas verdes.
    `,
    creator: 'Franz Huber',
    creator_email: 'franzhuber@example.com',
  },
  {
    title: 'Salada Fresca de Tomate',
    slug: 'salada-fresca-de-tomate',
    image: '/images/tomato-salad.jpg',
    summary:
      'Uma salada leve e refrescante com tomates maduros, manjericão fresco e um toque de vinagrete.',
    instructions: `
      1. Prepare os tomates:
         Corte os tomates frescos em fatias e disponha em um prato.

      2. Tempere:
         Polvilhe manjericão picado, sal e pimenta sobre os tomates.

      3. Regue com o molho:
         Adicione azeite de oliva e vinagre balsâmico.

      4. Sirva:
         Desfrute desta salada simples e saborosa como acompanhamento ou refeição leve.
    `,
    creator: 'Sophia Green',
    creator_email: 'sophiagreen@example.com',
  },
];

db.prepare('DROP TABLE IF EXISTS meals').run();

db.prepare(
  `
   CREATE TABLE IF NOT EXISTS meals (
       id INTEGER PRIMARY KEY AUTOINCREMENT,
       slug TEXT NOT NULL UNIQUE,
       title TEXT NOT NULL,
       image TEXT NOT NULL,
       summary TEXT NOT NULL,
       instructions TEXT NOT NULL,
       creator TEXT NOT NULL,
       creator_email TEXT NOT NULL
    )
`,
).run();

async function initData() {
  const stmt = db.prepare(`
      INSERT INTO meals VALUES (
         null,
         @slug,
         @title,
         @image,
         @summary,
         @instructions,
         @creator,
         @creator_email
      )
   `);

  for (const meal of dummyMeals) {
    stmt.run(meal);
  }
}

initData();
