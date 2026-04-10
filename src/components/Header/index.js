import { Link } from 'react-router-dom';
import './header.css';

function Header() {
    return(
        <header>
            <Link className="logo" to="/">Lucas Flix</Link>
            <Link className="favoritos" to="/favoritos">Meus Filmes</Link>
            <Link className="favoritos" to="/login">Login</Link>
        </header>
    );
}

export default Header;