// Check login
window.addEventListener('DOMContentLoaded', () => {
    const username = sessionStorage.getItem('username');
    if(!username){
        // redirect to login if not logged in
        window.location.href = 'login.html';
    } else {
        const welcomeMsg = document.querySelector('.welcome-message');
        welcomeMsg.textContent = `Welcome, ${username}!`;
    }
});

// Logout
const logoutBtn = document.getElementById('logout-btn');
if(logoutBtn){
    logoutBtn.addEventListener('click', () => {
        sessionStorage.removeItem('username');
        window.location.href = 'login.html';
    });
}

// Post functionality
const postBtn = document.getElementById('post-btn');
const postInput = document.getElementById('post-input');
const postsContainer = document.getElementById('posts-container');

if(postBtn){
    postBtn.addEventListener('click', () => {
        const content = postInput.value.trim();
        if(content === ''){
            alert('Please enter something to post.');
            return;
        }

        const post = document.createElement('div');
        post.classList.add('post');
        post.innerHTML = `
            <p>${content}</p>
            <div class="post-actions">
                <button class="like-btn">Like</button>
                <button class="comment-btn">Comment</button>
            </div>
        `;

        postsContainer.prepend(post);
        postInput.value = '';

        const likeBtn = post.querySelector('.like-btn');
        let liked = false;
        likeBtn.addEventListener('click', () => {
            liked = !liked;
            likeBtn.textContent = liked ? 'Liked' : 'Like';
        });

        const commentBtn = post.querySelector('.comment-btn');
        commentBtn.addEventListener('click', () => {
            const comment = prompt('Enter your comment:');
            if(comment){
                const commentEl = document.createElement('p');
                commentEl.style.marginLeft = '10px';
                commentEl.textContent = 'Comment: ' + comment;
                post.appendChild(commentEl);
            }
        });
    });
}