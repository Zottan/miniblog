const postsContainer = document.getElementById('posts');
const commentForm = document.getElementById('comment-form');

// Postok lekérése
async function loadPosts() {

    const response = await fetch('http://localhost:3000/posts');

    const posts = await response.json();

    postsContainer.innerHTML = '';

    posts.forEach(post => {

        const postDiv = document.createElement('div');
        postDiv.classList.add('post');

        let commentsHtml = '';

        post.comments.forEach(comment => {
            commentsHtml += `
                <div class="comment">
                    ${comment.text}
                </div>
            `;
        });

        postDiv.innerHTML = `
            <h3>${post.title}</h3>
            <p>${post.content}</p>

            <h4>Kommentek</h4>
            ${commentsHtml}
        `;

        postsContainer.appendChild(postDiv);
    });
}

// Komment küldése
commentForm.addEventListener('submit', async (event) => {

    event.preventDefault();

    const postId = document.getElementById('postId').value;
    const commentText = document.getElementById('commentText').value;

    await fetch('http://localhost:3000/comments', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            text: commentText,
            postId: Number(postId)
        })
    });

    commentForm.reset();

    loadPosts();
});

// Oldal betöltésekor postok lekérése
loadPosts();