import React from 'react'
import { useApiContext } from '../contexts/ApiContext';
import Aviso from './Aviso';
import { t } from '../translate/i18n';

// Esqueleto de uma fila de cartões (`deitado`: cartões largos); sem `titulo` o título também é um osso
export const OssoFila = ({titulo, deitado}) => (
    <div className="populares" role="status" aria-label={t('home.carregar')}>
        <div className="mais"><span className="p">{titulo || <span className="osso linha"/>}</span></div>
        <div className={`filmeR ${deitado ? 'deitado' : ''}`}>
            {Array.from({length: deitado ? 4 : 7}, (_, i) => <span key={i} className="osso"/>)}
        </div>
    </div>
)

// Ecrã de espera: blocos cinzentos com a forma da página (destaque e filas); se um pedido à API falhou entretanto, mostra o erro em vez de girar para sempre
const Loading = () => {
    const {i18n, erro}=useApiContext();
    if (erro === 404) return <Aviso titulo="404" texto={i18n.t('ui.nao_encontrada')}/>
    if (erro !== null) return <Aviso titulo={i18n.t('ui.erro_titulo')} texto={i18n.t('ui.erro_texto')} repetir/>
    return (
        <div aria-busy="true">
            <div className="osso topo"/>
            <div className="all-gen"><OssoFila/><OssoFila/></div>
        </div>
    )
}

export default Loading
