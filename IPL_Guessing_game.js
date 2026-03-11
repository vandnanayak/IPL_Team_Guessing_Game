let arr = [
    {
        team:'CSK',
        primary:'Yellow',
        secondary:'blue',
        fullName:'Chennai super king',
        trophies: 5,
        captain:'Ms Dhoni',
    },
    {
        team: 'MI',
        primary: 'Blue',
        secondary: 'Gold',
        fullName: 'Mumbai Indians',
        trophies: 5,
        captain: 'Hardik Pandya',
    },
    {
        team: 'RCB',
        primary: 'Red',
        secondary: 'Black',
        fullName: 'Royal Challengers Bengaluru',
        trophies: 0,
        captain: 'Faf du Plessis',
    },
    {
        team: 'KKR',
        primary: 'Purple',
        secondary: 'Gold',
        fullName: 'Kolkata Knight Riders',
        trophies: 3,
        captain: 'Shreyas Iyer',
    },
    {
        team: 'RR',
        primary: 'Pink',
        secondary: 'Blue',
        fullName: 'Rajasthan Royals',
        trophies: 1,
        captain: 'Sanju Samson',
    },
]

let info = document.querySelector('#info')
let btn = document.querySelector('button')
let main = document.querySelector('main')

btn.addEventListener('click',function(){
    let num = Math.floor(Math.random()*arr.length)
   info.innerHTML = `${arr[num].team} <br>
   ${arr[num].fullName} <br>
   ${arr[num].trophies} <br>
   ${arr[num].captain}   `
   
   main.style.backgroundColor = arr[num].secondary
   info.style.backgroundColor = arr[num].primary
    
});



