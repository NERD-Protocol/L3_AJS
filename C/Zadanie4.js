async function GetChangedToDos()
{
    let toDos = await GetInfo("todos");

    let result = [];
    for(let i = 0; i < toDos.length; i++)
        if(toDos[i].completed === false)
            result.push(toDos[i]);

    return result;
}