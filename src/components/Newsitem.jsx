import dark from '../assets/news2.jpg'
 const Newsitem = ({image,title,description,url}) => {
  
  // const alter={
  //   maxWidth:"350px"
  // }
  
  return (


<div className="card bg-dark text-light d-inline-block mb-3 mx-3 my-3" style={{maxWidth:"360px"}}>
  <img src={image?image:dark}style={{width:"360px",height:"200px"}} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title">{title.slice(0,49)}</h5>
    <p className="card-text">{description.slice(0,90)}</p>
    <a href={url} className="btn btn-primary">Read more</a>
  </div>
</div>
  )
}
export default Newsitem;