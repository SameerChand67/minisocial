function postThought(){
  const content = document.getElementById('newPost').value;
  const mediaInput = document.getElementById('mediaUpload');
  const file = mediaInput.files[0];

  const reader = new FileReader();
  reader.onloadend = function(){
    const mediaURL = file ? reader.result : null;
    const user = localStorage.getItem('user');
    const newEntry = {
      user,
      content,
      avatar: defaultAvatar + Math.floor(Math.random() * 70),
      likes: 0,
      media: mediaURL,
      type: file ? file.type : null
    };
    posts.unshift(newEntry);
    localStorage.setItem('posts', JSON.stringify(posts));
    document.getElementById('newPost').value = '';
    mediaInput.value = '';
    displayFeed();
  };

  if (file) {
    reader.readAsDataURL(file);
  } else {
    reader.onloadend(); // proceed without media
  }
}
function displayFeed(){
  feed.innerHTML = '';
  posts.forEach(post => {
    const div = document.createElement('div');
    div.className = 'post';

    let mediaHTML = '';
    if (post.media) {
      if (post.type.startsWith('image')) {
        mediaHTML = `<img src="${post.media}" style="max-width:100%;border-radius:8px;margin-top:0.5rem;">`;
      } else if (post.type.startsWith('video')) {
        mediaHTML = `<video controls style="max-width:100%;border-radius:8px;margin-top:0.5rem;"><source src="${post.media}" type="${post.type}"></video>`;
      }
    }

    div.innerHTML = `
      <div><img class="avatar" src="${post.avatar}" alt="avatar"><strong>${post.user}</strong></div>
      <p>${post.content}</p>
      ${mediaHTML}
      <div class="actions">
        <button onclick="likePost(${posts.indexOf(post)})">👍 ${post.likes}</button>
        <button>💬 Comment</button>
      </div>
    `;
    feed.appendChild(div);
  });
}
