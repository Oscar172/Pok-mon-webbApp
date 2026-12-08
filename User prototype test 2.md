# DH2642 - Pokémon Project

## User prototype test #1 2026-12-4
**User description:**
Male, 30 years old. 
Pokemon fan with wide knowledge, also a web developer.

**Documentation:**
The user test session was performed in swedish over zoom and documented in text.
The resulting swedish text was translated into english by using AI, Gemini Hydrogen.

## User test
**Difficulty:**
You can make it harder by letting players choose different difficulty levels, such as increasing the size of the memory board, as well as by using different generations. For example, mixing different generations in the same memory game would make it a bit more challenging.

A super difficult option would be to have one pair from Gen 1, one pair from Gen 5, one pair from Gen 8, and so on, where you only match Pokémon that belong to the same generation. For instance, you would match Pikachu with Bulbasaur from Gen 1 as a pair.

Another option could be letting players choose which generation they want to play, or if they want to mix generations. Not sure how that would work with everyone getting the same memory board every day, though, so that could be something to add if there is time.

The current difficulty level was reasonable enough to be fun for people who aren't just Pokémon experts.

**Design vs. Code:**
Based on his experience, it is easiest to decide on all features and the purpose of the website before starting development—which buttons we should have and why, what happens when you click them, etc. If we can easily use Lovable, he thought it would be worth putting together the site as we envision it "finished" first. That makes it easier for multiple people to work on the code, since you don't have to sit together while coding to discuss how different features should work when it's already been decided.

**Other:**
The "Check group" button was very unclear—is it even needed? Removing it adds more playability. If I flip a card and then another card that doesn't belong to the same family, they flip back over—good. If I flip two cards that belong to the same family, it should either show as correct and be completed, or wait for another matching card to be flipped. Once all cards belonging to the same family have been flipped correctly, it should automatically mark them as correct. In regular memory games, usually only two cards go together, which is why the "Check group" button wasn't intuitive to use. Removing the difficulty of having to know how many evolutions a Pokémon has takes away a bit of the challenge, but it makes the game much more intuitive and playable, so it is definitely worth considering. The game can be made harder in other ways.

I didn't realize I had lost. When all lives are gone, something should pop up informing me that I failed to guess correctly today—like "GAME OVER" across the screen. Something like "1 LIFE LEFT" or "-1 <3" could also pop up when you guess wrong, so you understand that you are losing lives or about to lose.

Everything to the right of the memory board feels a bit unclear and should be more straightforward—for example, just having score and lives, but larger.

When you guess wrong, a small text appears saying something like "wrong family." This should appear much more clearly across the screen: "WRONG FAMILY -50 POINTS!"

The results page????? Right now it's the exact same as the memory page. Either remove it completely or make it show previously played memory games.

**Good for Gamification:**
Collecting Pokémon is a great idea. Things that make people want to play are usually leaderboards, unlocking things (like collecting Pokémon), and streaks. A tip is to look at Duolingo—people come back every day to a language game; it's the gamification final boss.

Confetti is good; there could even be more of it.

It is always better to have points that go up rather than down. When you get a pair, display "100 POINTS" across the screen. Seeing confetti and big points across the screen gives satisfaction and makes you want to keep going.

It should be clearer when you lose, similar to what was mentioned above.

It should be clear when you finish/win—some text across the screen and more/different confetti. Afterward, you could get a prompt like "Do you want to save your score to the leaderboard?" as an incentive to create a profile and join the leaderboard.
If the results page is kept, display a message for logged-out users like "Log in to save your result."

In general, big numbers/points popping up across the screen are great for gamification.

Streaks make people want to come back the next day. A leaderboard for the players with the highest streaks is also an idea.

## Tested prototype
https://daily-branching-pokemon.lovable.app/
## Resulting prototype
https://pokedex-evolution-daily.lovable.app

### Resulting creative changes

**Creative Decisions:**

Remove the "Check puzzle" button and let it auto-validate completely. Pokémon without evolutions must be opened first and individually.

Difficulty levels: larger memory boards, introducing 9 (Normal) and 12 (Expert).

On the leaderboard, display a separate row for the player's own results (showing their rank/position as well).

Daily Puzzle, Leaderboard, Sign in, and possibly sound effects.

Add a user notification when guessing wrong, randomizing Pokémon-inspired messages (inspirational/fun quotes) for wrong guesses. More confetti when guessing right.

When the player finishes, show a popup. If not logged in, suggest creating an account to save their score to the leaderboard.

Points that go up when guessing right instead of counting down. Include a bonus if the entire puzzle is solved (part of gamification).

Pixelated hearts.

Do not implement collecting daily pokemon for completing the days challenge yet, due to time constraints.