import React from 'react';

function Agenda() {
    const tableStyle: React.CSSProperties = { width: '100%', borderCollapse: 'collapse', textAlign: 'left' };
    const headerRowStyle: React.CSSProperties = { backgroundColor: '#2196F3', color: 'white' };
    const cellStyle: React.CSSProperties = { padding: '10px', borderBottom: '1px solid #ddd' };

    const agendaEventos = [
        { horario: '10 Jul, 10:00', atividade: 'Abertura do Festival e Welcome Drink' },
        { horario: '10 Jul, 14:00', atividade: 'Apresentação: Tech Innovators - O futuro da IA e Robótica' },
        { horario: '11 Jul, 16:30', atividade: 'Workshop: Future Web - Arquiteturas Web Modernas' },
        { horario: '12 Jul, 19:00', atividade: 'Palestra: Cyber Security Pro - Segurança Digital Avançada' },
        { horario: '12 Jul, 21:30', atividade: 'Festa de Encerramento e Networking' }
    ];

    return (
        <article>
            <h3>Agenda do Evento</h3>
            <table style={tableStyle}>
                <thead>
                    <tr style={headerRowStyle}>
                        <th style={cellStyle}>Horário</th>
                        <th style={cellStyle}>Atividade</th>
                    </tr>
                </thead>
                <tbody>
                    {agendaEventos.map((evento, index) => (
                        <tr key={index}>
                            <td style={cellStyle}>{evento.horario}</td>
                            <td style={cellStyle}>{evento.atividade}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </article>
    );
}

export default Agenda;