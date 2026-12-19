import React, { useState, useEffect, useRef } from 'react'
import { useApiContext } from '../contexts/ApiContext'; 
import { ArrowLeft2, ArrowRight2, ArrowRight3, Calendar, Star } from 'iconsax-react';
import { Slide } from 'react-slideshow-image';
import OpenSource from './OpenSource';
import { slug } from '../functions'
import Men from '../assets/img/user-act.jpg'
import Fem from '../assets/img/user-act-f.jpg'

// Carrossel do topo (início, filmes, séries e, com type="pessoa", actores).
// `automatico`: passa sozinho ao slide seguinte de 5 em 5 segundos (pára com o rato por cima e para quem pediu menos movimento)
export const SlideHeader = ({data,type,automatico}) => {
    const [list, setList]=useState([])
    const slide = useRef(null);
    const {i18n}=useApiContext();
    // a página volta a desenhar-se muitas vezes (ao fazer scroll, quando chegam mais listas) e entrega uma lista nova
    // com os mesmos itens: só se baralha outra vez quando os itens mudam de facto, senão o carrossel trocava de imagem
    const ids = data.map((x) => x.id).join();
    useEffect(()=>{
        function randomList(array) {
            var currentIndex = array.length, temporaryValue, randomIndex;
            while (0 !== currentIndex) {
              randomIndex = Math.floor(Math.random() * currentIndex);
              currentIndex -= 1;
              temporaryValue = array[currentIndex];
              array[currentIndex] = array[randomIndex];
              array[randomIndex] = temporaryValue;
            }
            return array;
        }
        setList(randomList([...data])) // cópia: a lista original também alimenta as filas da página
    },[ids])
    return (
        <div className="destaque">
            <OpenSource/>
            {/* setas próprias: as da biblioteca têm sempre o rótulo em inglês */}
            <Slide ref={slide} easing="ease" indicators arrows={false} duration={5000} transitionDuration={600}
                autoplay={!!automatico && !window.matchMedia('(prefers-reduced-motion: reduce)').matches}>
            {
                list.slice(0,5).map((item) => {
                    const pessoa = type==="pessoa";
                    const tv = item.media_type==="tv" || type==="tv";
                    const titulo = item.title || item.name || '';
                    const original = item.original_title || item.original_name;
                    const ano = (item.release_date || item.first_air_date || '').slice(0,4);
                    // pessoas: o fundo é a imagem de um título por que são conhecidas (a foto de retrato, esticada, mostrava só a testa)
                    const conhecido = pessoa ? (item.known_for || []).filter((f) => f.title || f.name).slice(0,3) : [];
                    const fundo = pessoa ? conhecido.find((f) => f.backdrop_path)?.backdrop_path || item.profile_path : item.backdrop_path;
                    const cartaz = pessoa ? item.profile_path : item.poster_path;
                    return (
                    <div className="each-slide" key={item.id}>
                        <div className={pessoa ? "sl pessoa" : "sl"} style={{'background': `url(https://image.tmdb.org/t/p/w1280${fundo}) center ${pessoa ? '20%' : 'center'} no-repeat`}}>
                            <div className="pr">
                                {!pessoa && <div className="mediaT">
                                    <span className="media-type">{i18n.t(tv ? 'home.tv' : 'home.filme')}</span>
                                    {ano && <span className="media-type-t"><Calendar size="16" color="#fff" variant="Bulk"/> {ano}</span>}
                                    {item.vote_average > 0 && <span className="media-type-t"><Star size="16" color="#f5c518" variant="Bold"/> {item.vote_average.toFixed(1)}</span>}
                                </div>}
                                <p className="titulo">{titulo}</p>
                                {original && original!==titulo && <p className="original">{original}</p>}
                                {pessoa ? conhecido.length > 0 && <>
                                    <p className="original">{i18n.t('ui.conhecido_por')}</p>
                                    <div className="mediaT">
                                        {conhecido.map((f) => <a key={f.id} className="media-type-t" href={`/${f.media_type==="tv" ? 'serie' : 'filme'}/${slug(f.title || f.name)}/${f.id}`}>{f.title || f.name}</a>)}
                                    </div>
                                </> : <p className="texto">{item.overview}</p>}
                                <a href={pessoa ? `/actores/${slug(titulo)}/${item.id}` : `/${tv ? 'serie' : 'filme'}/${slug(titulo)}/${item.id}`} className="ver"><ArrowRight3 size="26" color="#fff" variant="Bulk"/>
                                {i18n.t('home.ver_mais')}</a>
                            </div>
                            {(cartaz || pessoa) && <div className="img">
                                <img alt="" src={cartaz ? `https://image.tmdb.org/t/p/w500${cartaz}` : item.gender===1 ? Fem : Men}/>
                            </div>}
                        </div>
                    </div>
                    )
                })
            }
            </Slide>
            <button type="button" className="seta" aria-label={i18n.t('ui.anterior')} onClick={() => slide.current.goBack()}><ArrowLeft2 size="22" color="#fff"/></button>
            <button type="button" className="seta seguinte" aria-label={i18n.t('ui.seguinte')} onClick={() => slide.current.goNext()}><ArrowRight2 size="22" color="#fff"/></button>
        </div>
    )
}
