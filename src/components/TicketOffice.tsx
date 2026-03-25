import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function TicketOffice() {
    const [qtdDia, setQtdDia] = useState(0);
    const [qtdPasse, setQtdPasse] = useState(0);
    const [qtdPremium, setQtdPremium] = useState(0);
    
    const navigate = useNavigate();

    // O total é calculado automaticamente sempre que o estado muda
    const total = (qtdDia * 40) + (qtdPasse * 80) + (qtdPremium * 100);

    const handleComprar = () => {
        if (total > 0) {
            navigate('/sucesso-bilhetes');
        } else {
            alert("Por favor, selecione pelo menos um bilhete antes de comprar.");
        }
    };

    // Componente auxiliar para os botões de mais e menos
    const TicketRow = ({ label, price, value, setter }: any) => (
        <div style={{ marginBottom: '15px', fontSize: '1.1em' }}>
            <span>{label} - {price}€</span>
            <span style={{ float: 'right' }}>
                <button onClick={() => setter(Math.max(0, value - 1))} style={{ padding: '5px 10px' }}>-</button>
                <span style={{ display: 'inline-block', width: '30px', textAlign: 'center' }}>{value}</span>
                <button onClick={() => setter(value + 1)} style={{ padding: '5px 10px' }}>+</button>
            </span>
        </div>
    );

    return (
        <section>
            <article>
                <h2 style={{ color: '#2196F3' }}>Escolha os seus bilhetes</h2>
                
                <TicketRow label="Bilhete de um dia" price={40} value={qtdDia} setter={setQtdDia} />
                <TicketRow label="Passe para o evento" price={80} value={qtdPasse} setter={setQtdPasse} />
                <TicketRow label="Passe Premium" price={100} value={qtdPremium} setter={setQtdPremium} />
                
                <hr style={{ margin: '20px 0' }} />
                <h3 style={{ textAlign: 'right' }}>Total a Pagar: <span>{total}€</span></h3>
                
                <div style={{ textAlign: 'center', marginTop: '20px' }}>
                    <button onClick={handleComprar} style={{ backgroundColor: '#4CAF50', color: 'white', border: 'none', padding: '12px 25px', fontSize: '16px', cursor: 'pointer', borderRadius: '4px' }}>
                        Comprar
                    </button>
                </div>
            </article>
        </section>
    );
}

export default TicketOffice;