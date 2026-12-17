const useGenerateRandomItem = ({moves}) => {

    function getRandomMove() {
        const randomItem = moves[
            Math.floor(Math.random() * moves.length)
            ];

        return randomItem.value;
    }

    return {
        getRandomMove: getRandomMove,
        moves
    }
}

export default useGenerateRandomItem;