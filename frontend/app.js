const postsContainer = document.getElementById('posts');
const postForm = document.getElementById('post-form');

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

                    <p>${comment.text}</p>

                    <button onclick="deleteComment(${comment.id})">
                        Komment törlése
                    </button>

                </div>
            `;
        });

        postDiv.innerHTML = `
            <h3>${post.title}</h3>

            <p>${post.content}</p>

            <h4>Kommentek</h4>

            ${commentsHtml}

            <form class="comment-form" data-postid="${post.id}">

                <textarea
                    placeholder="Írj kommentet..."
                    required
                ></textarea>

                <button type="submit">
                    Komment küldése
                </button>

            </form>
        `;

        postsContainer.appendChild(postDiv);
    });

    setupCommentForms();
}

// Komment formok kezelése
function setupCommentForms() {

    const commentForms = document.querySelectorAll('.comment-form');

    commentForms.forEach(form => {

        form.addEventListener('submit', async (event) => {

            event.preventDefault();

            const postId = Number(form.dataset.postid);

            const textarea = form.querySelector('textarea');

            const text = textarea.value;

            await fetch('http://localhost:3000/comments', {

                method: 'POST',

                headers: {
                    'Content-Type': 'application/json'
                },

                body: JSON.stringify({
                    text,
                    postId
                })
            });

            textarea.value = '';

            loadPosts();
        });
    });
}

// Komment törlés
async function deleteComment(commentId) {

    await fetch(`http://localhost:3000/comments/${commentId}`, {

        method: 'DELETE'
    });

    loadPosts();
}

// Új post létrehozása
postForm.addEventListener('submit', async (event) => {

    event.preventDefault();

    const title = document.getElementById('postTitle').value;

    const content = document.getElementById('postContent').value;

    await fetch('http://localhost:3000/posts', {

        method: 'POST',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify({
            title,
            content
        })
    });

    postForm.reset();

    loadPosts();
});

// Első betöltés
loadPosts();