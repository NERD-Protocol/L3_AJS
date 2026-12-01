console.log("отправил запрос постов в сервер"); //Это я проверял как вообще работает запрос
GetInfo("posts", function(posts)
{
    let sortedPosts = SortPosts(posts);
    console.log("отсортированные посты:\n", sortedPosts);
})

console.log("отправил запрос комментариев в сервер");
GetInfo("comments", function(comments)
{
    let sortedComments = SortComments(comments);
    console.log("отсортированные комментарии:\n", sortedComments);
})

console.log("отправил запрос пользователей в сервер");
GetUsers().then(function(users)
{
    console.log("пользователи:\n", users);
})

console.log("отправил запрос задач в сервер");
GetToDos().then(function(toDos)
{
    console.log("дела:\n", toDos);
})