import fs from 'node:fs';

import sql from 'better-sqlite3';
import slugify from 'slugify';
import { v4 as uuidv4 } from 'uuid';
import xss from 'xss';

const db = sql('meals.db');

export async function getMeals() {
  await new Promise(resolve => setTimeout(resolve, 3000));
  // throw new Error('Loading meals failed');
  return db.prepare('SELECT * FROM meals;').all();
}

export function getMeal(slug) {
  return db.prepare('SELECT * FROM meals WHERE slug = ?;').get(slug);
}

export async function saveMeal(meal) {
  meal.slug = slugify(meal.title, { lower: true }); // Gerar slug para URL (SEO Friendly)
  meal.instructions = xss(meal.instructions); // Sanitizar instruções contra ataques XSS

  const extension = meal.image.name.split('.').pop(); // Extrair extensão original (png, jpg)
  // const fileName = `${meal.slug}.${extension}`;
  const fileName = `${uuidv4()}.${extension}`;

  const stream = fs.createWriteStream(`public/images/${fileName}`);
  const bufferedImage = await meal.image.arrayBuffer();

  stream.write(Buffer.from(bufferedImage), error => {
    if (error) {
      throw new Error('Falha ao salvar imagem!');
    }
  });

  meal.image = `/images/${fileName}`;
  /* Bancos de dados não foram feitos para armazenar arquivos.
   * Banco de DADOS. Armazenamos o arquivo em 'public/images/...'
   * e passamos o caminho da imagem para a propriedade image.
   */

  db.prepare(
    `
    INSERT INTO meals
      (title, summary, instructions, creator, creator_email, image, slug)
    VALUES (
      @title,
      @summary,
      @instructions,
      @creator,
      @creator_email,
      @image,
      @slug
    )
    `,
  ).run(meal);
}
