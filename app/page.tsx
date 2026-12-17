
import Link from "next/link";
import styles from "./page.module.css";
import { Recipe } from "./data/recipe";

const recipes = [
  {
    id: 1,
    title: "Margherita Pizza",
    category: "Italian",
    time: "25 min",
    emoji: "🍕",
    description: "Classic pizza with tomato, mozzarella and fresh basil.",
  },
  {
    id: 2,
    title: "Chicken Biryani",
    category: "Indian",
    time: "45 min",
    emoji: "🍛",
    description: "Aromatic basmati rice cooked with flavourful spices.",
  },
  {
    id: 3,
    title: "Fluffy Pancakes",
    category: "Breakfast",
    time: "20 min",
    emoji: "🥞",
    description: "Soft and fluffy pancakes for a perfect morning.",
  },
];

export default function Home() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link href="/" className={styles.logo}>
          Next<span>Bites</span>
        </Link>

        <nav className={styles.nav}>
          <a href="#home">Home</a>
          <a href="#recipes">Recipes</a>
          <a href="#about">About</a>
        </nav>

        <a href="#recipes" className={styles.headerButton}>
          Explore Recipes
        </a>
      </header>

      <section id="home" className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>FRESH IDEAS. DELICIOUS MEALS.</p>

          <h1>
            Discover recipes
            <br />
            worth <span>sharing.</span>
          </h1>

          <p className={styles.heroText}>
            Find your next favourite meal with simple, delicious recipes
            made for every kind of food lover.
          </p>

          <a href="#recipes" className={styles.primaryButton}>
            Explore Recipes →
          </a>
        </div>

        <div className={styles.heroArt}>
          <span>🍝</span>
          <div className={styles.artLabel}>
            <strong>Made with love</strong>
            <small>One recipe at a time</small>
          </div>
        </div>
      </section>

      <section id="recipes" className={styles.recipes}>
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>WHAT'S COOKING?</p>
            <h2>Popular Recipes</h2>
          </div>

          <p>Something delicious is waiting for you.</p>
        </div>

        <div className={styles.recipeGrid}>
          {recipes.map((recipe) => (
            <article className={styles.card} key={recipe.id}>
              <div className={styles.cardArt}>
                <span>{recipe.emoji}</span>
              </div>

              <div className={styles.cardContent}>
                <div className={styles.cardMeta}>
                  <span>{recipe.category}</span>
                  <span>◷ {recipe.time}</span>
                </div>

                <h3>{recipe.title}</h3>
                <p>{recipe.description}</p>

                <a
                  href={`/recipe/${recipe.id}`}
                  className={styles.recipeLink}
                >
                  View Recipe →
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className={styles.about}>
        <p className={styles.eyebrow}>OUR LITTLE KITCHEN</p>
        <h2>Good food brings people together.</h2>
        <p>
          NextBites helps you discover simple and delicious recipes
          to make every meal special.
        </p>
      </section>

      <footer className={styles.footer}>
        <a href="/" className={styles.logo}>
          Next<span>Bites</span>
        </a>
        <p>Made with ♥ for food lovers.</p>
        <p>© 2026 NextBites. All rights reserved.</p>
      </footer>
    </main>
  );
}
