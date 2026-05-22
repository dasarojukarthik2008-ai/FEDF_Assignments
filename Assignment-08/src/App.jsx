import "./App.css";
function App() {
  let p1 = [];
  let p2 = [];
  let p3 = [];

  for(let i=0; i<=5; i++) {
    let star = "";
    for(let j=0; j<=i; j++) {
      star += "* ";
    }
    p1.push(<p>{star}</p>)
  }

  for(let i=0; i<=5; i++) {
    let num = "";
    for(let j=0; j<=i; j++) {
      num += j + " ";
    }
    p2.push(<p>{num}</p>)
  }

  for(let i=0; i<=5; i++) {
    let letter = "";
    for(let j=0; j<=i; j++) {
      letter += String.fromCharCode(65+j) + " ";
    }
    p3.push(<p>{letter}</p>)
  }

  return (
    <div className="pattern">
      <h1>Patterns</h1>

      <div className="top">
      <div className="pattern1">
        <h2>Pattern 1</h2>
        {p1}
      </div>

      <div className="pattern2">
        <h2>Pattern 2</h2>
        {p2}
      </div>

      <div className="pattern3">
        <h2>Pattern 3</h2>
        {p3}
      </div>
    </div>
    </div>
  );
}

export default App;