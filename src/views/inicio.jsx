import Navbar from "../components/navbar";

function Inicio() {
  return (
    <section>
      
        <Navbar/>
        
      <section className="inicioHero">
        <picture><img src="/img/heroinicio.png" alt="" /></picture>
        <a className="actionCall">
          Cotiza con nosotros
        </a>
      </section>

      <section className="message">
        <div className="messageInner">
          <p>Cada pareja tiene una historia que contar, y estamos aquí para ayudarte a narrarla. Con dedicación y amor, haremos que tu boda sea tan especial como tu amor.</p>
        </div>
        
      </section>

      <section className="biography">
        <div className="biographyInner">
          <div className="biographyText"><p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Incidunt facilis alias sapiente quae nihil, assumenda aperiam at rem odit fuga delectus. Alias repellat ut quae velit neque porro officia dicta veniam explicabo veritatis illo, quibusdam nulla nihil assumenda reprehenderit fuga nesciunt deleniti ipsa libero omnis, earum qui. Sint, reiciendis error.</p></div>
          <picture><img src="/img/biografia.png" alt="" /></picture>
        </div>
      </section>

      <section className="serviceStage">
        <div className="serviceStageInner">
          <div className="serviceStageCard">
            <i class="bi bi-clipboard2-data"></i>
            <p>Planificación completa</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis, molestias!</p>
          </div>
          <div className="serviceStageCard">
            <i class="bi bi-chat-left-dots-fill"></i>
            <p>Coordinación del día</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis, molestias!</p>
          </div>
          <div className="serviceStageCard">
            <i class="bi bi-cake"></i>
            <p>Diseño y decoración</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis, molestias!</p>
          </div>
          <div className="serviceStageCard">
            <i class="bi bi-clipboard2-check"></i>
            <p>Asesoría personalizada</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis, molestias!</p>
          </div>
        </div>
      </section>

      <section className="galery">
        <div className="galeryInner">
          <section class="collage">
              <div class="gal gal1"><img src="/img/p1.png" alt="" /></div>
              <div class="gal gal2"><img src="/img/p2.png" alt="" /></div>
              <div class="gal gal3"><img src="/img/p3.png" alt="" /></div>
              <div class="gal gal4"><img src="/img/p4.png" alt="" /></div>
              <div class="gal gal5"><img src="/img/p5.png" alt="" /></div>
              <div class="gal gal6"><img src="/img/p6.png" alt="" /></div>
              <div class="gal gal7"><img src="/img/p7.png" alt="" /></div>
              <div class="gal gal8"><img src="/img/p8.png" alt="" /></div>                    
          </section>
        </div>
      </section>

      <section className="testimony">
        <div className="testimonyInner">
          <div className="testimonyTitle">            
            <span className="line"></span>
            <h2>Testimonios</h2>
            <span className="line"></span>
          </div>
          <div className="containerCards"> 
            <div className="card">
              <img src="/img/p8.png" alt="" />
              <div className="cardText">
                holi
              </div>
            </div>
            <div className="card">
              <img src="/img/p8.png" alt="" />
            </div>
            <div className="card">
              <img src="/img/p8.png" alt="" />
            </div>
          </div>
        </div>
      </section>

      <section className="close">
        parecido a un hero
      </section>

      <footer>Componente</footer>

    </section>
  );
}

export default Inicio;
