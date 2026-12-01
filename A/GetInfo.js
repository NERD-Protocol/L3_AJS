//path без /, только название если чо
function GetInfo(path, callBack) 
{
    fetch("https://jsonplaceholder.typicode.com/" + path).then(function(responce)
{
    return responce.json();
}).then(function(data)
{
    callBack(data);
})
}