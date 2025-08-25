import React, { useEffect, useState } from 'react'
import "./Player.css"
import back_arrow_icon from "../../assets/back_arrow_icon.png"
import { useNavigate, useParams } from 'react-router-dom'

const Player = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [apiData, setApiData] = useState({
    name: "",
    key: "",
    published_at: "",
    type:""
  });

  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1MTRmMDE1YWY0ZGRkMTFiNDNlYzcwNjNhMjZmYzdiYyIsIm5iZiI6MTcyOTYwNDE1NC4wMDQ5OTk5LCJzdWIiOiI2NzE3YWEzOWVlNDE5ZDcwZGIyZDJhODYiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.c-wGmr1BSblb9ijYh8U0o3qedBJK84FH6xhO-e6Orjw'
  }
};

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results[0]))
  .catch(err => console.error(err));
  },[])



  return (
    <div className='player'>
      <img src={back_arrow_icon} alt="play" onClick={() => {
        navigate(-2)
      }} />
      
      <iframe
  width="90%"
  height="90%"
  src={`https://www.youtube.com/embed/${apiData.key || "mpgvHAi3gPw"}?playsinline=1&rel=0`}
  title="trailer"
  frameBorder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  allowFullScreen
></iframe>
      <div className="player-info">
        <p>{apiData.published_at.slice(0,10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div>
    </div>
  )
}

export default Player
