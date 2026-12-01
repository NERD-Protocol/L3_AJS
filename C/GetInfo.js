async function GetInfo(path) 
{
    let responce = await fetch("https://jsonplaceholder.typicode.com/" + path);
    let info = await responce.json();
    return info;
}