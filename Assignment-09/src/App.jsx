import "./App.css";

function App() {

    function generateMatrices() {

        let rows = document.getElementById("rows").value;
        let cols = document.getElementById("cols").value;

        let matrixA = "";
        let matrixB = "";

        for(let i = 0; i < rows; i++) {

            for(let j = 0; j < cols; j++) {

                matrixA +=
                "<input id='a"+i+j+"' type='number'>";

                matrixB +=
                "<input id='b"+i+j+"' type='number'>";
            }

            matrixA += "<br><br>";
            matrixB += "<br><br>";
        }

        document.getElementById("matA").innerHTML = matrixA;

        document.getElementById("matB").innerHTML = matrixB;
    }

    function addMatrices() {

        let rows = document.getElementById("rows").value;
        let cols = document.getElementById("cols").value;

        let result = "";

        for(let i = 0; i < rows; i++) {

            for(let j = 0; j < cols; j++) {

                let a =
                parseInt(document.getElementById("a"+i+j).value) || 0;

                let b =
                parseInt(document.getElementById("b"+i+j).value) || 0;

                result += (a + b) + " ";
            }

            result += "<br>";
        }

        document.getElementById("answer").innerHTML = result;
    }

    return (

        <div className="container">

            <h1>Sum of Two Matrices</h1>

            <h3>Enter Matrix Size</h3>

            Rows :
            <input id="rows" type="number" />

            &nbsp;&nbsp;&nbsp;

            Cols :
            <input id="cols" type="number" />

            <br /><br />

            <button onClick={generateMatrices}>
                Create Matrices
            </button>

            <div className="matrix-container">

                <div className="matrix-box">

                    <h3>Matrix A</h3>

                    <div id="matA"></div>

                </div>

                <div className="matrix-box">

                    <h3>Matrix B</h3>

                    <div id="matB"></div>

                </div>

            </div>

            <button onClick={addMatrices}>
                Add Matrices
            </button>

            <h3>Result Matrix</h3>

            <div id="answer"></div>

        </div>
    );
}

export default App;