var n=new Set;function r(e){if(typeof e!=="function")return()=>{};return n.add(e),()=>n.delete(e)}function o(){let e=[...n];n.clear();for(let t of e)try{t()}catch{}}
export{r as Na,o as Oa};
