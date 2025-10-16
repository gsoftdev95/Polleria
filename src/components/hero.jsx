import { Link } from "react-router-dom";

function Hero() {
    return(
        <>
            <section className="containHero">
                <video src="/video/videoMain.webm" autoPlay loop muted playsInline />
                <div className="containerTextHero">
                    <div className="HeroLogo"><img src="/img/logoBlanco.png" alt="" /></div>
                    <div className="HeroMessage">“Cada detalle, un recuerdo eterno”</div>
                    <Link to="/inicio" className="HeroButton">
                        Haz realidad tu sueño
                    </Link>
                </div>
            </section>
        </>
    );
}

export default Hero;