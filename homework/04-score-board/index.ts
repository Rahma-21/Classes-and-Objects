// Task 4: score-board
// A small project: private list, methods and getters.
//
// - players is a private array of Player.
// - addPlayer(name) adds a player with 0 points.
// - addPoints(name, points) adds points. Unknown names are ignored.
// - The getter leader returns the player with the most points, or undefined when there are no players.
// - The getter total returns all points together.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// nobody
// Max
// 35

interface Player {
  name: string;
  points: number;
}

// Write the class ScoreBoard here.
class ScoreBoard{
  constructor(private players: Player[] = []){}

  addPlayer(name: string){
      this.players.push({name, points: 0 })
  }

  addPoints(name: string, points: number){
   
   const player =  this.players.find((p) => p.name === name);

    if (!player) return;

    player.points += points;
  }

  get leader(){
      if(this.players.length === 0) return undefined;
      
     else{
      return [...this.players].sort((a,b) => b.points - a.points)[0];
    } 
  }

  get total(): number{
    return this.players.reduce((sum , pointes) => sum + pointes.points,0);
  }
}
 
const board = new ScoreBoard();
console.log(board.leader?.name ?? "nobody");

board.addPlayer("Ana");
board.addPlayer("Max");
board.addPoints("Ana", 10);
board.addPoints("Max", 25);
board.addPoints("Ira", 99);

console.log(board.leader?.name);
console.log(board.total);
