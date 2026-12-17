import './App.css'
import {BrowserRouter, Routes, Route, Link} from 'react-router-dom';
import SettingsButton from "../SettingsButton/SettingsButton.jsx";
import PlayButton from "../PlayButton/PlayButton.jsx";
import GameScreen from "../GameScreen/GameScreen.jsx";
import Settings from "../SettingsPage/Settings.jsx";
import {useState} from "react";

export default function App() {

    const [possibleSteps, setPossibleSteps] = useState([
        { id: "rock", value: "Rock", label: "Rock" },
        { id: "paper", value: "Paper", label: "Paper" },
        { id: "scissors", value: "Scissors", label: "Scissors" },
    ]);

    return (
        <BrowserRouter>
            <div className="app">
                <nav className="app__nav">
                    <Link to="/">
                        <PlayButton/>
                    </Link>

                    <Link to="/settings">
                        <SettingsButton/>
                    </Link>
                </nav>

                <main className="app__main">
                    <Routes>
                        <Route path="/" element={<GameScreen possibleSteps={possibleSteps}/>}/>
                        <Route path="/settings" element=
                            {
                                <Settings
                                    possibleSteps={possibleSteps}
                                    setPossibleSteps={setPossibleSteps}
                                />
                            }/>
                    </Routes>
                </main>
            </div>
        </BrowserRouter>
    );
}