import { Link } from 'react-router-dom';

function NavBar() {
    return (
        <nav>
            <ul>
                <li><Link to="/">Início</Link></li>
                <li><Link to="/galeria">Galeria</Link></li>
                <li><Link to="/inquerito">Inquérito</Link></li>
                <li><Link to="/form">Candidatura a Voluntário</Link></li>
                <li><Link to="/bilhetes">Comprar Bilhetes</Link></li>
            </ul>
        </nav>
    );
}

export default NavBar;