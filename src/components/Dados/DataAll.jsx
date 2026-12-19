import { Star } from 'iconsax-react'
import React from 'react'
import { slug } from '../../functions'
import Poster from '../../assets/img/poster.jpg'
import { t } from '../../translate/i18n'
// `deitado` mostra a imagem larga do título e diz se é filme ou série
export const DataAll = ({item, type, deitado}) => {
    const conteudo = <>
            <img loading="lazy" alt={item.title || item.name} src={deitado && item.backdrop_path ? `https://image.tmdb.org/t/p/w780${item.backdrop_path}` : item.poster_path===null?Poster:`https://image.tmdb.org/t/p/w300${item.poster_path}`}/>
            <div className="info">
                <span className="nome">{item.title || item.name}</span>
                <span className="meta">
                    <span>{[deitado && t(type==="tv" ? 'home.tv' : 'home.filme'), (item.release_date || item.first_air_date || '').slice(0,4)].filter(Boolean).join(' · ')}</span>
                    {item.vote_average > 0 && <span className="perc"><Star size="14" color="#f5c518" variant="Bold"/> {item.vote_average.toFixed(1)}</span>}
                </span>
            </div>
    </>
    return (
        <a href={`/${type==="tv" ? 'serie' : 'filme'}/${slug(item.title || item.name)}/${item.id}`} >{conteudo}</a>
    )
}
