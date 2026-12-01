function GetToDos()
{
    return fetch("https://jsonplaceholder.typicode.com/todos").then(function(responce)
{
    return responce.json();
}).then(function(toDos)
{
    let result = [];
    for(let i = 0; i < toDos.length; i++)
        if(toDos[i].completed === false)
            result.push(toDos[i]);

    return result;
})
}