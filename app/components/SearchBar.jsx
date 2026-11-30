
export default function SearchBar({
                                      search = "",
                                      onSearchChange = () => {},
                                  }) {
    return (
        <form
            className="search-bar"
            onSubmit={(event) => event.preventDefault()}
        >
            <input
                type="search"
                placeholder="Rechercher une recette, un ingrédient, ..."
                className="search-bar__input"
                value={search}
                onChange={(event) => onSearchChange(event.target.value)}
            />

            <button
                type="submit"
                className="search-bar__button"
                aria-label="Rechercher"
            >
                <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                >
                    <circle cx="10.5" cy="10.5" r="7.5" />
                    <line x1="16" y1="16" x2="22" y2="22" />
                </svg>
            </button>
        </form>
    );
}
