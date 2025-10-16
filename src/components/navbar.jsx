function Navbar() {
    return(
        <nav className="containerNavbar">
            <section className="containerNavbarInner">
                <picture className="contLogo"><img src="/img/logoBlanco.png" alt="logo" /></picture>

                <input type="checkbox" id="menu-toggle" class="menu-toggle" />
                <label for="menu-toggle" class="menu-icon"><i class="bi bi-list"></i></label>

                <ul class="contMenu">
                    <li><a href="#">Inicio</a></li>
                    <li><a href="#">Servicios</a></li>
                    <li><a href="#">Equipo</a></li>
                    <li><a href="#">Contacto</a></li>
                </ul>
            </section>
            
        </nav>
    );
    
}

export default Navbar