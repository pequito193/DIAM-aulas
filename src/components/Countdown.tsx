import { useState, useEffect } from 'react';

function Countdown() {
    const [tempoRestante, setTempoRestante] = useState('A calcular tempo restante...');

    useEffect(() => {
        const dataEvento: any = new Date("2026-07-10T10:00:00");
        const intervalo = setInterval(() => {
            const dataAtual: any = new Date();
            const dif = Math.floor((dataEvento - dataAtual) / 1000);

            if (dif > 0) {
                const dias = Math.floor(dif / (60 * 60 * 24));
                const horas = Math.floor((dif % (60 * 60 * 24)) / (60 * 60));
                const minutos = Math.floor((dif % (60 * 60)) / 60);
                const segundos = dif % 60;
                
                setTempoRestante(
                    `Faltam ${dias} dias, ${horas}h ${minutos}m ${segundos}s`
                );
            } else {
                setTempoRestante("O evento já começou!");
                clearInterval(intervalo);
            }
        }, 1000);  // corre a cada 1000ms

        return () => clearInterval(intervalo);
    }, []);

    return (
        <article style={{ textAlign: 'center', backgroundColor: '#e3f2fd', borderLeft: '5px solid #2196F3' }}>
            <h3>O Evento começa em:</h3>
            <p id="contador" style={{ fontSize: '1.5em', color: '#1976D2' }}>{tempoRestante}</p>
        </article>
    );
}

export default Countdown;