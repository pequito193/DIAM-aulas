import NavBar from './NavBar';
import logo from '../assets/images/books.png';
import bgImage from '../assets/images/tech-background.jpg';

function Header() {
    return (
        <header style={{ backgroundImage: `url(${bgImage})` }}>
            <section>
                <img src={logo} alt="logo"/>
                <h1>Festival 2026</h1>
            </section>
            <section>
                <h2>Grande Festival de Tecnologia 2026</h2>
                <p>O maior evento tecnológico do ano</p>
            </section>
            <NavBar />
        </header>
    );
}

export default Header;