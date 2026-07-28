import React, { useEffect, useState } from 'react'
import axios from 'axios'

const Resources = () => {
    const[data,setData]=useState([])
    const[error,setError]=useState(null)
    useEffect(()=>{
        const fetchData = async()=>{
            try{
                const response =await axios.get("https://jsonplaceholder.typicode.com/posts")
                console.log(response)
            }
            catch(error){
                console.log(error)
                setError(error.message)
            }

        }
        fetchData()
    },[])

    if(error) return<>Error:{error}</>
  return (
    <div>Resources</div>
  )
}

export default Resources