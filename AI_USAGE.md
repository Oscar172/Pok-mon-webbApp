# AI Usage Documentation

## AI Tools Used 
- ChatGPT (GPT-6.1-Sol)
- Lovable
- Gemini (Gemini 4 Hydrogen)

## Responsibility

AI use for User prototype test documentation and associated work with that are described in each of those documents.

All AI-generated code was reviewed, tested and adapted by the project members to ensure compliance with the course requirements.
*Add to this before handing in mid-project review if we missed something*

## Useful Prompts

### 1. Example 

**Prompt:**
Copy the exact prompt. "...you only need to document the most useful prompts rather than every prompt or the entire conversation." -Yu Zhang

**Contribution:**
"Briefly describe how AI contributed to your implementation." -Yu Zhang

**Prompt:**
[Insert prompt]

**Contribution:**
[Describe how AI contributed]

### 2. Lovable, identifying methods for our Model from Prototype
**Prompt:**
Decide what data and methods are going to be in the Model. This may change as the project grows, and then you'll have to commit to the Model, which everybody uses.

Maybe name an Application state (model) responsible who makes sure that there are no conflicts, and notifies all group members to pull the new Model.

Move the resolvePromise you had in bootstrapping to a Model method

Above is the description where in our project we are now.
In our own project we want to create this game. You know the frameworks etc. from before. Right now we want to identify methods for our model that are needed but we want to write them ourselves. The data we want to identify on our own.

**Contribution:**
This gave us some initial structure for our Model in order to more quickly divide work, get started and also helped identify the needed methods for working towards creating our game.

For example: 
    loadDailyPuzzle(date, seed?)
    flipCard(pokemonId)
    checkGroup()
    resolveTurn()
    calculateScore()
    restartGame(newSeed?)
    saveResult()

The prompt was run again after User Prototype test 2, in order to identify needed changes. For example, removing checkGroup().

### 3. Gemini, creating seed for daily memorymap
**Prompt:**
Implement deterministic daily puzzle seeding using ${date}-${difficulty} (with an optional devSeed override) so everyone gets the exact same board per date and mode, while keeping Normal and Expert distinct.

Convert the seed string into a numeric value to drive a simple, stateless pseudo-random generator, ensuring unpredictable shuffling across both the candidate Pokémon pool (preventing sequential Pokédex clustering) and the final board layout while keeping the logic straightforward and maintainable.

**Contribution:**
By getting examples from Gemini it helped to create the seeding structure for the daily puzzle game.


### 4. Loavable, Feedback on View architecture
**Prompt:**
topbar View (headerView)
HomePageView (startPage)
GameView(
-	NormalView
-	ExpertView)
suspenseView (loadingView) (ev pokemonboll)

(leaderboard View)
		Leaderboard
            DAILY
            ALL-TIME
            Top 10
(authenticationView)

We thought about building these views first

**Contribution:**
In the prompt are the initial views that the group identified needed to be built, with the later views in round brackets (). Lovable recommended to combine NormalView and ExpertView into just one GameView where the gridsize can be changed depending on the card amount.

Lovable also suggested which props migth suit each views.


### 5. Gemini, Correcting on function removeLaterEvolutions in pokemonService.js
**Prompt:**
Write a JavaScript function that flattens a nested PokéAPI evolution chain into a flat array of card objects and filters out Pokémon from later generations. Use standard for loops instead of recursion, attach the total family size to each card, and briefly explain how the loop handles multiple evolution stages and avoids duplicates.

**Contribution:**
Helped correct and build the function for filtering away later generations from an evolution chain. Handling the specific API-structure.

### 6. Gemini, Writing main part of getDailyPuzzle in pokemonService.js
**Prompt:**
Help me finish getDailyPuzzle in pokemonService.js using my existing helper functions (getCardCountForDifficulty, getGenerationConfig, extractIDfromURL, getEvolutionChainForPokemon, and seededRandom).

**Contribution:**
Wrote main part of getDailyPuzzle based on manually written code structure and provided the logic to solve the user specified filtering. The comments were added manually.

### 7. Gemini, correcting loadDailyPuzzle in pokemonModel.js
**Prompt:**
loadDailyPuzzle(date, difficulty, generation, devSeed) {

const promise = getDailyPuzzle(date, difficulty, generation, devSeed);

resolvePromise(promise, this.evolutionChainPromiseState);


// retrun set this.cards to = promise?

},

How is the loadDailyPuzzle affected by the finished getDailyPuzzle?

**Contribution:**
Gemini corrected the earlier written function to work with the finished getDailyPuzzle.


### 8. Claude identifying helper functions for saving a game
**Prompt:**
Help me to identify if there are any helper functions that could be implemented to help with writing a function that saves a games information so that a user could go back to an uncompleted game without losing what they already played.

**Contribution:**
Claude identified the helper functions needed to save and restore a game: getCurrentGame, which takes a snapshot of the current game, and loadGame, which loads a snapshot back into the model. It also suggested reusing our existing restartGame when there is no saved game. It pointed out that half-flipped cards and a locked board should not be saved, since they belong to the current turn. We used these helpers in chooseDifficulty.


### 9. ChatGPT generating a spinning pokéball as a loading.gif
**Propmt:**
Create CSS for .loading-view and .loading-pokeball: center a spinning red-and-white Poké Ball with text underneath. Use a gradient, a pseudo-element for the center button, and a one-second rotation animation.

**Contribution:**
AI generated CSS for the loading view, including the Poké Ball design, centered layout, and spinning animation.


### 10. Gemini, correcting and finishing firestoreModel.js
**Prompt:**
[The then code for firestoreModel.js]
Help correct my code and point out any logical errors as well as the connection/imports from firebase. Clarify the authChangeState.

**Contribution:**
It pointed out savedGames type should be reset to {} and not null. Also proposed ?? instead of || to avoid valid falsy values are not overwritten.

Explained authStateChangedACB thoroughly to student and wrote the code for it based on the student skeleton. Corrected the logic for logging in and out and discussed with the user how to achieve the aim.

Proposed next steps for implementing persistance.


### 11. Gemini, adapting firestoreModel.js
**Prompt:**
Okay, new decision. We're doing persistence for authenticated users only — no local storage. We want a feature where logged-in users keep their progress for today's game, but it becomes invalid/outdated the next day. We want the leaderboard data to be the same for both daily and all-time, just filtered differently. We also want to include seed and generation so we can filter by generation later on.

We also want to be able to display a specific user's score and ranking on a separate row in a leaderboardView later on — how will that look in firestorePersistence? We renamed it to that from firebaseModel.

**Contribution:**
Proposed a filter for only returning todays game, so that there is no risk for receiving an old game. Produced code for leaderboard collection.

Discussed and showed counterpoints when later asked about seed and generation potentially being unneeded since it can be derived from other stored data. Bug-searched existing code and found leftovers from non-authenticated user.

### 11. XX
**Prompt:**
[Insert prompt]

**Contribution:**
[Describe how AI contributed]
### 8. Styling with Tailwind CSS

### Workflow
For the visual design of the application AI tools (Claude, ChatGPT and Gemini) has been used to help write Tailwind CSS classes.

AI has only been used for styling, the class strings in our views and theme/color fonts in our CSS. The styling does not change any application logic.

**Prompt:**
Example: In gameView a score box is shown, the text inside is too long and wraps around to a new line. What in the current classes can I change to make the box wider and/or prevent the text to wrap?

**Contribution:**
Example: AI explained that the lives/score row used two equal columns (`sm:grid-cols-2`) and suggested `sm:grid-cols-[auto_1fr]` so that the score box gets the remaining space. AI also suggested `whitespace-nowrap` to prevent the text from wrapping around.

### 9. Claude generated wrong guess quotes
**Prompt:**
We are a project group named Garbage Collector Crew. We are building a pokémon puzzle and want to have some funny quotes pop up when a user guesses wrong. Help us come up with some funny pokemon based quotes that we could use. 

**Contribution:**
Claude suggested a list of short, Pokémon-themed quotes to show when the player guesses wrong, for example "Psyduck is confused... and so are you!", "Even Magikarp knows those don't match!" and "A wild MISMATCH appeared!". The quotes were written in a Pokémon style rather than copied from the games or the anime. We chose the ones we liked, added some of our own, and hardcoded them in `MISMATCH_QUOTES` in `pokemonModel.js`.
