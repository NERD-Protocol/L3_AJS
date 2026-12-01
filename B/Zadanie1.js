function GetUsers()
{
    return fetch("https://jsonplaceholder.typicode.com/users").then(function(responce)
{
    return responce.json();
}).then(function(users)
{
    let result = [];
    for(let i = 0; i < users.length; i++)
    {
        let user = users[i];
        result.push(
            {
                id: user.id,
                name: user.name,
                username: user.username,
                email: user.email,
                phone: user.phone
            }
        );
    }
    return result;
})
}