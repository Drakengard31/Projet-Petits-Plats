
"use client";

import { useState } from "react";

export default function TagFilters({  recipeCount, ingredients,appliances, ustensils,selectedIngredients, selectedAppliances, selectedUstensils, onToggleIngredient, onToggleAppliance, onToggleUstensil }) {
    const [isOpen, setIsOpen] = useState(false);
    const [ingredientSearch, setIngredientSearch] = useState("");

    const [isApplianceOpen, setIsApplianceOpen] = useState(false);
    const [isUstensilOpen, setIsUstensilOpen] = useState(false);
    const [applianceSearch, setApplianceSearch] = useState("");
    const [ustensilSearch, setUstensilSearch] = useState("");


    const filteredIngredients = ingredients.filter((ingredient) =>
        ingredient.includes(ingredientSearch.toLowerCase())
    );
    const filteredAppliances = appliances.filter((appliance) =>
        appliance.includes(applianceSearch.toLowerCase())
    );

    const filteredUstensils = ustensils.filter((ustensil) =>
        ustensil.includes(ustensilSearch.toLowerCase())
    );

    return (
        <div className="filters">
            <div className="ingredient-filter">
                <button
                    className={isOpen ? "filter-button is-open" : "filter-button"}
                    onClick={() => setIsOpen(!isOpen)}
                >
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
                                    className={
                                        selectedIngredients.includes(ingredient)
                                            ? "is-selected"
                                            : ""
                                    }
                                    onClick={() => onToggleIngredient(ingredient)}
                                    style={{ cursor: "pointer" }}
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
                <button
                    className={isApplianceOpen ? "filter-button is-open" : "filter-button"}
                    onClick={() => setIsApplianceOpen(!isApplianceOpen)}
                >
                    Appareils
                </button>


                {isApplianceOpen && (
                    <div className="appliance-dropdown">
                        <input
                            type="search"
                            placeholder="Rechercher un appareil..."
                            value={applianceSearch}
                            onChange={(event) =>
                                setApplianceSearch(event.target.value)
                            }
                        />

                        <ul>
                            {filteredAppliances.map((appliance) => (
                                <li
                                    key={appliance}
                                    className={
                                        selectedAppliances.includes(appliance)
                                            ? "is-selected"
                                            : ""
                                    }
                                    onClick={() => onToggleAppliance(appliance)}
                                    style={{ cursor: "pointer" }}
                                >
                                    {appliance}
                                    {selectedAppliances.includes(appliance) && " ✓"}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
                </div>


            <div className="ustensil-filter">
                <button
                    className={isUstensilOpen ? "filter-button is-open" : "filter-button"}
                    onClick={() => setIsUstensilOpen(!isUstensilOpen)}
                >
                    Ustensiles
                </button>

                {isUstensilOpen && (
                    <div className="ustensil-dropdown">
                        <input
                            type="search"
                            placeholder="Rechercher un ustensile..."
                            value={ustensilSearch}
                            onChange={(event) =>
                                setUstensilSearch(event.target.value)
                            }
                        />

                        <ul>
                            {filteredUstensils.map((ustensil) => (
                                <li
                                    key={ustensil}
                                    className={
                                        selectedUstensils.includes(ustensil)
                                            ? "is-selected"
                                            : ""
                                    }
                                    onClick={() => onToggleUstensil(ustensil)}
                                    style={{ cursor: "pointer" }}
                                >
                                    {ustensil}
                                    {selectedUstensils.includes(ustensil) && " ✓"}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>

            <div className="selected-tags">
                {selectedIngredients.map((ingredient) => (
                    <button
                        key={`ingredient-${ingredient}`}
                        className="selected-tag"
                        onClick={() => onToggleIngredient(ingredient)}
                    >
                        {ingredient}
                        <span>×</span>
                    </button>
                ))}

                {selectedAppliances.map((appliance) => (
                    <button
                        key={`appliance-${appliance}`}
                        className="selected-tag"
                        onClick={() => onToggleAppliance(appliance)}
                    >
                        {appliance}
                        <span>×</span>
                    </button>
                ))}

                {selectedUstensils.map((utensil) => (
                    <button
                        key={`utensil-${utensil}`}
                        className="selected-tag"
                        onClick={() => onToggleUstensil(utensil)}
                    >
                        {utensil}
                        <span>×</span>
                    </button>
                ))}
            </div>


            <span>{recipeCount} recettes</span>
        </div>
    );
}
