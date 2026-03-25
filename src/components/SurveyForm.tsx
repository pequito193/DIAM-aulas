import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function SurveyForm() {
    const [selectedOption, setSelectedOption] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (selectedOption) {
            // 1. Guardar resultados acumulados na Local Storage
            const savedResults = JSON.parse(localStorage.getItem('surveyResults') || '{}');
            savedResults[selectedOption] = (savedResults[selectedOption] || 0) + 1;
            localStorage.setItem('surveyResults', JSON.stringify(savedResults));

            // 2. Navegar para a página de resultados passando a opção
            navigate('/resultados', { state: { resposta: selectedOption } });
        } else {
            alert('Por favor, seleciona uma opção antes de submeter.');
        }
    };

    return (
        <article className='centered'>
            <h3>Inquérito de Satisfação</h3>
            <form onSubmit={handleSubmit}>
                <fieldset style={{ border: '1px solid #ccc', borderRadius: '4px', padding: '15px' }}>
                    <legend style={{ color: '#2196F3', fontWeight: 'bold' }}>Qual foi a tua empresa favorita?</legend>
                    
                    <div style={{ marginBottom: '10px' }}>
                        <input type="radio" id="tech" name="empresa" value="Tech Innovators" onChange={(e) => setSelectedOption(e.target.value)} />
                        <label htmlFor="tech" style={{ marginLeft: '8px' }}>Tech Innovators</label>
                    </div>
                    
                    <div style={{ marginBottom: '10px' }}>
                        <input type="radio" id="future" name="empresa" value="Future Web" onChange={(e) => setSelectedOption(e.target.value)} />
                        <label htmlFor="future" style={{ marginLeft: '8px' }}>Future Web</label>
                    </div>
                    
                    <div style={{ marginBottom: '10px' }}>
                        <input type="radio" id="cyber" name="empresa" value="Cyber Security Pro" onChange={(e) => setSelectedOption(e.target.value)} />
                        <label htmlFor="cyber" style={{ marginLeft: '8px' }}>Cyber Security Pro</label>
                    </div>

                    <button type="submit" style={{ backgroundColor: '#4CAF50', color: 'white', border: 'none', padding: '10px 20px', cursor: 'pointer', borderRadius: '4px', marginTop: '10px' }}>
                        Submeter
                    </button>
                </fieldset>
            </form>
        </article>
    );
}

export default SurveyForm;