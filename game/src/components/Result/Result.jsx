import "./Result.css";

export default function Result({steps, stepComputer, stepPlayer, startNewGame, hmac, secretKey}) {

    const n = steps.length;

    const playerIndex = steps.map(x => x.value).indexOf(stepPlayer);
    const computerIndex = steps.map(x => x.value).indexOf(stepComputer);

    let result;

    if (stepPlayer === "" || stepComputer === "") {
        result = "";
    } else if (playerIndex === computerIndex) {
        result = "Draw";
    } else {
        const isWin =
            (playerIndex - computerIndex + n) % n <= Math.floor(n / 2);

        result = isWin ? "Win!" : "Lose!";
    }


    return (
        <section className="result-panel">
            <p className="result-panel__title">Game result</p>
            <p className="result-panel__value">{result}</p>

            <button
                className="result-panel__button"
                type="button"
                onClick={() => startNewGame()}
            >
                New Game
            </button>

            <p>HMAC: {hmac}</p>

            {secretKey && (
                <p>Secret key: {secretKey}</p>
            )}
        </section>
    )
}