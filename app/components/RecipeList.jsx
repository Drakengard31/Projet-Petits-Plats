import RecipeCard from "./RecipeCard";

export default function RecipeList({ recipes }) {
    if (recipes.length === 0) {
        return (
            <p className="no-recipes">
                Aucune recette ne correspond à votre recherche.
            </p>
        );
    }

    return (
        <section className="recipes-section">
            <div className="recipes-grid">
                {recipes.map((recipe) => (
                    <RecipeCard
                        key={recipe.id}
                        recipe={recipe}
                    />
                ))}
            </div>
        </section>
    );
}
