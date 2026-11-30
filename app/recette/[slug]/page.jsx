
import recipes from "../../data/recipes.json";

export default async function RecipePage({ params }) {
    const { slug } = await params;

    const recipe = recipes.find(
        (item) => item.slug === slug
    );

    if (!recipe) {
        return <h1>Recette introuvable</h1>;
    }

    return (
        <>
            <header className="recipe-header">
                <a href="/" aria-label="Retour à l'accueil">
                    <img
                        src="/images/logo.webp.png"
                        alt="Les Petits Plats"
                        className="recipe-header__logo"
                    />
                </a>
            </header>

            <main className="recipe-detail">
                <div className="recipe-detail__image">
                    <img
                        src={`/images/${recipe.image}`}
                        alt={recipe.name}
                    />
                </div>

                <div className="recipe-detail__content">
                    <h1>{recipe.name}</h1>

                    <section className="recipe-detail__section">
                        <h2>TEMPS DE PRÉPARATION</h2>
                        <span className="recipe-detail__time">
                            {recipe.time}min
                        </span>
                    </section>

                    <section className="recipe-detail__section">
                        <h2>INGRÉDIENTS</h2>

                        <ul className="recipe-detail__ingredients">
                            {recipe.ingredients.map((item, index) => (
                                <li key={`${recipe.id}-${index}`}>
                                    <span>{item.ingredient}</span>
                                    <span>
                                        {item.quantity ?? ""}
                                        {item.unit || item.unite
                                            ? ` ${item.unit || item.unite}`
                                            : ""}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section className="recipe-detail__section">
                        <h2>USTENSILES NÉCESSAIRES</h2>
                        <ul>
                            {recipe.ustensils.map((item, index) => (
                                <li key={index}>{item}</li>
                            ))}
                        </ul>
                    </section>

                    <section className="recipe-detail__section">
                        <h2>APPAREILS NÉCESSAIRES</h2>
                        <p>{recipe.appliance}</p>
                    </section>

                    <section className="recipe-detail__section">
                        <h2>RECETTE</h2>
                        <p className="recipe-detail__description">
                            {recipe.description}
                        </p>
                    </section>
                </div>
            </main>

            <footer className="recipe-footer">
                Copyright © 2025 - Les Petits Plats
            </footer>
        </>
    );
}
