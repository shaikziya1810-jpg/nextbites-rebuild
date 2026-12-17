
import Link from "next/link";
import { notFound } from "next/navigation";
import { recipes } from "../../data/recipe";

export const dynamicParams = false;

export function generateStaticParams() {
  return recipes.map((recipe) => ({
    id: recipe.id,
  }));
}

export default async function RecipePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const recipe = recipes.find((item) => item.id === id);

  if (!recipe) {
    notFound();
  }

  return (
    <main>
      <Link href="/">← Back to Home</Link>

      <section>
        <div>
          <span>{recipe.emoji}</span>
          <p>{recipe.category} · {recipe.time}</p>
          <h1>{recipe.title}</h1>
          <p>{recipe.description}</p>
        </div>

        <div>
          <h2>Ingredients</h2>
          <ul>
            {recipe.ingredients.map((ingredient) => (
              <li key={ingredient}>{ingredient}</li>
            ))}
          </ul>
        </div>

        <div>
          <h2>Instructions</h2>
          <ol>
            {recipe.instructions.map((instruction, index) => (
              <li key={index}>{instruction}</li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}
