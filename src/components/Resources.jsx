import React, { useEffect, useState } from 'react'
import axios from 'axios'

const Resources = () => {
    const[data,setData]=useState([])
    const[error,setError]=useState(null)
    const[value,setValue]=useState('posts')
    useEffect(()=>{
        const fetchData = async()=>{
            try{
                const response =await axios.get(`https://jsonplaceholder.typicode.com/${value}`)
                console.log(response)
                setData(response.data)
            }
            catch(error){
                console.log(error)
                setError(error.message)
            }

        }
        fetchData()
    },[value])

    if(error) return<>Error:{error}</>
  return (
    <div>
        <h1>Resource Types: {value}</h1>
        <div>
            <button onClick={()=>setValue('posts')}>
                Post
            </button>
            <button onClick={()=>setValue('albums')}>
                Albums
            </button>
            <button onClick={()=>setValue('todos')}>
                todos
            </button>
        </div>
        <ul>
            {
                data.map(item =>(
                    <li key={item.id}> {item.title} </li>
                ))
            }
        </ul>
        
    </div>
  )
}

export default Resources