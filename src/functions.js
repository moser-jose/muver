import slugify from 'slugify'
         
const limita=(str,limite)=> {
    let nova="";
    for(let i=0;i<limite;i++) {
       nova+=str.substr(i,1);
    }
    return nova;
}
const getIdioma=(idioma)=> {
   let id="pt"
   if(idioma==="en-US"){
       id="en"
   }
   else if(idioma==="fr-FR"){
       id="fr"
   }
   return id
}
const getData=()=>{
    var data = new Date();
    var dia = String(data.getDate()).padStart(2, '0');
    var mes = String(data.getMonth() + 1).padStart(2, '0');
    var ano = data.getFullYear();
    var dataAtual =  ano+ '-' + mes + '-' + dia;
    return dataAtual;
}


// Parte legível dos endereços (/filme/<slug>/<id>). Um nome só com caracteres não latinos (coreano, japonês…)
// dá um slug vazio, e um endereço como /serie//123 não existe: nesse caso fica '-'.
const slug=(nome)=> slugify(nome || '',{lower:true,strict: true}) || '-';

 export {limita, getIdioma,getData, slug }