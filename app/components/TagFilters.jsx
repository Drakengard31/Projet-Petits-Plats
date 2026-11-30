
"use client";

import { useState } from "react";

export default function TagFilters({  recipeCount, ingredients,appliances, ustensils,selectedIngredients, selectedAppliances, selectedUstensils, onToggleIngredient, onToggleAppliance, onToggleUstensil }) {
    const [isOpen, setIsOpen] = useState(false);
    const [ingredientSearch, setIngredientSearch] = useState("");

    const [isApplianceOpen, setIsApplianceOpen] = useState(false);
    const [isUstensilOpen, setIsUstensilOpen] = useState(false);


    const filteredIngredients = ingredients.filter((ingredient) =>
        ingredient.includes(ingredientSearch.toLowerCase())
    );

    return (
        <div className="filters">
            <div className="ingredient-filter">
                <button onClick={() => setIsOpen(!isOpen)}>
                    Ingrédients
                </button>

                {isOpen && (
                    <div className="ingredient-dropdown">
                        <input
                            type="search"
                            placeholder="Rechercher un ingrédient..."
                            value={ingredientSearch}
                            onChange={(event) =>
                                setIngredientSearch(event.target.value)
                            }
                        />

                        <ul>
                            {filteredIngredients.map((ingredient) => (
                                <li
                                    key={ingredient}
                                    onClick={() => onToggleIngredient(ingredient)}
                                    style={{
                                        cursor: "pointer",
                                        fontWeight: selectedIngredients.includes(ingredient) ? "bold" : "normal"
                                    }}
                                >
                                    {ingredient}
                                    {selectedIngredients.includes(ingredient) && " ✓"}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>

            <div className="appliance-filter">
                <button onClick={() => setIsApplianceOpen(!isApplianceOpen)}>
                    Appareils
                </button>

                {isApplianceOpen && (
                    <ul>
                        {appliances.map((appliance) => (
                            <li
                                key={appliance}
                                onClick={() => onToggleAppliance(appliance)}
                                style={{
                                    cursor: "pointer",
                                    fontWeight: selectedAppliances.includes(appliance) ? "bold" : "normal"
                                }}
                            >
                                {appliance}
                                {selectedAppliances.includes(appliance) && " ✓"}
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            <div className="ustensil-filter">
                <button onClick={() => setIsUstensilOpen(!isUstensilOpen)}>
                    Ustensiles
                </button>

                {isUstensilOpen && (
                    <ul>
                        {ustensils.map((ustensil) => (
                            <li
                                key={ustensil}
                                onClick={() => onToggleUstensil(ustensil)}
                                style={{
                                    cursor: "pointer",
                                    fontWeight: selectedUstensils.includes(ustensil) ? "bold" : "normal"
                                }}
                            >
                                {ustensil}
                                {selectedUstensils.includes(ustensil) && " ✓"}
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            <span>{recipeCount} recettes</span>
        </div>
    );
}
