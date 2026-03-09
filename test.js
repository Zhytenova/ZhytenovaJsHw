var x;
var n=null;
var res = false | n || x || 'Просто рядок' || (x = 5) | true;
console.log(res); // Цікаво, що опиниться у цій змінній?
console.log(x);