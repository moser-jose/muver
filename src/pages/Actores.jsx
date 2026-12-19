import { t } from '../translate/i18n'
import React, { useEffect, useState } from 'react'
import axios from '../api'
import Header from '../components/Header';
import OpenSource from '../components/OpenSource';
import userMale from '../assets/img/user-act.jpg'
import userFemale from '../assets/img/user-act-f.jpg'
import { slug } from '../functions'
import ReactPaginate from '../components/Paginate';
import { ArrowLeft2, ArrowRight2 } from 'iconsax-react';
import Loading from '../components/Loading';
import { useApiContext } from '../contexts/ApiContext';
import { SlideHeader } from '../components/SlideHeader';
import Seo from '../components/Seo';
const idioma= localStorage.getItem(import.meta.env.REACT_APP_I18N_STORAGE_KEY);
const Actores = () => {
    const [data, setData]=useState([]);
    const [destaque, setDestaque]=useState(); // pessoas da primeira lista: o carrossel não muda ao trocar de página
    const [page, setPage]=useState(1);
    const [loading, setLoading]=useState(1);
    const {tendencia, setTendencia}=useApiContext();
    useEffect(()=>{
        async function getActores() {
            const data= await axios.get(`${import.meta.env.REACT_APP_APP_URL}/trending/person/${tendencia ? 'week' : 'day'}?api_key=${import.meta.env.REACT_APP_API_KEY}&language=${idioma}&include_adult=false&page=${page}`);
            setData(data.data)
            setDestaque((d) => d || data.data.results)
            setLoading(true);
        }
        getActores()
    },[page, tendencia])

    const handlePageClick=(e)=>{
        if(e.selected===0){
            setPage(1)
        }
        else{
            setPage(e.selected+1)
        }
        
    }
    /* console.log(data.results) */
    return (
        loading===true ? 
        <div className='autores-detalhes'>

            <Header/>
            <Seo titulo={t('ui.actores_populares')} descricao={t('ui.seo_actores')}/>
            <SlideHeader automatico type="pessoa" data={destaque}/>

            <div className="todos-actores">
                <div className="titulo com-tendenc">
                    <p>{t('ui.pessoas')}</p>
                    <div className='tendenc'>
                        <span className={tendencia===false ? 'active':''} onClick={()=>{setTendencia(false);setPage(1)}}>{t('ui.dia')}</span>
                        <span className={tendencia===true ? 'active':''} onClick={()=>{setTendencia(true);setPage(1)}}>{t('ui.semana')}</span>
                    </div>
                </div>
                <div className="todos" id="actores">
                    {
                        data.results.map((item, key)=>(
                            <a key={key} href={`/actores/${slug(item.name)}/${item.id}`} className="todos-a">
                            <img loading="lazy" alt={item.name} src={
                                 item.profile_path===null && item.gender===0 ? userMale: 
                                 item.profile_path===null && item.gender===1 ? userFemale:
                                 item.profile_path===null && item.gender===2 ? userMale:
                                 `https://image.tmdb.org/t/p/w300${item.profile_path}`}/>
                            <h3>{item.name}</h3>
                        </a>
                        ))
                    }
                </div>

                <ReactPaginate
                    key={String(tendencia)}
                    previousLabel={<ArrowLeft2 size="18" color="#fff" variant="Outline"/>}
                    nextLabel={<ArrowRight2 size="18" color="#fff" variant="Outline"/>}
                    breakLabel={"..."}
                    breakClassName={"break-me"}
                    pageCount={data.total_pages}
                    marginPagesDisplayed={2}
                    pageRangeDisplayed={5}
                    onPageChange={handlePageClick}
                    containerClassName={"pagination"}
                    subContainerClassName={"pages pagination"}
                    activeClassName={"active"}
                />
            </div>
        </div>:<Loading/>
    )
}

export default Actores