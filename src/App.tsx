import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import NavBar from './components/NavBar';
import Countdown from './components/Countdown';
import Gallery from './components/Gallery';
import EntityGallery from './components/EntityGallery';
import SurveyForm from './components/SurveyForm';
import SurveyResults from './components/SurveyResults';
import Agenda from './components/Agenda';
import News from './components/News';
import Footer from './components/Footer';
import VolunteerForm from './components/VolunteerForm';
import TicketOffice from './components/TicketOffice';
import SuccessPage from './components/SuccessPage';

// Página Inicial atualizada com o Slideshow
const HomePage = () => (
  <section>
    <Countdown />
    <h2>Bem-vindo ao Festival</h2>
    <article>
        <h3>Sobre o Evento</h3>
        <p>O evento ocorrerá entre os dias 10 e 12 de Julho.</p>
    </article>
    <Agenda />
    <News />
  </section>
);

const GalleryPage = () => (
  <section>
    <h2>Galeria do Evento</h2>
    <Gallery />
    <EntityGallery />
  </section>
);

function App() {
  return (
    <>
      <Header />
      <NavBar />
      <main>
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/galeria" element={<GalleryPage />} />
            <Route path="/inquerito" element={<SurveyForm />} />
            <Route path="/resultados" element={<SurveyResults />} />
            <Route path="/form" element={<VolunteerForm />} />
            <Route path="/bilhetes" element={<TicketOffice />} />
            
            <Route 
                path="/sucesso-voluntario" 
                element={<SuccessPage message="Obrigado pela sua candidatura!" />} 
            />
            <Route 
                path="/sucesso-bilhetes" 
                element={<SuccessPage message="Compra realizada com sucesso!" />} 
            />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;