import SearchBar from "./SearchBar";

export default function Hero({ search, onSearchChange }) {
    return (
        <header className="hero">
            <div className="hero__content">
                <h1>
                    DÉCOUVREZ NOS RECETTES
                    <br />
                    DU QUOTIDIEN, SIMPLES ET DÉLICIEUSES
                </h1>

                <SearchBar
                    search={search}
                    onSearchChange={onSearchChange}
                />
            </div>
        </header>
    );
}