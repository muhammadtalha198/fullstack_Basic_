import { useState,useEffect } from 'react'
import './App.css'
import axios from 'axios'



function App() {
  const [jokes, setJokes] = useState([])

  /* 
    - Fetch jokes from the backend API 
    - Store the fetched jokes in the state
    - Set the proxy in vite.config.js to avoid CORS issues
    - Display the jokes in the components
  */
  useEffect(() => {
    axios.get('/api/jokes')
      .then(response => {
        setJokes(response.data)
      })
      .catch(error => {
        console.error('There was an error fetching the jokes!', error);
      });
  });

  return (
    <>
      <h1>Hello Vite + React!</h1>
      <p>Jokes: {jokes.length}</p>
      {
        jokes.map((joke) => (
          <div key={joke.id}>
            <h3>{joke.title}</h3>
            <p>{joke.joke}</p>
          </div>
        ))
      }
    </>
  )
}

export default App
