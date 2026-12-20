import { useState } from 'react';


function App() {
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log(`tytul: ${title}; rodzaj: ${genre}`);
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className='form-group'>
        <label htmlFor="movieTitle">Tytuł filmu</label>
        <input
          type="text"
          className="form-control"
          id="movieTitle"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <div className="form-group">
          <label htmlFor="movieGenre">Rodzaj</label>
          <select
            className="form-control"
            id="movieGenre"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
          >
            <option value=""></option>
            <option value="1">Komedia</option>
            <option value="2">Obyczajowy</option>
            <option value="3">Sensacyjny</option>
            <option value="4">Horror</option>
          </select>
        </div>

        <button type="submit" className="btn btn-primary">
          Dodaj
        </button>
      </div>
    </form>
  )
}

export default App
