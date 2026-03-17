interface EntityProps {
    nome: string;
    imagem: string;
    descricao: string;
    dataHora: string;
}

function Entity({ nome, imagem, descricao, dataHora }: EntityProps) {
    return (
        <div style={{ border: '1px solid #ccc', margin: '10px 0', padding: '15px', display: 'flex', alignItems: 'center', gap: '20px', borderRadius: '8px' }}>
            <img src={imagem} alt={nome} style={{ width: '120px', height: '120px', objectFit: 'cover', borderRadius: '8px' }} />
            <div>
                <h4 style={{ margin: '0 0 10px 0', color: '#2196F3', fontSize: '1.2em' }}>{nome}</h4>
                <p style={{ margin: '0 0 10px 0', fontWeight: 'bold' }}>Apresentação: {dataHora}</p>
                <p style={{ margin: '0' }}>{descricao}</p>
            </div>
        </div>
    );
}

export default Entity;