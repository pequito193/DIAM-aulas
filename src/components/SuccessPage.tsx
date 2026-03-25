import { useNavigate } from 'react-router-dom';

interface SuccessPageProps {
    message: string;
}

function SuccessPage({ message }: SuccessPageProps) {
    const navigate = useNavigate();
    
    return (
        <section style={{ textAlign: 'center', padding: '50px' }}>
            <h2 style={{ color: '#4CAF50' }}>{message}</h2>
            <button 
                onClick={() => navigate('/')} 
                style={{ marginTop: '20px', padding: '10px 20px', cursor: 'pointer', backgroundColor: '#2196F3', color: 'white', border: 'none', borderRadius: '4px' }}
            >
                Voltar à Página Inicial
            </button>
        </section>
    );
}

export default SuccessPage;