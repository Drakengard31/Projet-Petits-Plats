
import { Suspense } from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import recipes from "../../data/recipes.json";

export default function RecipePage({ params }) {
    return (
        <Suspense fallback={<p>Chargement de la recette...</p>}>
            <RecipeContent params={params} />
        </Suspense>
    );
}

async function RecipeContent({ params }) {
    const { slug } = await params;

    const recipe = recipes.find(
        (item) => item.slug === slug
    );

    if (!recipe) {
        notFound();
    }

    return (
        <>
            <header className="recipe-header">
                <Link href="/" aria-label="Retour à l'accueil">
                    <Image
                        src="/images/logo.webp.png"
                        alt="Les Petits Plats"
                        width={170}
                        height={50}
                        className="recipe-header__logo"
                    />
                </Link>
            </header>

            <main className="recipe-detail">
                <div className="recipe-detail__image">
                    <Image
                        src={`/images/${recipe.image}`}
                        alt={recipe.name}
                        width={600}
                        height={700}
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="recipe-detail__image"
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
