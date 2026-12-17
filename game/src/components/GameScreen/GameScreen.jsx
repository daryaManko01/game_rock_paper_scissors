import "./GameScreen.css";

import Result from "../Result/Result.jsx";
import SelectionOptions from "../SelectionOptions/SelectionOptions.jsx";
import Player from "../Player/Player.jsx";
import PlayerLeft from "../../../public/assets/PlayerLeft.svg";
import PlayerRight from "../../../public/assets/PlayerRight.svg";
import {useEffect, useState} from "react";

export default function GameScreen({ possibleSteps }) {

    function generateRandomItem() {
        const randomItem = possibleSteps[
            Math.floor(Math.random() * possibleSteps.length)
            ];

        return randomItem.value;
    }

    function generateSecretKey() {
        const bytes = new Uint8Array(32);
        crypto.getRandomValues(bytes);

        return Array.from(bytes)
            .map(byte => byte.toString(16).padStart(2, "0"))
            .join("");
    }

    async function createHmac(step, key) {
        const keyBytes = new Uint8Array(
            key.match(/.{2}/g).map(byte => parseInt(byte, 16))
        );

        const cryptoKey = await crypto.subtle.importKey(
            "raw",
            keyBytes,
            { name: "HMAC", hash: "SHA-256" },
            false,
            ["sign"]
        );

        const signature = await crypto.subtle.sign(
            "HMAC",
            cryptoKey,
            new TextEncoder().encode(step)
        );

        return Array.from(new Uint8Array(signature))
            .map(byte => byte.toString(16).padStart(2, "0"))
            .join("");
    }

    const [chosePlayer, setChosePlayer] = useState("");
    const [visible, setVisible] = useState(false);

    const [stepComputer, setStepComputer] = useState(generateRandomItem);
    const [secretKey, setSecretKey] = useState("");
    const [hmac, setHmac] = useState("");
    const [isReady, setIsReady] = useState(false);

    async function startNewGame() {
        setIsReady(false);
        setVisible(false);
        setChosePlayer("");

        await prepareGame();
    }

    async function prepareGame() {
        const computerMove = generateRandomItem();
        const key = generateSecretKey();
        const hash = await createHmac(computerMove, key);

        setStepComputer(computerMove);
        setSecretKey(key);
        setHmac(hash);
        setIsReady(true);
    }

    function choseStepOfPlayer(choseStep) {
        if (!isReady || chosePlayer !== "") return;

        setChosePlayer(choseStep);
        setVisible(true);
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
                text={chosePlayer}
                isChoiceVisible={true}
            />

            <div className="game-center">

                <Result
                    steps={possibleSteps}
                    stepComputer={stepComputer}
                    stepPlayer={chosePlayer}
                    startNewGame={startNewGame}
                    hmac={hmac}
                    secretKey={visible ? secretKey : ""}
                />

                <SelectionOptions
                    steps={possibleSteps}
                    chooseStep={choseStepOfPlayer}
                    disabled={!isReady || chosePlayer !== ""}
                />

            </div>

            <Player
                imageSrc={PlayerRight}
                text={stepComputer}
                isChoiceVisible={visible}
            />

        </div>
    );
}
