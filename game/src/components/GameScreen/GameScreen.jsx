import "./GameScreen.css";

import Result from "../Result/Result.jsx";
import SelectionOptions from "../SelectionOptions/SelectionOptions.jsx";
import Player from "../Player/Player.jsx";
import PlayerLeft from "../../../public/assets/PlayerLeft.svg";
import PlayerRight from "../../../public/assets/PlayerRight.svg";
import {useEffect, useState} from "react";
import useCreateHmac from "../../hooks/useCreateHmac.jsx";
import useGenerateRandomItem from "../../hooks/useGenerateRandomItem.jsx";

export default function GameScreen({ moves }) {

    const {
        generateSecretKey,
        createHmac
    } = useCreateHmac()

    const {
        getRandomMove
    } = useGenerateRandomItem({moves})

    const [playerMove, setPlayerMove] = useState("");
    const [isComputerMoveVisible, setIsComputerMoveVisible] = useState(false);

    const [computerMove, setComputerMove] = useState(getRandomMove);
    const [secretKey, setSecretKey] = useState("");
    const [hmac, setHmac] = useState("");
    const [isReady, setIsReady] = useState(false);

    async function startNewGame() {
        setIsReady(false);
        setIsComputerMoveVisible(false);
        setPlayerMove("");

        await prepareGame();
    }

    async function prepareGame() {
        const computerMove = getRandomMove();
        const key = generateSecretKey();
        const hash = await createHmac(computerMove, key);

        setComputerMove(computerMove);
        setSecretKey(key);
        setHmac(hash);
        setIsReady(true);
    }

    function handlePlayerMove(choseStep) {
        if (!isReady || playerMove !== "") return;

        setPlayerMove(choseStep);
        setIsComputerMoveVisible(true);
    }

    useEffect(() => {
        const timer = setTimeout(() => {
            prepareGame();
        }, 0);

        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="game-screen">

            <Player
                imageSrc={PlayerLeft}
                text={playerMove}
                isChoiceVisible={true}
            />

            <div className="game-center">

                <Result
                    steps={moves}
                    computerMove={computerMove}
                    stepPlayer={playerMove}
                    startNewGame={startNewGame}
                    hmac={hmac}
                    secretKey={isComputerMoveVisible ? secretKey : ""}
                />

                <SelectionOptions
                    steps={moves}
                    chooseStep={handlePlayerMove}
                    disabled={!isReady || playerMove !== ""}
                />

            </div>

            <Player
                imageSrc={PlayerRight}
                text={computerMove}
                isChoiceVisible={isComputerMoveVisible}
            />

        </div>
    );
}
