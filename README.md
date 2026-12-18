# Coin Toss React Game 

This game was built with React and Vite to demonstrate a randomized coin toss game. The computer will generate a randomized coin toss - heads or tails. The user will click the "heads" or "tails" button to select their coin flip. 

If their coin flip choice matches the computer-generated coin toss, the user wins a singular game. If their choice does not match the computer-generated coin toss, the user loses. the game. 
As the user plays the game, dynamic counters for wins, losses, and total coin tosses will be updated
To reset the game, the user will push the "reset" button 
To implement accessibility standards, I've incorporated a responsive layout in light-mode and accessibility screen readers (tools used for this include semantic HTML tags, and ARIA attributes in HTML)

#Component Structure

1. /App.jsx in src folder - Parent react component storing game use state and passing props from the child component 
2. /ReactCoinToss.jsx - Contains two child components 
3. /GameSetup - receives' user's interactive "heads" or "tails" call and epxorts it to the parent component
4. /ReactCoinToss - updates the "display" features (coin toss results, score counters, button "onClick" activity, etc.)

#How to Run This Game Locally: 

1. Clone the repository and open the project folder
2. Install the dependencies - because this Game uses React, some additional tools will need to be installed:
   ```bash 
   npm Install

To run/test/oreview the game, run the following terminal command: npm run dev