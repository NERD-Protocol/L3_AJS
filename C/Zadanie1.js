async function GetSortedPosts()
{
    let posts = await GetInfo("posts");

    let sortedPosts = posts.slice();
    sortedPosts.sort(function(a, b) {return b.title.length - a.title.length});
    return sortedPosts;
}