import React, { useState } from 'react'
import { movies } from './data.js'

const Movies = () => {
    const [movieList, setMovieList] = useState(movies)


    const filterByCategory = (cat) =>{
        setMovieList(movies.filter((data)=>data.category == cat))
    }
    return (
    <>
        <div className='my-3 mx-auto w-[1000px]'>
            <div className='text-center mx-auto '>
                <button onClick={()=>setMovieList(movies)}  type="button" className=" btn btn-outline-primary mx-3 ">All</button>
                <button onClick={()=>filterByCategory("Action")} type="button"  className="btn btn-outline-primary mx-3">Action</button>
                <button onClick={()=>filterByCategory("Thriller")} type="button"  className="btn btn-outline-light mx-3">Thriller</button>
                <button onClick={()=>filterByCategory("Animation")} type="button"  className="btn btn-outline-info mx-3">Animation</button>
                <button onClick={()=>filterByCategory("Horror")} type="button"  className="btn btn-outline-warning mx-3">Horror</button>
                <button onClick={()=>filterByCategory("Drama")} type="button"  className="btn btn-outline-info mx-3">Drama</button>
                <button onClick={()=>filterByCategory("Sci-Fi")} type="button"  className="btn btn-outline-light mx-3">Sci-Fi</button>
                
            </div>
            
        </div>
          <div className='flex justify-center items-center flex-wrap gap-[2rem] text-center w-[1300px]  m-auto py-[2rem]'>
            {movieList.map((data) => (
                <div className='max-w-[250px]' key={data.id}>

                    <div className="w-[240px] h-[340px] overflow-hidden rounded-2xl border-2 border-yellow-300 transition-transform duration-300 ease-in-out hover:scale-110">
                        <img
                            className="w-full h-full object-cover"
                            src={data.poster_path}
                            alt=""
                        />
                    </div>


                    <h5 className=''>{data.title}</h5>
                    <p className=''>{data.release_date}</p>
                </div>))}
          </div>
    </>
    )
}

export default Movies