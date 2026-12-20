import { useState } from 'react';


function App() {
  const [title, setTitle] = useState("");

  return (
    <form>
      <div className='form-group'>
        <label htmlFor="movieTitle">Tytuł filmu</label>
        <input
          type="text"
          className="form-control"
          id="movieTitle"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
    </form>
  )
}

export default App
