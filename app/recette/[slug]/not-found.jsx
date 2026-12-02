
import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
    return (
        <>
            <main className="not-found">
                <header className="not-found__header">
                    <Link href="/" aria-label="Retour à l'accueil">
                        <Image
                            src="/images/logo.webp.png"
                            alt="Les Petits Plats"
                            width={250}
                            height={75}
                            priority
                        />
                    </Link>
                </header>

                <div className="not-found__content">
                    <h1>404 :(</h1>
                    <p>
                        La page que vous demandez est introuvable.
                    </p>
                </div>
            </main>

            <footer className="recipe-footer">
                Copyright © 2025 - Les Petits Plats
            </footer>
        </>
    );
}
