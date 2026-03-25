import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const palavrasObscenas = [
    'alcoviteiro', 'biltre', 'beócio', 'calhorda', 'energúmeno', 
    'janota', 'mentecapto', 'mequetrefe', 'mocorongo', 'paspalho', 
    'palerma', 'patife', 'pulha', 'purgante', 'sacripanta'
];

function VolunteerForm() {
    const [comentario, setComentario] = useState('');
    const [temPalavrao, setTemPalavrao] = useState(false);
    const navigate = useNavigate();

    const handleComentarioChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const texto = e.target.value.toLowerCase();
        setComentario(e.target.value);
        
        // Verifica se inclui alguma palavra proibida
        const contem = palavrasObscenas.some(palavra => texto.includes(palavra));
        setTemPalavrao(contem);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!temPalavrao) {
            navigate('/sucesso-voluntario'); // Navega para a resposta de sucesso
        }
    };

    return (
        <section>
            <h2>Torna-te Voluntário</h2>
            <article>
                <h3>Formulário de Inscrição</h3>
                <form onSubmit={handleSubmit}>
                    <fieldset style={{ marginBottom: '15px', padding: '15px', border: '1px solid #ccc', borderRadius: '4px' }}>
                        <legend style={{ color: '#2196F3', fontWeight: 'bold' }}>Dados Pessoais</legend>
                        <label>Nome:</label>
                        <input type="text" required style={{ width: '100%', padding: '8px', margin: '5px 0 15px 0' }} />
                        <label>Email:</label>
                        <input type="email" required style={{ width: '100%', padding: '8px', margin: '5px 0 15px 0' }} />
                    </fieldset>

                    <fieldset style={{ marginBottom: '20px', padding: '15px', border: '1px solid #ccc', borderRadius: '4px' }}>
                        <legend style={{ color: '#2196F3', fontWeight: 'bold' }}>Comentários (Opcional)</legend>
                        <label>Deixe um comentário ou sugestão:</label>
                        <textarea 
                            rows={4} 
                            value={comentario} 
                            onChange={handleComentarioChange} 
                            style={{ width: '100%', padding: '8px', marginTop: '10px', boxSizing: 'border-box' }} 
                        />
                        {temPalavrao && (
                            <p style={{ color: 'red', marginTop: '10px', fontWeight: 'bold' }}>
                                Por favor, modere a sua linguagem! Não são permitidas palavras obscenas.
                            </p>
                        )}
                    </fieldset>

                    <button 
                        type="submit" 
                        disabled={temPalavrao} 
                        style={{ backgroundColor: temPalavrao ? '#ccc' : '#2196F3', color: 'white', border: 'none', padding: '10px 20px', cursor: temPalavrao ? 'not-allowed' : 'pointer', borderRadius: '4px' }}
                    >
                        Submeter Candidatura
                    </button> 
                </form>
            </article>
        </section>
    );
}

export default VolunteerForm;