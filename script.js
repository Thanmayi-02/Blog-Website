// Sample Blog Data
let blogs = [
    { id: 1, title: 'Getting Started with Web Development', author: 'John Doe', date: '2024-01-15', category: 'technology', image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400', excerpt: 'Learn the fundamentals of web development and start your coding journey.', content: 'Full article content here...', readTime: 5 },
    { id: 2, title: 'Healthy Living Tips for 2024', author: 'Jane Smith', date: '2024-01-14', category: 'lifestyle', image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400', excerpt: 'Discover simple ways to improve your health and wellness this year.', content: 'Full article content here...', readTime: 4 },
    { id: 3, title: 'Top 10 Travel Destinations', author: 'Mike Johnson', date: '2024-01-13', category: 'travel', image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400', excerpt: 'Explore the most beautiful places to visit around the world.', content: 'Full article content here...', readTime: 6 },
    { id: 4, title: 'Delicious Pasta Recipes', author: 'Sarah Lee', date: '2024-01-12', category: 'food', image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400', excerpt: 'Try these amazing pasta recipes that will delight your taste buds.', content: 'Full article content here...', readTime: 3 },
    { id: 5, title: 'AI and Machine Learning Trends', author: 'David Chen', date: '2024-01-11', category: 'technology', image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400', excerpt: 'Explore the latest trends in artificial intelligence and ML.', content: 'Full article content here...', readTime: 7 },
    { id: 6, title: 'Minimalist Home Design Ideas', author: 'Emma Wilson', date: '2024-01-10', category: 'lifestyle', image: 'https://images.unsplash.com/photo-1556912173-46c336c7fd55?w=400', excerpt: 'Create a beautiful minimalist space with these design tips.', content: 'Full article content here...', readTime: 5 }
];

// State
let currentFilter = 'all';
let currentSearch = '';
let currentSort = 'newest';
let itemsPerPage = 6;
let currentPage = 1;
let editingPostId = null;

// Elements
const blogGrid = document.getElementById('blogGrid');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const sortSelect = document.getElementById('sortSelect');
const categoryItems = document.querySelectorAll('.category-item');
const adminLink = document.getElementById('adminLink');
const adminModal = document.getElementById('adminModal');
const closeModal = document.getElementById('closeModal');
const postForm = document.getElementById('postForm');
const deletePostBtn = document.getElementById('deletePostBtn');
const themeToggle = document.getElementById('themeToggle');
const mobileToggle = document.getElementById('mobileToggle');
const navCenter = document.querySelector('.nav-center');
const newsletterForm = document.getElementById('newsletterForm');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadBlogs();
    loadTheme();
    renderBlogs();
    renderSidebar();
});

// Load/Save Blogs
function loadBlogs() {
    const saved = localStorage.getItem('blogPosts');
    if (saved) {
        blogs = JSON.parse(saved);
    }
}

function saveBlogs() {
    localStorage.setItem('blogPosts', JSON.stringify(blogs));
}

// Filter and Sort
function getFilteredBlogs() {
    let filtered = [...blogs];
    
    // Filter by category
    if (currentFilter !== 'all') {
        filtered = filtered.filter(blog => blog.category === currentFilter);
    }
    
    // Filter by search
    if (currentSearch) {
        filtered = filtered.filter(blog =>
            blog.title.toLowerCase().includes(currentSearch) ||
            blog.excerpt.toLowerCase().includes(currentSearch) ||
            blog.author.toLowerCase().includes(currentSearch)
        );
    }
    
    // Sort
    if (currentSort === 'newest') {
        filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else {
        filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
    }
    
    return filtered;
}

// Render Blogs
function renderBlogs() {
    const filtered = getFilteredBlogs();
    const itemsToShow = currentPage * itemsPerPage;
    const blogsToRender = filtered.slice(0, itemsToShow);
    
    blogGrid.innerHTML = blogsToRender.map(blog => `
        <div class="blog-card" onclick="viewBlog(${blog.id})">
            <img src="${blog.image}" alt="${blog.title}" class="blog-image">
            <div class="blog-content">
                <div class="blog-meta">
                    <span class="blog-category">${blog.category}</span>
                    <span>${blog.author}</span>
                    <span>${formatDate(blog.date)}</span>
                </div>
                <h2 class="blog-title">${blog.title}</h2>
                <p class="blog-excerpt">${blog.excerpt}</p>
                <div class="blog-footer">
                    <a href="#" class="read-more" onclick="event.stopPropagation(); viewBlog(${blog.id})">Read More →</a>
                    <div class="admin-actions">
                        <button class="btn-edit" onclick="event.stopPropagation(); editBlog(${blog.id})">Edit</button>
                        <button class="btn-delete-card" onclick="event.stopPropagation(); deleteBlog(${blog.id})">Delete</button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
    
    loadMoreBtn.style.display = itemsToShow >= filtered.length ? 'none' : 'block';
}

// Render Sidebar
function renderSidebar() {
    const recent = blogs.slice(0, 3);
    const popular = [...blogs].sort((a, b) => b.readTime - a.readTime).slice(0, 3);
    
    document.getElementById('recentPosts').innerHTML = recent.map(blog => `
        <div class="sidebar-post" onclick="viewBlog(${blog.id})">
            <img src="${blog.image}" alt="${blog.title}" class="sidebar-post-image">
            <div class="sidebar-post-info">
                <h4>${blog.title}</h4>
                <span class="sidebar-post-date">${formatDate(blog.date)}</span>
            </div>
        </div>
    `).join('');
    
    document.getElementById('popularPosts').innerHTML = popular.map(blog => `
        <div class="sidebar-post" onclick="viewBlog(${blog.id})">
            <img src="${blog.image}" alt="${blog.title}" class="sidebar-post-image">
            <div class="sidebar-post-info">
                <h4>${blog.title}</h4>
                <span class="sidebar-post-date">${blog.readTime} min read</span>
            </div>
        </div>
    `).join('');
}

// View Blog (would navigate to single post page)
function viewBlog(id) {
    alert(`Viewing blog post ${id}. In a full implementation, this would navigate to a single post page.`);
}

// Category Filter
categoryItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        categoryItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        currentFilter = item.dataset.category;
        currentPage = 1;
        renderBlogs();
    });
});

// Search
searchBtn.addEventListener('click', performSearch);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') performSearch();
});

function performSearch() {
    currentSearch = searchInput.value.toLowerCase();
    currentPage = 1;
    renderBlogs();
}

// Sort
sortSelect.addEventListener('change', (e) => {
    currentSort = e.target.value;
    currentPage = 1;
    renderBlogs();
});

// Load More
loadMoreBtn.addEventListener('click', () => {
    currentPage++;
    renderBlogs();
});

// Admin - Add/Edit Post
adminLink.addEventListener('click', (e) => {
    e.preventDefault();
    editingPostId = null;
    document.getElementById('modalTitle').textContent = 'Add New Post';
    postForm.reset();
    deletePostBtn.style.display = 'none';
    adminModal.classList.remove('hidden');
});

function editBlog(id) {
    const blog = blogs.find(b => b.id === id);
    if (!blog) return;
    
    editingPostId = id;
    document.getElementById('modalTitle').textContent = 'Edit Post';
    document.getElementById('postTitle').value = blog.title;
    document.getElementById('postAuthor').value = blog.author;
    document.getElementById('postCategory').value = blog.category;
    document.getElementById('postImage').value = blog.image;
    document.getElementById('postExcerpt').value = blog.excerpt;
    document.getElementById('postContent').value = blog.content;
    deletePostBtn.style.display = 'block';
    adminModal.classList.remove('hidden');
}

postForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const postData = {
        title: document.getElementById('postTitle').value,
        author: document.getElementById('postAuthor').value,
        category: document.getElementById('postCategory').value,
        image: document.getElementById('postImage').value,
        excerpt: document.getElementById('postExcerpt').value,
        content: document.getElementById('postContent').value,
        readTime: Math.ceil(document.getElementById('postContent').value.split(' ').length / 200)
    };
    
    if (editingPostId) {
        const index = blogs.findIndex(b => b.id === editingPostId);
        blogs[index] = { ...blogs[index], ...postData };
    } else {
        const newPost = {
            id: Date.now(),
            ...postData,
            date: new Date().toISOString().split('T')[0]
        };
        blogs.unshift(newPost);
    }
    
    saveBlogs();
    renderBlogs();
    renderSidebar();
    adminModal.classList.add('hidden');
});

function deleteBlog(id) {
    if (confirm('Are you sure you want to delete this post?')) {
        blogs = blogs.filter(b => b.id !== id);
        saveBlogs();
        renderBlogs();
        renderSidebar();
    }
}

deletePostBtn.addEventListener('click', () => {
    if (editingPostId) {
        deleteBlog(editingPostId);
        adminModal.classList.add('hidden');
    }
});

closeModal.addEventListener('click', () => {
    adminModal.classList.add('hidden');
});

// Theme Toggle
function loadTheme() {
    const saved = localStorage.getItem('blogTheme') || 'light';
    document.body.dataset.theme = saved;
    updateThemeIcon(saved);
}

function saveTheme(theme) {
    localStorage.setItem('blogTheme', theme);
}

function updateThemeIcon(theme) {
    themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
}

themeToggle.addEventListener('click', () => {
    const current = document.body.dataset.theme;
    const newTheme = current === 'dark' ? 'light' : 'dark';
    document.body.dataset.theme = newTheme;
    updateThemeIcon(newTheme);
    saveTheme(newTheme);
});

// Mobile Menu
mobileToggle.addEventListener('click', () => {
    navCenter.classList.toggle('active');
});

// Newsletter
newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for subscribing!');
    newsletterForm.reset();
});

// Utility Functions
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}
