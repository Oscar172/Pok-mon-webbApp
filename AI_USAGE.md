# AI Usage Documentation

## AI Tools Used 
- ChatGPT (GPT-6.1-Sol)
- Lovable
- Gemini (Gemini 4 Hydrogen)

## Responsibility

AI use for User prototype and associated work with that are described in that document.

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

### 2. Lovable identifying methods for our Model from Prototype
**Prompt:**
Decide what data and methods are going to be in the Model. This may change as the project grows, and then you'll have to commit to the Model, which everybody uses.

Maybe name an Application state (model) responsible who makes sure that there are no conflicts, and notifies all group members to pull the new Model.

Move the resolvePromise you had in bootstrapping to a Model method

Above is the description where in our project we are now.
In our own project we want to create this game. You know the frameworks etc. from before. Right now we want to identify methods for our model that are needed but we want to write them ourselves. The data we want to identify on our own.

**Contribution:**
This gave us some initial structure for our Model in order to more quickly divide work, get started and also helped identify the needed methods for working towards creating our game.

### 3. XX
**Prompt:**
[Insert prompt]

**Contribution:**
[Describe how AI contributed]

### 4. Claude identifying helper functions for saving a game
**Prompt:**
Help me to identify if there are any helper functions that could be implemented to help with writing a function that saves a games information so that a user could go back to an uncompleted game without losing what they already played.

**Contribution:**
Claude identified the helper functions needed to save and restore a game: getCurrentGame, which takes a snapshot of the current game, and loadGame, which loads a snapshot back into the model. It also suggested reusing our existing restartGame when there is no saved game. It pointed out that half-flipped cards and a locked board should not be saved, since they belong to the current turn. We used these helpers in chooseDifficulty.