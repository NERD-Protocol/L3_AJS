async function RunAsync()
{
console.log("отправил запрос постов в сервер через await и async");
let posts = await GetSortedPosts();
console.log("отсортированные посты через await и async:\n", posts);

console.log("отправил запрос комментариев в сервер через await и async");
let comments = await GetSortedComments();
console.log("отсортированные комментарии через await и async:\n", comments);

console.log("отправил запрос пользователей в сервер через await и async");
let users = await GetChangedUsers();
console.log("пользователи через await и async:\n", users);

console.log("отправил запрос задач в сервер через await и async");
let toDos = await GetChangedToDos();
console.log("дела через await и async:\n", toDos);
}
RunAsync();