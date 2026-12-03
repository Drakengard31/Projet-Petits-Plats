"use client"

import recipes from "./data/recipes.json"
import RecipeList from "./components/RecipeList";
import Hero from "./components/Hero";
import TagFilters from "./components/TagFilters";
import { useState } from "react";
import Footer from "./components/Footer";


export default function Home () {
    const [search, setSearch] = useState("");
    const [selectedIngredients, setSelectedIngredients] = useState([]);
    const [selectedAppliances, setSelectedAppliances] = useState([]);
    const [selectedUstensils, setSelectedUstensils] = useState([]);


    const filteredRecipes = recipes.filter((recipe) => {
        const searchText = search.trim().toLowerCase();

        const nameMatch = recipe.name.toLowerCase().includes(searchText);

        const descriptionMatch = recipe.description
            .toLowerCase()
            .includes(searchText);

        const ingredientMatch = recipe.ingredients.some((item) =>
            item.ingredient.toLowerCase().includes(searchText)
        );

        const matchesSearch =
            searchText.length < 3 ||
            nameMatch ||
            descriptionMatch ||
            ingredientMatch;

        const matchesIngredients = selectedIngredients.every((selectedIngredient) =>

            recipe.ingredients.some((item) =>
                item.ingredient.trim().toLowerCase() === selectedIngredient
            )
        );
        const matchesAppliances = selectedAppliances.every((selectedAppliance) =>
            recipe.appliance.trim().toLowerCase() === selectedAppliance
        );

        const matchesUstensils = selectedUstensils.every((selectedUstensil) =>
            recipe.ustensils.some(
                (ustensil) => ustensil.trim().toLowerCase() === selectedUstensil
            )
        );

        return (
            matchesSearch &&
            matchesIngredients &&
            matchesAppliances &&
            matchesUstensils
        );
    });
    const allIngredients = [
        ...new Set(
            filteredRecipes.flatMap((recipe) =>
                recipe.ingredients.map((item) =>
                    item.ingredient.trim().toLowerCase()
                )
            )
        ),
    ];
    const allAppliances = [
        ...new Set(
            filteredRecipes.map((recipe) =>
                recipe.appliance.trim().toLowerCase()
            )
        ),
    ];
    const allUstensils = [
        ...new Set(
            filteredRecipes.flatMap((recipe) =>
                recipe.ustensils.map((ustensil) =>
                    ustensil.trim().toLowerCase()
                )
            )
        ),
    ];


    return (
      <>


      <main>
      <Hero
          search={search}
          onSearchChange={setSearch}
      />

          <TagFilters
              recipeCount={filteredRecipes.length}

              ingredients={allIngredients}
              appliances={allAppliances}
              ustensils={allUstensils}

              selectedIngredients={selectedIngredients}
              selectedAppliances={selectedAppliances}
              selectedUstensils={selectedUstensils}

              onToggleIngredient={(ingredient) => {
                  setSelectedIngredients((previous) =>
                      previous.includes(ingredient)
                          ? previous.filter((item) => item !== ingredient)
                          : [...previous, ingredient]
                  );
              }}

              onToggleAppliance={(appliance) => {
                  setSelectedAppliances((previous) =>
                      previous.includes(appliance)
                          ? previous.filter((item) => item !== appliance)
                          : [...previous, appliance]
                  );
              }}

              onToggleUstensil={(ustensil) => {
                  setSelectedUstensils((previous) =>
                      previous.includes(ustensil)
                          ? previous.filter((item) => item !== ustensil)
                          : [...previous, ustensil]
                  );
              }}
          />

          <RecipeList recipes={filteredRecipes} />
      </main>

          <Footer />
        </>
  );
}