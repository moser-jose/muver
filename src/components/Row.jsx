import { t } from '../translate/i18n'
import React from 'react'
import { useApiContext } from '../contexts/ApiContext'
import { DataAll } from './Dados/DataAll'
import { OssoFila } from './Loading'

// `other` identifica a fila; o valor é a página "Ver mais" correspondente
const LISTAS = {
    "maispopular": "mais-populares",
    "tendencias-semana": "tendecias-semana",
    "tendencias-dia": "tendecias-dia",
    "brevemente": "brevemente",
    "pontuacao": "maior-pontuacao",
    "emcartaz": "em-cartaz",
};
// `deitado`: cartões largos (16:9); sem `type` cada cartão usa o `media_type` do item (filas mistas)
const Row = ({data,title, type,other="", base="/filmes", deitado}) => {
    const{tendencia, setTendencia}=useApiContext();
    if (data===undefined) return <OssoFila titulo={title} deitado={deitado}/> // à espera da TMDB
    if (data.length===0) return null;
    return (
           <div className="populares">
               <div className="mais">
                    <span className='p'>
                        {title}
                        {other.startsWith("tendencias") &&
                            <div className='tendenc'>
                                <span className={tendencia===false ? 'active':''} onClick={()=>setTendencia(false)}>{t('ui.dia')}</span>
                                <span className={tendencia===true ? 'active':''} onClick={()=>setTendencia(true)}>{t('ui.semana')}</span>
                                <div className={tendencia === false ? 'animacao s-dia' :'animacao s-semana'}></div>
                            </div>
                        }
                    </span>
                    {LISTAS[other] && data.length > 7 && <a href={`${base}/${LISTAS[other]}`}>{t('ui.ver_mais')}</a>}
               </div>
                <div className={`filmeR ${deitado ? 'deitado' : ''}`}>
                    {data.slice(0, deitado ? 8 : 7).map((item)=> <DataAll key={item.id} item={item} type={type || (item.media_type==="tv" ? "tv" : "filme")} deitado={deitado}/>)}
                </div>
           </div>
    )
}

export  default Row
