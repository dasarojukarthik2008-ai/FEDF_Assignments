import "./App.css";

function App() {

    function reverseNumberAndString() {

        let n =
        document.getElementById("n").value;

        let revN = 0;

        let temp = n;

        while(temp > 0) {

            let digit = temp % 10;

            revN = revN * 10 + digit;

            temp = Math.floor(temp / 10);
        }

        let s =
        document.getElementById("s").value;

        let revS = "";

        for(let i = s.length - 1; i >= 0; i--) {

            revS += s[i];
        }

        document.getElementById("answer").innerHTML =

        "Reversed Number : " + revN +
        "<br><br>" +
        "Reversed String : " + revS;
    }

    return (

        <div className="container">

            <h1>Reverse Number and String</h1>

            <div className="box">

                <h3>Enter Number</h3>

                <input
                    id="n"
                    type="number"
                    placeholder="Enter Number"
                />

                <h3>Enter String</h3>

                <input
                    id="s"
                    type="text"
                    placeholder="Enter String"
                />

                <br /><br />

                <button onClick={reverseNumberAndString}>
                    Reverse
                </button>

                <h2>Result :</h2>

                <div id="answer"></div>

            </div>

        </div>
    );
}

export default App;