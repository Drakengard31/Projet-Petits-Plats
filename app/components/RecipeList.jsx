
import RecipeCard from "./RecipeCard";

export default function RecipeList({ recipes }) {
    return (
        <section className="recipes-section">
            {recipes.length > 0 ? (
                <div className="recipes-grid">
                    {recipes.map((recipe) => (
                        <RecipeCard
                            key={recipe.id}
                            recipe={recipe}
                        />
                    ))}
                </div>
            ) : (
                <p className="no-recipes">
                    Aucune recette ne correspond à votre recherche.
                    Essayez de modifier vos critères.
                </p>
            )}
        </section>
    );
}

