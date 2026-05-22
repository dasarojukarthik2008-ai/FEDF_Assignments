import "./App.css";
function App() {
  function sumCalculator() {
    let n = document.getElementById("number").value;
    let sum = 0;
    for(let i=1; i<=n; i++) 
      sum += i;
    document.getElementById("ans").innerHTML = 
    "Sum = " + sum;
  }

  return (
    <div>
      <h1>Calculate Sum of N numbers</h1>
    <div className="sum">
      <input id="number" type="number" placeholder="Enter number"></input>
      <br></br><br></br>
      <button onClick={sumCalculator}>Calculate</button>
      <h2 id="ans"></h2>
    </div>
    </div>
  );
}

export default App