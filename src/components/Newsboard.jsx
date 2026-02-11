 import { useEffect, useState } from "react"
import Newsitem from "./Newsitem"


 const Newsboard = ({category}) => {
  
  const[articles,setArticles]=useState([])
  
  useEffect(()=>{
    
    let url=`https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${import.meta.env.VITE_API_KEY}`
    fetch(url)
    .then((res)=>res.json())
    .then((data)=>
         setArticles(data.articles)
    )
  },[category])
  const apikey="helo"
  console.log(apikey)
  return (
    <div>
        <h1 className="text-center">Latest<span className="badge text-danger">News</span></h1>
        {articles.map((news,index)=>(
         <Newsitem key={index} image={news.urlToImage} title={news.title} description={news.description} url={news.url}/>
 ))}
         
    </div>
  )
}
export default Newsboard