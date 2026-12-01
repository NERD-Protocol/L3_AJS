async function GetSortedComments()
{
    let comments = await GetInfo("comments");

    let sortedComments = comments.slice();
    sortedComments.sort(function(a, b) 
    {
        if (a.name < b.name)
            return -1;
        if (a.name > b.name)
            return 1;
        return 0;
    });
    return sortedComments;
}