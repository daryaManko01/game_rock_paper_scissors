import { useState } from "react";
import { getMagicItemNameGenerator } from "@ironarachne/made-up-names";
import "./Settings.css";

//хук
const nameGenerator = getMagicItemNameGenerator();

function generateName(existingNames) {
    const existing = new Set(
        existingNames.map(name => name.trim().toLowerCase())
    );

    for (let attempt = 0; attempt < 100; attempt++) {
        const [generatedName] = nameGenerator.generate(1);

        if (
            generatedName &&
            !existing.has(generatedName.trim().toLowerCase())
        ) {
            return generatedName;
        }
    }

    throw new Error("Could not generate a unique name");
}

function createStep(name) {
    return {
        id: crypto.randomUUID(),
        value: name,
        label: name
    };
}

export default function Settings({
                                     possibleSteps,
                                     setPossibleSteps
                                 }) {
    const [customCount, setCustomCount] = useState("");
    const [draggedId, setDraggedId] = useState(null);
    const [error, setError] = useState("");

    // Изменение количества ходов
    function changeCount(count) {
        const newCount = Number(count);

        if (
            !Number.isInteger(newCount) ||
            newCount < 3 ||
            newCount % 2 === 0
        ) {
            setError("Enter an odd number greater than or equal to 3");
            return false;
        }

        try {
            const updatedSteps = [...possibleSteps];

            while (updatedSteps.length > newCount) {
                updatedSteps.pop();
            }

            while (updatedSteps.length < newCount) {
                const existingNames = updatedSteps.map(
                    step => step.value
                );

                const newName = generateName(existingNames);

                updatedSteps.push(createStep(newName));
            }

            setPossibleSteps(updatedSteps);
            setError("");

            return true;
        } catch (error) {
            setError(error.message);
            return false;
        }
    }

    // Переименование хода
    function renameStep(id, newName) {
        setPossibleSteps(currentSteps =>
            currentSteps.map(step =>
                step.id === id
                    ? {
                        ...step,
                        value: newName,
                        label: newName
                    }
                    : step
            )
        );
    }

    // Начало перетаскивания
    function handleDragStart(event, id) {
        setDraggedId(id);

        event.dataTransfer.setData("text/plain", id);
        event.dataTransfer.effectAllowed = "move";
    }

    // Разрешаем перемещение элемента
    function handleDragOver(event) {
        event.preventDefault();
        event.dataTransfer.dropEffect = "move";
    }

    // Перемещение элемента
    function handleDrop(event, targetId) {
        event.preventDefault();

        const sourceId = event.dataTransfer.getData("text/plain");

        if (!sourceId || sourceId === targetId) {
            return;
        }

        setPossibleSteps(currentSteps => {
            const updatedSteps = [...currentSteps];

            const sourceIndex = updatedSteps.findIndex(
                step => step.id === sourceId
            );

            const targetIndex = updatedSteps.findIndex(
                step => step.id === targetId
            );

            if (sourceIndex === -1 || targetIndex === -1) {
                return currentSteps;
            }

            const [draggedStep] = updatedSteps.splice(
                sourceIndex,
                1
            );

            updatedSteps.splice(targetIndex, 0, draggedStep);

            return updatedSteps;
        });

        setDraggedId(null);
    }

    // Завершение перетаскивания
    function handleDragEnd() {
        setDraggedId(null);
    }

    return (
        <section className="settings">
            <h1 className="settings__title">
                Game settings
            </h1>

            <label className="settings__label">
                Number of moves

                <select
                    className="settings__select"
                    value={possibleSteps.length}
                    onChange={event =>
                        changeCount(event.target.value)
                    }
                >
                    {Array.from({ length: 10 }, (_, index) => {
                        const count = index * 2 + 3;

                        return (
                            <option key={count} value={count}>
                                {count}
                            </option>
                        );
                    })}

                    {possibleSteps.length > 21 && (
                        <option value={possibleSteps.length}>
                            {possibleSteps.length}
                        </option>
                    )}
                </select>
            </label>

            <label className="settings__label">
                Or enter a custom odd number

                <input
                    className="settings__input"
                    type="number"
                    min="3"
                    step="2"
                    value={customCount}
                    onChange={event =>
                        setCustomCount(event.target.value)
                    }
                />
            </label>

            <button
                type="button"
                onClick={() => {
                    if (changeCount(customCount)) {
                        setCustomCount("");
                    }
                }}
            >
                Apply
            </button>

            {error && (
                <p className="settings__error">
                    {error}
                </p>
            )}

            <h2 className="settings__subtitle">
                Moves order
            </h2>

            <p className="settings__description">
                Drag moves to change their order.
                You can also edit their names.
            </p>

            <div className="settings__list">
                {possibleSteps.map((step, index) => (
                    <div
                        key={step.id}
                        className="settings__item"
                        draggable
                        onDragStart={event =>
                            handleDragStart(event, step.id)
                        }
                        onDragOver={handleDragOver}
                        onDrop={event =>
                            handleDrop(event, step.id)
                        }
                        onDragEnd={handleDragEnd}
                        style={{
                            opacity: draggedId === step.id ? 0.4 : 1
                        }}
                    >
                        <span className="settings__drag">
                            ⠿
                        </span>

                        <input
                            className="settings__input"
                            value={step.label}
                            onChange={event =>
                                renameStep(step.id, event.target.value)
                            }
                            onMouseDown={event =>
                                event.stopPropagation()
                            }
                        />

                        <span className="settings__number">
                            {index + 1}
                        </span>
                    </div>
                ))}
            </div>
        </section>
    );
}
