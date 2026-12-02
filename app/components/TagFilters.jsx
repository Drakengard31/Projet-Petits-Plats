
"use client";

import { useState } from "react";

function SearchIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10.8" cy="10.8" r="6.8" />
            <path d="m16 16 5 5" />
        </svg>
    );
}

export default function TagFilters({
                                       recipeCount,
                                       ingredients,
                                       appliances,
                                       ustensils,
                                       selectedIngredients,
                                       selectedAppliances,
                                       selectedUstensils,
                                       onToggleIngredient,
                                       onToggleAppliance,
                                       onToggleUstensil,
                                   }) {
    const [isOpen, setIsOpen] = useState(false);
    const [isApplianceOpen, setIsApplianceOpen] = useState(false);
    const [isUstensilOpen, setIsUstensilOpen] = useState(false);

    const [ingredientSearch, setIngredientSearch] = useState("");
    const [applianceSearch, setApplianceSearch] = useState("");
    const [ustensilSearch, setUstensilSearch] = useState("");

    const filteredIngredients = ingredients.filter((ingredient) =>
        ingredient.toLowerCase().includes(ingredientSearch.toLowerCase())
    );

    const filteredAppliances = appliances.filter((appliance) =>
        appliance.toLowerCase().includes(applianceSearch.toLowerCase())
    );

    const filteredUstensils = ustensils.filter((ustensil) =>
        ustensil.toLowerCase().includes(ustensilSearch.toLowerCase())
    );

    return (
        <div className="filters">
            <div className="ingredient-filter">
                <button
                    className={isOpen ? "filter-button is-open" : "filter-button"}
                    onClick={() => setIsOpen(!isOpen)}
                    aria-expanded={isOpen}
                >
                    Ingrédients
                </button>

                {isOpen && (
                    <div className="ingredient-dropdown">
                        <div className="filter-search">
                            <input
                                type="search"
                                placeholder="Rechercher..."
                                value={ingredientSearch}
                                onChange={(event) =>
                                    setIngredientSearch(event.target.value)
                                }
                            />
                            <SearchIcon />
                        </div>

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
                    className={
                        isApplianceOpen ? "filter-button is-open" : "filter-button"
                    }
                    onClick={() => setIsApplianceOpen(!isApplianceOpen)}
                    aria-expanded={isApplianceOpen}
                >
                    Appareils
                </button>

                {isApplianceOpen && (
                    <div className="appliance-dropdown">
                        <div className="filter-search">
                            <input
                                type="search"
                                placeholder="Rechercher..."
                                value={applianceSearch}
                                onChange={(event) =>
                                    setApplianceSearch(event.target.value)
                                }
                            />
                            <SearchIcon />
                        </div>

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
                    className={
                        isUstensilOpen ? "filter-button is-open" : "filter-button"
                    }
                    onClick={() => setIsUstensilOpen(!isUstensilOpen)}
                    aria-expanded={isUstensilOpen}
                >
                    Ustensiles
                </button>

                {isUstensilOpen && (
                    <div className="ustensil-dropdown">
                        <div className="filter-search">
                            <input
                                type="search"
                                placeholder="Rechercher..."
                                value={ustensilSearch}
                                onChange={(event) =>
                                    setUstensilSearch(event.target.value)
                                }
                            />
                            <SearchIcon />
                        </div>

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

                {selectedUstensils.map((ustensil) => (
                    <button
                        key={`ustensil-${ustensil}`}
                        className="selected-tag"
                        onClick={() => onToggleUstensil(ustensil)}
                    >
                        {ustensil}
                        <span>×</span>
                    </button>
                ))}
            </div>

            <span className="recipe-count">{recipeCount} recettes</span>
        </div>
    );
}
