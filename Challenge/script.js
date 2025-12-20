const game = {
    team1 : 'Bayern Munich',
    team2 : 'Borrussia Dortmund',

    players: [
       [ 'Neuer',
        'Pavard',
        'Martinez',
        'Alaba',
        'Daivs',
        'Muller',
        'Lewandowski',
        'Kimmich',
        'Alabar',
        'Daivsr',
        'Mullerr',
        'Lewandrowski',
        'Kimmirch'
       ],
       [
        'Neduer',
        'Pavdard',
        'Martdinez',
        'Alabad',
        'Ddaivs',
        'Mudller',
        'Lewdandowski',
        'Kimmdich',
        'Alabdea',
        'Daivesd',
        'Mulelerd',
        'Lewandodweski',
        'Kimmichde'
       ]
    ],
    score: '3:0',
    scored:['Mulelerd',
        'Lewandodweski',
        'Kimmichde'],
    date: 'Nov 9th, 2037',
    odds: {
        team1: 1.33,
        x: 3.25,
        team2: 2.55
    }
}

for(const [i,el] of game.scored.entries()){
    console.log(`Goal ${i+1}: ${el}`);
}
const values = Object.values(game.odds);
let totalvalue=0;
for(const value of values){
    totalvalue += value;
}
const average=totalvalue/(values.length);
    console.log(average);

for(const [key,value] of Object.entries(game.odds)){
    if(key==='x'){
        console.log(`game is draw at ${value}`);
    }
    else{console.log(`game won by ${key} by ${value}`);

    }
}