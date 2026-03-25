import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

function SurveyResults() {
    const location = useLocation();
    const navigate = useNavigate();
    const [acumulado, setAcumulado] = useState<Record<string, number>>({});
    
    const respostaSubmetida = location.state?.resposta;

    useEffect(() => {
        // Ler do local storage
        const stored = JSON.parse(localStorage.getItem('surveyResults') || '{}');
        setAcumulado(stored);
    }, []);

    return (
        <article className='centered' style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px' }}>
            <h2>Obrigado pelo teu voto!</h2>
            
            <p>A tua empresa favorita: <strong>{respostaSubmetida || 'Nenhuma'}</strong></p>

            <hr style={{ margin: '20px 0' }} />

            <h3>Resultados acumulados:</h3>
            <ul>
                <li>Tech Innovators: {acumulado['Tech Innovators'] || 0} votos</li>
                <li>Future Web: {acumulado['Future Web'] || 0} votos</li>
                <li>Cyber Security Pro: {acumulado['Cyber Security Pro'] || 0} votos</li>
            </ul>

            <button 
                onClick={() => navigate('/inquerito')}
                style={{ backgroundColor: '#2196F3', color: 'white', border: 'none', padding: '10px', marginTop: '15px', borderRadius: '4px', cursor: 'pointer' }}
            >
                Voltar ao Inquérito
            </button>
        </article>
    );
}

export default SurveyResults;