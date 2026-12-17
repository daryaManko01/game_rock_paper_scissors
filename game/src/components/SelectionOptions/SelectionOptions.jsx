import { useState } from "react";
import "./SelectionOptions.css";

export default function SelectionOptions({steps, chooseStep, disabled}) {

    const [selected, setSelected] = useState(steps[0].value); //берем первый ход из списка для выбора

    const handleClick = () => {
        chooseStep(selected);
    };

    return (
        <section className="selection-options">
            <select
                className="selection-options__select"
                value={selected}
                onChange={(e) => setSelected(e.target.value)}
            >
                {steps.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>

            <button
                className="selection-options__button"
                type="button"
                disabled={disabled}
                onClick={() => {handleClick();}}
            >
                Confirm
            </button>
        </section>
    );
}
