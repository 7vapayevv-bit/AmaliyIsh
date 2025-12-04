
import "./App.css"
import React from "./React.jsx"
import Header from "./Header.jsx"
import Footer from "./Footer.jsx"
import Salom from "./Salom.jsx"

function App() {
  return (
    <div>
      <h2>1-topshiriq</h2>
      <React />
      <hr></hr>
      <h2>2-topshiriq</h2>
      <Header />
      <Footer />
      <hr></hr>
      <h2>3-topshiriq</h2>
      <Salom name="Dilshod" />
      <Salom name="Alisher" />
      <Salom name="Bobur" />
      <hr></hr>
      <h2>4-topshiriq</h2>
      <h1>Ishlay olmadim!</h1>
      <hr></hr>
      <h2>5-topshiriq</h2>
      <h1>Ishlay olmadim!</h1>
      <hr></hr>
      <h2>6-topshiriq</h2>
      <h1>Ishlay olmadim!</h1>-
    </div>
  );
}

export default App;