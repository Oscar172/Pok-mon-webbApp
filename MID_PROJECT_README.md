# MID PROJECT REVIEW- POKEMON MEMORY EVOLUTION

!!DONT FORGET TO SCROLL DOWN ON HOMEPAGE TO FIND GAME!!

## Minimum requirements

### that you have setup the basic framework code (e.g. the skeleton)
Fully met. The game can be played.

### have initial layout of your app
Initial layout that includes Homepage, header, game and Sign In (auth) are complete. LeaderBoard is to be implemented and not part of the initial layout.

### showing the data from at least one API call
The evolution data needed for generating the card setup. The pictures (sprites) and names in the gameView are API-data.

## Short description of your project
Pokémon Evolution Memory is a daily memory puzzle using data from (PokeAPI).

In this game the player needs to find a complete evolution family, for example Bulbasaur, Ivysaur and Venusaur, to gather points. A new puzzle is generated every day from a data based seed to ensure that all players get the same puzzle board on the same day. The Pokémon generation used for the memory rotates daily.

Normal: 9 cards, 900 points + 100 finishing bonus

Expert: 12 cards, 1200 points + 300 finishing bonus

The player starts with 6 lives, flipping a card from a different family than the first card costs the player a life.

## What we have done
Created logic for dissecting the correct evolution family for each generation, since in later generations there are evolutions stages added onto older evolution families. Then generating a deterministic seeded card setup that matches the grid size.

Completed database structure for storing only the current day's progress and saving to a leaderboard collection and authentication.

Persistence per user is written but not implemented at this time (9/12), but might be tonight or tomorrow.

Two user prototypes tests have been conducted using the “think aloud” method, this led us from our first idea “Guess the Pokémon” to our new idea “Pokémon Evolution Memory”.

In the model the game logic for flipping cards, matching complete evolution families, lives, score, mistakes, and game status has been implemented.

Saved games have been implemented, a player can switch between Normal and Expert in the middle of a game and continue where they left off.

Views have been created together with corresponding presenters. Currently there is a home page with difficulty selection and today’s generation, game board, header loading view and a sign-in page.

## What we still plan to do

Persistence implementation

Formative user test on friday 11/2.

Routing, navigation.

LeaderboardView and presenter pair - Fetching different filtered data from the leaderboard collection for different leaderboards.

Go through and double check architecture again

Bug searching and correction

Oversee database and potential unneeded data

Clean up unneeded code - For example removing unused

Rewrite unclear and add more comments where needed

## Your project file structure (short description/purpose of each file)

### src
index.jsx - Creates the reactive model, App component and decides which screen is shown.

style.css - Tailwind import, theme colors/fonts

### model
pokemonModel.js - Application state. Game logic, score, difficulty, lives, generation rotation, saved games, quotes.

resolvePromiseModel.js - Tracks a promise’s data and error in a promise state object

### service
pokemonService.js - Fetches data from PokéAPI and builds the daily memory.

firebaseConfig.js - Initializes Firebase and exports the auth object.

### persistence
firestorePersistence.js-  Handles persistence and database collections.

### feature/users
authService.js - Calls on Firebase Authentication to sign in users.

userModel.js - The user part of the model, current user, error message and log in.

### presenters
homePagePresenter.jsx - Connects the model to the home page.

gamePresenter.jsx - Connects the model to the game and handles loading states.

headerPresenter.jsx - Connects the model to the header.

authPresenter.jsx - Connects the model to the sign in view.

loadingPresenter.jsx - Connects to index to activate when page is loading (!props.model.ready)

### views
homePageView.jsx - Start page, title, today’s generation, difficulty buttons and start button.

gameView.jsx - The game board, cards, lives, store, status and wrong guess quotes.

HeaderView.jsx - Top bar with the app name, sign in button and leaderboard button.

authView.jsx - Sign in and account creation.

loadingView.jsx - Spinning Pokémon ball shown when puzzle is loading.

leaderboardView.jsx - Empty for now, placeholder for the coming leaderboard.

### other
AI_USAGE.md - Documentation of the AI tools used and the most useful prompts as well as the contribution from the prompts.

User prototype test 1.md - First user test, three different Lovable prototypes, led to evolution memory concept.

User prototype test 2.md - Second user test, test on the memory prototype, led to removing “Check Group”.
