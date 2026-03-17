import Header from './components/Header';
import Countdown from './components/Countdown';
import Gallery from './components/Gallery';
import EntityGallery from './components/EntityGallery';
import SurveyForm from './components/SurveyForm';
import Agenda from './components/Agenda';
import News from './components/News';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Header />
      <main>
        <section>
            <Countdown />
            <Gallery />
            <h2>Bem-vindo ao Festival</h2>
            <article>
                <h3>Sobre o Evento</h3>
                <p>O evento ocorrerá entre os dias 10 e 12 de Julho.</p>
            </article>
            <Agenda />
            <EntityGallery />
            <SurveyForm />
        </section>
        <News />
      </main>
      <Footer />
    </>
  );
}

export default App;