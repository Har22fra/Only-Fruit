const db = {
  usersKey: 'onlyfruit_users',
  postsKey: 'onlyfruit_posts',
  messagesKey: 'onlyfruit_messages',
  notificationsKey: 'onlyfruit_notifications',
  sessionKey: 'onlyfruit_session',
  themeKey: 'onlyfruit_theme',
};

const state = {
  users: [],
  posts: [],
  messages: [],
  notifications: [],
  currentUser: null,
  view: 'feed',
  trending: ['#BerryBoost', '#MangoMood', '#CitrusWave', '#PeachVibes', '#BananaBeats', '#KiwiKicks'],
  fruitFacts: [
    'Pineapple enzymes help digestion and feel juicy fresh.',
    'Strawberries are the only fruit with seeds on the outside.',
    'Bananas glow blue under black light because of ripeness.',
    'Kiwi was once known as the Chinese gooseberry.',
    'Avocado is a fruit and a healthy creamy superfood.',
  ],
  memeTypes: ['Vibe Check', 'Chill Mode', 'Siren Screen', 'Social Proof', 'Infographic'],
  memeFruits: ['🍉 Watermelon', '🍓 Strawberry', '🍋 Lemon', '🍌 Banana', '🥭 Mango', '🍍 Pineapple', '🍑 Peach', '🍇 Grape'],
};

const dom = {};

function $(selector) {
  return document.querySelector(selector);
}

function $all(selector) {
  return Array.from(document.querySelectorAll(selector));
}

function parseJSON(key, fallback) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch (error) {
    return fallback;
  }
}

function saveJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function seedData() {
  if (state.users.length === 0) {
    state.users = [
      {
        id: crypto.randomUUID(),
        username: 'FruitQueen',
        email: 'queen@onlyfruit.com',
        password: 'Pomme123',
        bio: 'Ruling the orchard with vibe and juice.',
        avatar: 'https://images.unsplash.com/photo-1506806732259-39c2d0268443?auto=format&fit=crop&w=400&q=80',
        verified: true,
        createdAt: Date.now() - 86400000 * 10,
      },
      {
        id: crypto.randomUUID(),
        username: 'MangoMaven',
        email: 'mango@onlyfruit.com',
        password: 'Sweet2026',
        bio: 'Turning every day into a tropical story.',
        avatar: 'https://images.unsplash.com/photo-1510626176961-4b57f70d0c4f?auto=format&fit=crop&w=400&q=80',
        verified: false,
        createdAt: Date.now() - 86400000 * 6,
      },
      {
        id: crypto.randomUUID(),
        username: 'BerryBoss',
        email: 'berry@onlyfruit.com',
        password: 'Berries99',
        bio: 'Collecting likes, seeds and style.',
        avatar: 'https://images.unsplash.com/photo-1481349518771-20055b2a7b24?auto=format&fit=crop&w=400&q=80',
        verified: false,
        createdAt: Date.now() - 86400000 * 4,
      },
    ];
  }

  if (state.posts.length === 0) {
    state.posts = [
      {
        id: crypto.randomUUID(),
        authorId: state.users[0].id,
        image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1000&q=80',
        caption: 'Ripe mornings with berries and city glow.',
        likes: [state.users[1].id],
        comments: [
          { id: crypto.randomUUID(), userId: state.users[1].id, text: 'That light is unreal!', timestamp: Date.now() - 7200000 },
        ],
        createdAt: Date.now() - 7200000,
      },
      {
        id: crypto.randomUUID(),
        authorId: state.users[1].id,
        image: 'https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=1000&q=80',
        caption: 'Mango mania on the feed today.',
        likes: [state.users[0].id, state.users[2].id],
        comments: [],
        createdAt: Date.now() - 3600000,
      },
    ];
  }

  if (state.messages.length === 0) {
    state.messages = [
      {
        id: crypto.randomUUID(),
        senderId: state.users[0].id,
        recipientId: state.users[1].id,
        text: 'Just dropped a new fruit post 🍓',
        timestamp: Date.now() - 5400000,
      },
      {
        id: crypto.randomUUID(),
        senderId: state.users[1].id,
        recipientId: state.users[0].id,
        text: 'Love the color palette! 🌈',
        timestamp: Date.now() - 5200000,
      },
    ];
  }

  if (state.notifications.length === 0) {
    state.notifications = [
      {
        id: crypto.randomUUID(),
        userId: state.users[0].id,
        message: 'Your latest post went viral in the Fruit Feed.',
        read: false,
        createdAt: Date.now() - 3600000,
      },
      {
        id: crypto.randomUUID(),
        userId: state.users[0].id,
        message: 'MangoMaven sent you a message.',
        read: false,
        createdAt: Date.now() - 1200000,
      },
    ];
  }
}

function loadData() {
  state.users = parseJSON(db.usersKey, []);
  state.posts = parseJSON(db.postsKey, []);
  state.messages = parseJSON(db.messagesKey, []);
  state.notifications = parseJSON(db.notificationsKey, []);
  const session = parseJSON(db.sessionKey, null);
  state.currentUser = session ? state.users.find((user) => user.id === session.userId) || null : null;
  seedData();
  saveAll();
}

function saveAll() {
  saveJSON(db.usersKey, state.users);
  saveJSON(db.postsKey, state.posts);
  saveJSON(db.messagesKey, state.messages);
  saveJSON(db.notificationsKey, state.notifications);
}

function persistSession() {
  if (state.currentUser) {
    saveJSON(db.sessionKey, { userId: state.currentUser.id });
  } else {
    localStorage.removeItem(db.sessionKey);
  }
}

function bindDom() {
  dom.app = $('#app');
  dom.authScreen = $('#authScreen');
  dom.loadingScreen = $('#loadingScreen');
  dom.loginForm = $('#loginForm');
  dom.registerForm = $('#registerForm');
  dom.showRegister = $('#showRegister');
  dom.showLogin = $('#showLogin');
  dom.searchInput = $('#searchInput');
  dom.searchButton = $('#searchButton');
  dom.notificationToggle = $('#notificationToggle');
  dom.notificationBadge = $('#notificationBadge');
  dom.logoutButton = $('#logoutButton');
  dom.postForm = $('#postForm');
  dom.feedContainer = $('#feedContainer');
  dom.profileView = $('#profileView');
  dom.profileAvatar = $('#profileAvatar');
  dom.profileName = $('#profileName');
  dom.profileBio = $('#profileBio');
  dom.postCount = $('#postCount');
  dom.likeCount = $('#likeCount');
  dom.commentCount = $('#commentCount');
  dom.profilePosts = $('#profilePosts');
  dom.editProfileButton = $('#editProfileButton');
  dom.editProfileModal = $('#editProfileModal');
  dom.closeProfileModal = $('#closeProfileModal');
  dom.editProfileForm = $('#editProfileForm');
  dom.editUsername = $('#editUsername');
  dom.editBio = $('#editBio');
  dom.editAvatar = $('#editAvatar');
  dom.conversationList = $('#conversationList');
  dom.chatName = $('#chatName');
  dom.chatStatus = $('#chatStatus');
  dom.messageStream = $('#messageStream');
  dom.messageForm = $('#messageForm');
  dom.messageInput = $('#messageInput');
  dom.memeFruit = $('#memeFruit');
  dom.memeType = $('#memeType');
  dom.memeText = $('#memeText');
  dom.generateMeme = $('#generateMeme');
  dom.memeOutput = $('#memeOutput');
  dom.trendingList = $('#trendingList');
  dom.fruitFact = $('#fruitFact');
  dom.leaderboard = $('#leaderboard');
  dom.hashtagList = $('#hashtagList');
  dom.notificationList = $('#notificationList');
  dom.factPanel = $('#factPanel');
  dom.themeToggle = $('#themeToggle');
  dom.clearSearch = $('#clearSearch');
  dom.menuItems = $all('.menu-item');
  dom.pages = {
    feed: $('#feedView'),
    profile: $('#profileView'),
    chat: $('#chatView'),
    meme: $('#memeView'),
    trend: $('#trendView'),
    settings: $('#settingsView'),
  };
}

function initEvents() {
  dom.loginForm.addEventListener('submit', handleLogin);
  dom.registerForm.addEventListener('submit', handleRegister);
  dom.showRegister.addEventListener('click', () => switchAuthCard('register'));
  dom.showLogin.addEventListener('click', () => switchAuthCard('login'));
  dom.logoutButton.addEventListener('click', handleLogout);
  dom.postForm.addEventListener('submit', handleNewPost);
  dom.editProfileButton.addEventListener('click', openProfileModal);
  dom.closeProfileModal.addEventListener('click', closeProfileModal);
  dom.editProfileForm.addEventListener('submit', handleEditProfile);
  dom.searchButton.addEventListener('click', handleSearch);
  dom.searchInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      handleSearch();
    }
  });
  dom.notificationToggle.addEventListener('click', toggleNotificationsPanel);
  dom.messageForm.addEventListener('submit', handleSendMessage);
  dom.generateMeme.addEventListener('click', handleGenerateMeme);
  dom.themeToggle.addEventListener('click', toggleTheme);
  dom.clearSearch.addEventListener('click', clearSearch);
  dom.menuItems.forEach((button) => {
    button.addEventListener('click', () => switchView(button.dataset.view));
  });
}

function handleLogin(event) {
  event.preventDefault();
  const email = $('#loginEmail').value.trim().toLowerCase();
  const password = $('#loginPassword').value;
  const user = state.users.find((entry) => entry.email === email && entry.password === password);
  if (!user) {
    showToast('Invalid email or password.');
    return;
  }
  state.currentUser = user;
  persistSession();
  showApp();
  showToast(`Welcome back, ${user.username}!`);
  renderAll();
}

function handleRegister(event) {
  event.preventDefault();
  const username = $('#registerUsername').value.trim();
  const email = $('#registerEmail').value.trim().toLowerCase();
  const password = $('#registerPassword').value;
  if (username.length < 3 || password.length < 6) {
    showToast('Choose a stronger username and password.');
    return;
  }
  if (state.users.some((user) => user.email === email)) {
    showToast('Email already registered.');
    return;
  }
  if (state.users.some((user) => user.username.toLowerCase() === username.toLowerCase())) {
    showToast('Username is taken.');
    return;
  }
  const newUser = {
    id: crypto.randomUUID(),
    username,
    email,
    password,
    bio: 'Fresh fruit lover.',
    avatar: `https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=500&q=80`,
    verified: false,
    createdAt: Date.now(),
  };
  state.users.unshift(newUser);
  saveAll();
  state.currentUser = newUser;
  persistSession();
  showApp();
  showToast('Account created successfully.');
  renderAll();
}

function handleLogout() {
  state.currentUser = null;
  persistSession();
  dom.app.classList.add('hidden');
  dom.authScreen.classList.remove('hidden');
  showToast('Logged out successfully.');
}

function switchAuthCard(card) {
  $('#loginCard').classList.toggle('active', card === 'login');
  $('#registerCard').classList.toggle('active', card === 'register');
}

function showApp() {
  dom.authScreen.classList.add('hidden');
  dom.app.classList.remove('hidden');
  document.body.classList.remove('auth-open');
}

function showAuth() {
  dom.app.classList.add('hidden');
  dom.authScreen.classList.remove('hidden');
}

function handleNewPost(event) {
  event.preventDefault();
  const image = $('#postImage').value.trim();
  const caption = $('#postCaption').value.trim();
  if (!image) {
    showToast('Enter an image URL.');
    return;
  }
  const newPost = {
    id: crypto.randomUUID(),
    authorId: state.currentUser.id,
    image,
    caption,
    likes: [],
    comments: [],
    createdAt: Date.now(),
  };
  state.posts.unshift(newPost);
  saveAll();
  dom.postForm.reset();
  renderFeed();
  renderProfile();
  showToast('Your fruit post is live!');
}

function openProfileModal() {
  dom.editUsername.value = state.currentUser.username;
  dom.editBio.value = state.currentUser.bio;
  dom.editAvatar.value = state.currentUser.avatar;
  dom.editProfileModal.classList.remove('hidden');
}

function closeProfileModal() {
  dom.editProfileModal.classList.add('hidden');
}

function handleEditProfile(event) {
  event.preventDefault();
  const username = dom.editUsername.value.trim();
  const bio = dom.editBio.value.trim();
  const avatar = dom.editAvatar.value.trim();
  if (username.length < 2) {
    showToast('Username must be longer.');
    return;
  }
  if (state.users.some((user) => user.id !== state.currentUser.id && user.username.toLowerCase() === username.toLowerCase())) {
    showToast('Username already in use.');
    return;
  }
  state.currentUser.username = username;
  state.currentUser.bio = bio || 'Fresh fruit lover.';
  state.currentUser.avatar = avatar || state.currentUser.avatar;
  const userIndex = state.users.findIndex((user) => user.id === state.currentUser.id);
  if (userIndex >= 0) state.users[userIndex] = state.currentUser;
  saveAll();
  renderProfile();
  renderFeed();
  renderChatList();
  closeProfileModal();
  showToast('Profile updated.');
}

function switchView(viewName) {
  state.view = viewName;
  dom.menuItems.forEach((button) => button.classList.toggle('active', button.dataset.view === viewName));
  Object.keys(dom.pages).forEach((key) => {
    dom.pages[key].classList.toggle('active', key === viewName);
  });
  if (viewName === 'trend') renderNotifications();
}

function renderAll() {
  renderTrending();
  renderFeed();
  renderProfile();
  renderChatList();
  renderMemeOptions();
  renderFacts();
  renderLeaderboard();
  renderNotifications();
  updateNotificationBadge();
}

function renderTrending() {
  dom.trendingList.innerHTML = '';
  state.trending.forEach((tag) => {
    const button = document.createElement('button');
    button.textContent = tag;
    button.addEventListener('click', () => {
      dom.searchInput.value = tag;
      handleSearch();
      switchView('trend');
    });
    dom.trendingList.appendChild(button);
  });
}

function renderFacts() {
  dom.fruitFact.textContent = state.fruitFacts[Math.floor(Math.random() * state.fruitFacts.length)];
  dom.factPanel.textContent = state.fruitFacts[Math.floor(Math.random() * state.fruitFacts.length)];
}

function renderLeaderboard() {
  const scoreTable = state.users.map((user) => {
    const userPosts = state.posts.filter((post) => post.authorId === user.id);
    const likes = userPosts.reduce((acc, post) => acc + post.likes.length, 0);
    return { user, score: likes + userPosts.length * 2 };
  });
  scoreTable.sort((a, b) => b.score - a.score);
  dom.leaderboard.innerHTML = '';
  scoreTable.slice(0, 5).forEach((entry) => {
    const li = document.createElement('li');
    li.textContent = `${entry.user.username} — ${entry.score} pts`;
    dom.leaderboard.appendChild(li);
  });
}

function renderFeed(filteredPosts = null) {
  const feedPosts = filteredPosts || [...state.posts].sort((a, b) => b.createdAt - a.createdAt);
  dom.feedContainer.innerHTML = '';
  if (feedPosts.length === 0) {
    dom.feedContainer.innerHTML = '<div class="post-card"><p>No fruit posts yet. Be the first to share your glow.</p></div>';
    return;
  }
  feedPosts.forEach((post) => {
    const author = state.users.find((user) => user.id === post.authorId) || {};
    const postCard = document.createElement('article');
    postCard.className = 'post-card';
    postCard.innerHTML = `
      <div class="card-header">
        <div class="author-row">
          <img class="author-avatar" src="${author.avatar}" alt="${author.username}" />
          <div class="author-info">
            <h3>${author.username}</h3>
            <p>${getTimeAgo(post.createdAt)}</p>
          </div>
        </div>
        ${post.authorId === state.currentUser.id ? '<button class="btn btn-soft btn-small delete-post" data-id="' + post.id + '">Delete</button>' : ''}
      </div>
      <img class="card-image" src="${post.image}" alt="Fruit Post" />
      <p class="post-caption">${post.caption || 'A fresh fruit moment.'}</p>
      <div class="card-footer">
        <div class="post-actions">
          <button class="like-button ${post.likes.includes(state.currentUser.id) ? 'active' : ''}" data-id="${post.id}">❤️ ${post.likes.length}</button>
          <button class="comment-button" data-id="${post.id}">💬 ${post.comments.length}</button>
        </div>
        <span class="status-chip">${author.verified ? 'Verified' : 'Fruit Fan'}</span>
      </div>
      <div class="comment-toolbar">
        <input type="text" class="comment-input" data-id="${post.id}" placeholder="Write a comment..." />
        <button class="btn btn-soft comment-submit" data-id="${post.id}">Send</button>
      </div>
      ${post.comments.map((comment) => {
        const commenter = state.users.find((user) => user.id === comment.userId) || { username: 'Guest', avatar: '' };
        return `
          <div class="comment-row">
            <img class="comment-avatar" src="${commenter.avatar}" alt="${commenter.username}" />
            <div>
              <strong>${commenter.username}</strong>
              <p>${comment.text}</p>
              <small>${getTimeAgo(comment.timestamp)}</small>
            </div>
          </div>
        `;
      }).join('')}
    `;
    dom.feedContainer.appendChild(postCard);
  });
  dom.feedContainer.querySelectorAll('.like-button').forEach((button) => button.addEventListener('click', () => handleLike(button.dataset.id)));
  dom.feedContainer.querySelectorAll('.comment-submit').forEach((button) => button.addEventListener('click', () => addComment(button.dataset.id)));
  dom.feedContainer.querySelectorAll('.delete-post').forEach((button) => button.addEventListener('click', () => deletePost(button.dataset.id)));
}

function handleLike(postId) {
  const post = state.posts.find((entry) => entry.id === postId);
  if (!post) return;
  const liked = post.likes.includes(state.currentUser.id);
  if (liked) {
    post.likes = post.likes.filter((id) => id !== state.currentUser.id);
  } else {
    post.likes.push(state.currentUser.id);
    addNotification(post.authorId, `${state.currentUser.username} liked your fruit post.`);
  }
  saveAll();
  renderFeed();
  renderProfile();
}

function addComment(postId) {
  const input = document.querySelector(`.comment-input[data-id="${postId}"]`);
  if (!input) return;
  const text = input.value.trim();
  if (!text) {
    showToast('Enter a comment first.');
    return;
  }
  const post = state.posts.find((entry) => entry.id === postId);
  post.comments.push({ id: crypto.randomUUID(), userId: state.currentUser.id, text, timestamp: Date.now() });
  input.value = '';
  saveAll();
  renderFeed();
  renderProfile();
  addNotification(post.authorId, `${state.currentUser.username} commented on your post.`);
}

function deletePost(postId) {
  const postIndex = state.posts.findIndex((entry) => entry.id === postId);
  if (postIndex === -1) return;
  if (state.posts[postIndex].authorId !== state.currentUser.id) return;
  state.posts.splice(postIndex, 1);
  saveAll();
  renderFeed();
  renderProfile();
  showToast('Post removed from your feed.');
}

function renderProfile() {
  dom.profileAvatar.src = state.currentUser.avatar;
  dom.profileName.textContent = state.currentUser.username;
  dom.profileBio.textContent = state.currentUser.bio;
  const userPosts = state.posts.filter((post) => post.authorId === state.currentUser.id);
  dom.postCount.textContent = userPosts.length;
  dom.likeCount.textContent = userPosts.reduce((acc, post) => acc + post.likes.length, 0);
  dom.commentCount.textContent = userPosts.reduce((acc, post) => acc + post.comments.length, 0);
  dom.profilePosts.innerHTML = '';
  if (userPosts.length === 0) {
    dom.profilePosts.innerHTML = '<div class="post-card"><p>Your profile is waiting. Publish a fresh fruit post to fill your vault.</p></div>';
    return;
  }
  userPosts.sort((a, b) => b.createdAt - a.createdAt).forEach((post) => {
    const postSmall = document.createElement('div');
    postSmall.className = 'post-card';
    postSmall.innerHTML = `
      <img class="card-image" src="${post.image}" alt="Post" />
      <p class="post-caption">${post.caption}</p>
      <div class="post-actions">
        <button class="btn btn-soft" disabled>❤️ ${post.likes.length}</button>
        <button class="btn btn-soft" disabled>💬 ${post.comments.length}</button>
      </div>
    `;
    dom.profilePosts.appendChild(postSmall);
  });
}

function renderChatList() {
  const friendIds = state.messages.reduce((acc, message) => {
    if (message.senderId === state.currentUser.id && message.recipientId !== state.currentUser.id) acc.add(message.recipientId);
    if (message.recipientId === state.currentUser.id && message.senderId !== state.currentUser.id) acc.add(message.senderId);
    return acc;
  }, new Set());
  const friends = state.users.filter((user) => user.id !== state.currentUser.id && friendIds.has(user.id));
  dom.conversationList.innerHTML = '';
  if (friends.length === 0) {
    dom.conversationList.innerHTML = '<div class="notification-item">No chats yet. Search a friend and start the juice!</div>';
    return;
  }
  friends.forEach((friend) => {
    const preview = state.messages.filter((message) => (message.senderId === friend.id && message.recipientId === state.currentUser.id) || (message.senderId === state.currentUser.id && message.recipientId === friend.id)).sort((a, b) => b.timestamp - a.timestamp)[0];
    const item = document.createElement('button');
    item.className = 'conversation-item';
    item.innerHTML = `
      <img src="${friend.avatar}" alt="${friend.username}" />
      <div>
        <strong>${friend.username}</strong>
        <span>${preview ? preview.text.slice(0, 32) : 'Send a fruity hello...'}</span>
      </div>
    `;
    item.addEventListener('click', () => openConversation(friend.id));
    dom.conversationList.appendChild(item);
  });
}

function openConversation(friendId) {
  const friend = state.users.find((user) => user.id === friendId);
  dom.chatName.textContent = friend.username;
  dom.chatStatus.textContent = `Last active ${getTimeAgo(Date.now() - 900000)}`;
  dom.messageStream.innerHTML = '';
  const conversation = state.messages
    .filter((message) => (message.senderId === friendId && message.recipientId === state.currentUser.id) || (message.senderId === state.currentUser.id && message.recipientId === friendId))
    .sort((a, b) => a.timestamp - b.timestamp);
  conversation.forEach((message) => {
    const bubble = document.createElement('div');
    bubble.className = `message-bubble ${message.senderId === state.currentUser.id ? 'sent' : ''}`;
    bubble.innerHTML = `<p>${message.text}</p><small>${getTimeAgo(message.timestamp)}</small>`;
    dom.messageStream.appendChild(bubble);
  });
  dom.messageStream.scrollTop = dom.messageStream.scrollHeight;
  dom.messageForm.dataset.target = friendId;
}

function handleSendMessage(event) {
  event.preventDefault();
  const targetId = dom.messageForm.dataset.target;
  const text = dom.messageInput.value.trim();
  if (!targetId || !text) return;
  state.messages.push({ id: crypto.randomUUID(), senderId: state.currentUser.id, recipientId: targetId, text, timestamp: Date.now() });
  saveAll();
  dom.messageInput.value = '';
  openConversation(targetId);
  addNotification(targetId, `${state.currentUser.username} sent you a fresh message.`);
}

function renderMemeOptions() {
  dom.memeFruit.innerHTML = state.memeFruits.map((fruit) => `<option value="${fruit}">${fruit}</option>`).join('');
  dom.memeType.innerHTML = state.memeTypes.map((type) => `<option value="${type}">${type}</option>`).join('');
  updateMemePreview();
}

function handleGenerateMeme(event) {
  event.preventDefault();
  updateMemePreview(true);
}

function updateMemePreview(announce = false) {
  const fruit = dom.memeFruit.value || state.memeFruits[0];
  const type = dom.memeType.value || state.memeTypes[0];
  const text = dom.memeText.value.trim() || 'When fruit climbs the trend chart.';
  const colors = ['#ff7e8f', '#ffc16c', '#a3ffaf', '#66d4ff', '#ff66c8'];
  const color = colors[Math.floor(Math.random() * colors.length)];
  dom.memeOutput.innerHTML = `
    <div class="meme-card" style="background: linear-gradient(135deg, ${color}22, rgba(255,255,255,0.05));">
      <h3>${fruit} • ${type}</h3>
      <p>${text}</p>
      <div class="meme-emoji" style="font-size: 4rem; margin-top: 1.4rem;">${fruit.split(' ')[0]}</div>
    </div>
  `;
  if (announce) showToast('AI fruit meme generated!');
}

function handleSearch() {
  const query = dom.searchInput.value.trim().toLowerCase();
  if (!query) {
    showToast('Search for a username or hashtag.');
    return;
  }
  const matchedUsers = state.users.filter((user) => user.username.toLowerCase().includes(query));
  const matchedPosts = state.posts.filter((post) => post.caption.toLowerCase().includes(query) || getAuthor(post.authorId).username.toLowerCase().includes(query));
  const uniquePosts = [...new Set([...matchedPosts, ...state.posts])];
  if (matchedUsers.length === 0 && matchedPosts.length === 0) {
    showToast('No results found.');
  }
  renderFeed(uniquePosts);
  switchView('feed');
}

function clearSearch() {
  dom.searchInput.value = '';
  renderFeed();
  showToast('Search cleared.');
}

function toggleNotificationsPanel() {
  switchView('trend');
}

function renderNotifications() {
  const mine = state.notifications.filter((note) => note.userId === state.currentUser.id).sort((a, b) => b.createdAt - a.createdAt);
  dom.notificationList.innerHTML = '';
  if (mine.length === 0) {
    dom.notificationList.innerHTML = '<div class="notification-item">No notifications yet. Keep sharing!</div>';
    return;
  }
  mine.forEach((note) => {
    const item = document.createElement('div');
    item.className = 'notification-item';
    item.innerHTML = `<strong>${note.message}</strong><p>${getTimeAgo(note.createdAt)}</p>`;
    dom.notificationList.appendChild(item);
  });
  updateNotificationBadge();
}

function addNotification(userId, message) {
  state.notifications.unshift({ id: crypto.randomUUID(), userId, message, read: false, createdAt: Date.now() });
  saveAll();
  if (state.currentUser.id !== userId) return;
  updateNotificationBadge();
}

function updateNotificationBadge() {
  const unread = state.notifications.filter((note) => note.userId === state.currentUser.id && !note.read).length;
  dom.notificationBadge.textContent = unread;
}

function toggleTheme() {
  document.body.classList.toggle('neon-theme');
  const enabled = document.body.classList.contains('neon-theme');
  localStorage.setItem(db.themeKey, enabled ? 'neon' : 'default');
  showToast(enabled ? 'Neon mode activated.' : 'Classic mode activated.');
}

function applySavedTheme() {
  const theme = localStorage.getItem(db.themeKey);
  if (theme === 'neon') document.body.classList.add('neon-theme');
}

function getAuthor(id) {
  return state.users.find((user) => user.id === id) || { username: 'Unknown', avatar: '' };
}

function getTimeAgo(timestamp) {
  const diff = Math.max(Date.now() - timestamp, 0);
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  return `${days}d ago`;
}

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.remove('hidden');
  window.clearTimeout(toast.dataset.timeout);
  toast.dataset.timeout = window.setTimeout(() => toast.classList.add('hidden'), 2600);
}

function initApp() {
  bindDom();
  initEvents();
  applySavedTheme();
  loadData();
  if (state.currentUser) {
    showApp();
    renderAll();
  } else {
    showAuth();
  }
  updateMemePreview();
  setTimeout(() => dom.loadingScreen.classList.add('hidden'), 800);
}

window.addEventListener('DOMContentLoaded', initApp);
