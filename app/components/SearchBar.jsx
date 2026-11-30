
export default function SearchBar({
                                      search = "",
                                      onSearchChange = () => {},
                                  }) {
    return (
        <input
            type="search"
            placeholder="Rechercher une recette, un ingrédient..."
            className="search-bar"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
        />
    );
}
