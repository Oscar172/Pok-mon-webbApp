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

### 2. Lovable identifying methods for our Model from Prototype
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


### 3. XX
**Prompt:**
[Insert prompt]

**Contribution:**
[Describe how AI contributed]