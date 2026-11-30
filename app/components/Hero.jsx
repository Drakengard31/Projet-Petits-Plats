import SearchBar from "./SearchBar";
import Header from "./Header";

export default function Hero({ search, onSearchChange }) {
    return (
        <section className="hero">
            <Header />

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
        </section>
    );
}