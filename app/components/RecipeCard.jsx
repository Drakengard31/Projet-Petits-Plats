import Image from "next/image";
import Link from "next/link";

export default function RecipeCard({ recipe }) {
    return (
        <Link
            href={`/recette/${recipe.slug}`}
            className="recipe-card-link"
        >
            <article className="recipe-card">
                <div className="recipe-card__image-container">
                    <Image
                        src={`/images/${recipe.image}`}
                        alt={recipe.name}
                        fill
                        sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
                        className="recipe-card__image"
                    />

                    <span className="recipe-card__time">
                        {recipe.time} min
                    </span>
                </div>

                <div className="recipe-card__content">
                    <h2>{recipe.name}</h2>

                    <h3>RECETTE</h3>
                    <p>{recipe.description}</p>

                    <h3>INGRÉDIENTS</h3>

                    <ul className="ingredients-list">
                        {recipe.ingredients.map((item, index) => (
                            <li key={`${recipe.id}-${index}`}>
                                <span>{item.ingredient}</span>
                                <span>
                                    {item.quantity ?? ""}
                                    {item.unit ? ` ${item.unit}` : ""}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            </article>
        </Link>
    );
}

