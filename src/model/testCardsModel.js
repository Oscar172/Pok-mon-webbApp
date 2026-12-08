/* TEMPORARY: test cards until getDailyPuzzle returns real cards */
function testCard(id, name, familyId, familySize) {
    return {
        id: id,
        name: name,
        sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
        familyId: familyId,
        familySize: familySize,
    };
}

export const TEST_CARDS = {
    normal: [
        testCard(1, "bulbasaur", 1, 3),
        testCard(4, "charmander", 2, 3),
        testCard(16, "pidgey", 3, 3),
        testCard(2, "ivysaur", 1, 3),
        testCard(5, "charmeleon", 2, 3),
        testCard(17, "pidgeotto", 3, 3),
        testCard(3, "venusaur", 1, 3),
        testCard(6, "charizard", 2, 3),
        testCard(18, "pidgeot", 3, 3),
    ],
    expert: [
        testCard(7, "squirtle", 4, 3),
        testCard(1, "bulbasaur", 1, 3),
        testCard(17, "pidgeotto", 3, 3),
        testCard(5, "charmeleon", 2, 3),
        testCard(3, "venusaur", 1, 3),
        testCard(9, "blastoise", 4, 3),
        testCard(16, "pidgey", 3, 3),
        testCard(6, "charizard", 2, 3),
        testCard(8, "wartortle", 4, 3),
        testCard(4, "charmander", 2, 3),
        testCard(18, "pidgeot", 3, 3),
        testCard(2, "ivysaur", 1, 3),
    ],
};