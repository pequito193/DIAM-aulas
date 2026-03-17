import Entity from './Entity';
import entitiesData from '../data/entities.json';
import bluelight from '../assets/images/bluelight.jpg';
import techBg from '../assets/images/tech-background.jpg';
import pexels from '../assets/images/pexels.jpg';

// Mapear os nomes das imagens do JSON para as importações
const imageMap: Record<string, string> = {
    'bluelight.jpg': bluelight,
    'tech-background.jpg': techBg,
    'pexels.jpg': pexels
};

function EntityGallery() {
    return (
        <article>
            <h3>Entidades Participantes</h3>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
                {entitiesData.map((entity, index) => (
                    <Entity 
                        key={index}
                        nome={entity.nome}
                        imagem={imageMap[entity.imagem]}
                        descricao={entity.descricao}
                        dataHora={entity.dataHora}
                    />
                ))}
            </div>
        </article>
    );
}

export default EntityGallery;