import express from 'express';
import dotenv from "dotenv";
dotenv.config();


const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

//get a list of five jokes 
app.get('/api/jokes', (req, res) => {
  const jokes = [
    {
      id: 1,
      title: "Joke 1",
      joke: "Why don't scientists trust atoms? Because they make up everything!"

    },
    {
      id: 2,
      title: "Joke 2",    
      joke: "Why did the scarecrow win an award? Because he was outstanding in his field!"
    },
    {
      id: 3,
      title: "Joke 3",
      joke: "Why don't skeletons fight each other? They don't have the guts."
    },
    {
      id: 4,
      title: "Joke 4",
      joke: "What do you call fake spaghetti? An impasta!"
    },
    {
      id: 5,
      title: "Joke 5",
      joke: "Why did the bicycle fall over? Because it was two-tired!"
    }
  ];
  res.send(jokes);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
}); 