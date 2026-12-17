import "./Player.css";

export default function Player({ imageSrc, text, isChoiceVisible}) {
    return (
        <section className="player-card">
            <figure className="player-card__image">
                <img src={imageSrc} alt="Игрок" />
            </figure>

            <p className="player-card__name">{isChoiceVisible ? text : "***"}</p>
        </section>
    )
}
