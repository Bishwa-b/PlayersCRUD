import React, { useEffect,useState } from 'react'
import axios from 'axios'

function ShowPlayer() {
  const [playersData,setPlayersData] = useState([])

  useEffect(()=>{
    getPlayers()
  },[])

    async  function getPlayers() {
        try {
            const response = await axios.get('http://localhost:4000/players')
            const data =  response.data
            if(data.status == 'success'){
                setPlayersData(data.data)
            }else{
                console.log(data.error)
            }
        } catch (error) {
            console.log(error)
        }
    }
    async function deletePlayer(id) {
        try {
            const response = await axios.delete(`http://localhost:4000/players/delete/${id}`)
            const data = response.data
            
            if(data.status =='success'){
                console.log('Deleted the player')
                getPlayers()
            }
            else{
                console.log(data.error)
            }
        } catch (error) {
            console.log(error)
        }
        
    }
  return (
    <div className='container text-center'>
        <h2>Players Data</h2>
        <table className='table m-5'>
            <thead>
                <tr>
                    
                    <th>Name</th>
                    <th>Age</th>
                    <th>Country</th>
                    <th>Role</th>
                    <th>Matches</th>
                    <th>Runs</th>
                    <th>Wickets</th>
                    <th>Batting Style</th>
                    <th>Bowling Style</th>
                    <th>Team</th>
                    <th>Action</th>
                    
                </tr>
            </thead>
            <tbody>
            {
                playersData.map(player=>{
                    return (
                        <tr key={player.id}>
                            <td>{player.name}</td>
                            <td>{player.age}</td>
                            <td>{player.country}</td>
                            <td>{player.role}</td>
                            <td>{player.matches}</td>
                            <td>{player.runs}</td>
                            <td>{player.wickets}</td>
                            <td>{player.batting_style}</td>
                            <td>{player.bowling_style}</td>
                            <td>{player.team}</td>
                            <td><button className='btn btn-primary' onClick={()=>deletePlayer(player.id)}>Delete</button></td>
                        </tr>
                    )
                })

            }
            </tbody>
        </table>
      
    </div>
  )
}

export default ShowPlayer
