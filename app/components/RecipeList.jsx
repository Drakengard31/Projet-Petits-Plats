
import RecipeCard from "./RecipeCard";

export default function RecipeList({ recipes }) {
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
