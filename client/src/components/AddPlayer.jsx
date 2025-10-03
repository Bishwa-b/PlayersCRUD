import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

function AddPlayer() {

    const navigate = useNavigate()

    const [name,setName] = useState('')
    const [age,setAge] = useState('')
    const [country,setCountry] = useState('')
    const [role,setRole] = useState('')
    const [matches,setMatches] = useState('')
    const [runs,setRuns] = useState('')
    const [wickets,setWickets] = useState('')
    const [batting_style,setBatting_style] = useState('')
    const [bowling_style,setBowling_style] = useState('')
    const [team,setTeam] = useState('')

   async function handleSubmit(e) {
        e.preventDefault()
    try {
         const response = await axios.post('http://localhost:4000/players/add',{
            name, 
            age,
            country,
            role,
            matches,
            runs,
            wickets,
            batting_style,
            bowling_style,
            team 
        })
        const data =  response.data
        if(data.status == 'success'){
            console.log('Inserted Successfully')

            navigate('/players')
        }
        else{
            console.log(data.error)
        }
    } catch (error) {
        console.log(error)
    }
       
        
    }
    return(
        <div className='container text-center'> 
        <h2>Add Players Data</h2>
            <form action=" " className='m-3 form' style={{ display:'flex', flexDirection:'column',justifyContent:'center',alignItems:'flex-start',gap:'10px', }}>
                <input className='form-control' type="text" placeholder='Name' onChange={(e)=>setName(e.target.value)}/>
                <input className='form-control' type="number" placeholder='Age' onChange={(e)=>setAge(e.target.value)}/>
                <input className='form-control' type="text"  placeholder='Country' onChange={(e)=>setCountry(e.target.value)}/>
                <input className='form-control' type="text"  placeholder='Role' onChange={(e)=>setRole(e.target.value)}/>
                <input className='form-control' type="number"   placeholder='Matches' onChange={(e)=>setMatches(e.target.value)}/>
                <input className='form-control' type="number"  placeholder='runs'  onChange={(e)=>setRuns(e.target.value)}/>
                <input className='form-control' type="number"  placeholder='wickets' onChange={(e)=>setWickets(e.target.value)}/>
                <input className='form-control' type="text"  placeholder='batting style' onChange={(e)=>setBatting_style(e.target.value)}/>
                <input className='form-control' type="text"  placeholder='bowling style' onChange={(e)=>setBowling_style(e.target.value)} />
                <input className='form-control' type="text"  placeholder='team' onChange={(e)=>setTeam(e.target.value)}/>
                <button className='btn btn-primary' onClick={handleSubmit}>Submit</button>
            </form>
        </div>
    )

}

export default AddPlayer
