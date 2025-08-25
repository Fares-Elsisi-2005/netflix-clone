import React, { useEffect, useState } from 'react'
import "./TitleCards.css"
/* import cards_data from "../../assets/cards/Cards_data" */

import { Link } from 'react-router-dom'
import { useRef } from 'react'
const TitleCards = ({title, category}) => {

  const cardsRef = useRef();
  const [apiData, setApiData] = useState([]);
  const handleWheel = (event) => {
    event.preventDefault();
     cardsRef.current.scrollLeft += event.deltaY || event.deltaX;
  }

const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization:  `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`
  }
};

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${category}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results))
      .catch(err => console.error(err));
    
   
 

  }, [])
  

  return (
    <div className='titlecards'>
      <h2>{title?title:"Popular on Netflix"}</h2>
      <div className="card-list" ref={cardsRef } onWheel={handleWheel} >
        {apiData.map((card, index) => {
          return <Link to={`/player/${card.id}`} className="card" key={index}>
            <img src={`https://image.tmdb.org/t/p/w500${card.backdrop_path}`} alt="" />
            <p>{ card.original_title}</p>
          </Link>
        })}
      </div>
    </div>
  )
}

export default TitleCards
