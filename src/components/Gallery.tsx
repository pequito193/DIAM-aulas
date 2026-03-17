import { useState } from 'react';
import bluelight from '../assets/images/bluelight.jpg';
import techBg from '../assets/images/tech-background.jpg';
import greenYellowLight from '../assets/images/green-yellow-light.jpg';

function Gallery() {
    const images = [bluelight, techBg, greenYellowLight];
    const [currentIndex, setCurrentIndex] = useState(0);

    const handleNext = () => {
        // Se estiver na última imagem, volta à primeira (índice 0)
        setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    };
    
    const handlePrev = () => {
        // Se estiver na primeira imagem, vai para a última
        setCurrentIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1));
    };

    return (
        <article style={{ textAlign: 'center' }}>
            <h3>Galeria do Festival</h3>
            <div style={{ position: 'relative', maxWidth: '600px', margin: 'auto' }}>
                
                <img 
                    id="img-slide" 
                    src={images[currentIndex]} 
                    alt={`Slide ${currentIndex + 1}`} 
                    style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '8px', boxShadow: '0 4px 8px rgba(0,0,0,0.2)' }} 
                />
                
                <div style={{ marginTop: '15px' }}>
                    <button 
                        onClick={handlePrev} 
                        style={{ padding: '8px 15px', cursor: 'pointer', marginRight: '10px' }}
                    >
                        &#10094; Anterior
                    </button>
                    <button 
                        onClick={handleNext} 
                        style={{ padding: '8px 15px', cursor: 'pointer' }}
                    >
                        Próximo &#10095;
                    </button>
                </div>
                
                <p style={{ fontSize: '0.9em', color: '#666', marginTop: '10px' }}>
                    Imagem {currentIndex + 1} de {images.length}
                </p>
            </div>
        </article>
    );
}

export default Gallery;