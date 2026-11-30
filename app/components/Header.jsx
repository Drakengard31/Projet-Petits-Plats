
import Image from "next/image";

export default function Header() {
    return (
        <header className="site-header">
            <Image
                src="/images/logo.webp.png"
                alt="Les Petits Plats"
                width={250}
                height={50}
                className="site-header__logo"
                priority
            />
        </header>
    );
}
