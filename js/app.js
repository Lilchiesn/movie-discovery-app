// Dữ liệu phim mẫu
const moviesData = [
    {
        id: 1,
        title: "Inception",
        year: 2010,
        genres: ["Sci-Fi", "Thriller", "Action"],
        director: "Christopher Nolan",
        rating: 8.8,
        description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
        cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page", "Tom Hardy"],
        posterUrl: "images/inception.jpg"
    },
    {
        id: 2,
        title: "The Shawshank Redemption",
        year: 1994,
        genres: ["Drama"],
        director: "Frank Darabont",
        rating: 9.3,
        description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
        cast: ["Tim Robbins", "Morgan Freeman", "Bob Gunton", "William Sadler"],
        posterUrl: "images/shawshank.jpg"
    },
    {
        id: 3,
        title: "The Dark Knight",
        year: 2008,
        genres: ["Action", "Crime", "Drama"],
        director: "Christopher Nolan",
        rating: 9.0,
        description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
        cast: ["Christian Bale", "Heath Ledger", "Aaron Eckhart", "Michael Caine"],
        posterUrl: "images/dark_knight.jpg"
    },
    {
        id: 4,
        title: "Pulp Fiction",
        year: 1994,
        genres: ["Crime", "Drama"],
        director: "Quentin Tarantino",
        rating: 8.9,
        description: "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.",
        cast: ["John Travolta", "Uma Thurman", "Samuel L. Jackson", "Bruce Willis"],
        posterUrl: "images/pulp_fiction.jpg"
    },
    {
        id: 5,
        title: "Parasite",
        year: 2019,
        genres: ["Comedy", "Drama", "Thriller"],
        director: "Bong Joon Ho",
        rating: 8.6,
        description: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
        cast: ["Song Kang-ho", "Lee Sun-kyun", "Cho Yeo-jeong", "Choi Woo-shik"],
        posterUrl: "images/parasite.jpg"
    },
    {
        id: 6,
        title: "Interstellar",
        year: 2014,
        genres: ["Adventure", "Drama", "Sci-Fi"],
        director: "Christopher Nolan",
        rating: 8.6,
        description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
        cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain", "Michael Caine"],
        posterUrl: "images/interstellar.jpg"
    },
    {
        id: 7,
        title: "The Godfather",
        year: 1972,
        genres: ["Crime", "Drama"],
        director: "Francis Ford Coppola",
        rating: 9.2,
        description: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
        cast: ["Marlon Brando", "Al Pacino", "James Caan", "Diane Keaton"],
        posterUrl: "images/godfather.jpg"
    },
    {
        id: 8,
        title: "Avengers: Endgame",
        year: 2019,
        genres: ["Action", "Adventure", "Drama"],
        director: "Anthony Russo, Joe Russo",
        rating: 8.4,
        description: "After the devastating events of Avengers: Infinity War, the Avengers assemble once more in order to reverse Thanos' actions and restore balance to the universe.",
        cast: ["Robert Downey Jr.", "Chris Evans", "Mark Ruffalo", "Chris Hemsworth"],
        posterUrl: "images/avengers.jpg"
    },
    {
        id: 9,
        title: "Spirited Away",
        year: 2001,
        genres: ["Animation", "Adventure", "Family"],
        director: "Hayao Miyazaki",
        rating: 8.6,
        description: "During her family's move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits, and where humans are changed into beasts.",
        cast: ["Rumi Hiiragi", "Miyu Irino", "Mari Natsuki", "Takashi Naito"],
        posterUrl: "images/spirited_away.jpg"
    },
    {
        id: 10,
        title: "The Matrix",
        year: 1999,
        genres: ["Action", "Sci-Fi"],
        director: "Lana Wachowski, Lilly Wachowski",
        rating: 8.7,
        description: "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.",
        cast: ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss", "Hugo Weaving"],
        posterUrl: "images/matrix.jpg"
    },
    {
        id: 11,
        title: "La La Land",
        year: 2016,
        genres: ["Comedy", "Drama", "Music"],
        director: "Damien Chazelle",
        rating: 8.0,
        description: "While navigating their careers in Los Angeles, a pianist and an actress fall in love while attempting to reconcile their aspirations for the future.",
        cast: ["Ryan Gosling", "Emma Stone", "John Legend", "Rosemarie DeWitt"],
        posterUrl: "images/la_la_land.jpg"
    },
    {
        id: 12,
        title: "Gladiator",
        year: 2000,
        genres: ["Action", "Adventure", "Drama"],
        director: "Ridley Scott",
        rating: 8.5,
        description: "A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family and sent him into slavery.",
        cast: ["Russell Crowe", "Joaquin Phoenix", "Connie Nielsen", "Oliver Reed"],
        posterUrl: "images/gladiator.jpg"
    }
];

// Biến toàn cục
let currentMovies = [...moviesData];
let selectedGenres = [];
let searchTerm = "";
let debounceTimer;

// DOM Elements
const moviesContainer = document.getElementById('moviesContainer');
const genreFilter = document.getElementById('genreFilter');
const searchInput = document.getElementById('searchInput');
const clearFiltersBtn = document.getElementById('clearFilters');
const themeToggle = document.getElementById('themeToggle');
const movieModal = document.getElementById('movieModal');
const closeModal = document.getElementById('closeModal');
const modalBody = document.getElementById('modalBody');
const sortSelect = document.getElementById('sortSelect');
const totalMovies = document.getElementById('totalMovies');
const displayedMovies = document.getElementById('displayedMovies');
const availableGenres = document.getElementById('availableGenres');
const gridTitle = document.getElementById('gridTitle');
const noResults = document.getElementById('noResults');

// Khởi tạo ứng dụng
function initApp() {
    // Hiển thị thống kê ban đầu
    updateStats();
    
    // Tạo danh sách thể loại
    createGenreFilters();
    
    // Hiển thị tất cả phim ban đầu
    displayMovies(currentMovies);
    
    // Thiết lập sự kiện
    setupEventListeners();
    
    // Khởi tạo chế độ sáng/tối từ localStorage
    initTheme();
}

// Tạo bộ lọc thể loại tự động
function createGenreFilters() {
    // Lấy tất cả thể loại từ dữ liệu phim
    const allGenres = [];
    moviesData.forEach(movie => {
        movie.genres.forEach(genre => {
            if (!allGenres.includes(genre)) {
                allGenres.push(genre);
            }
        });
    });
    
    // Sắp xếp thể loại theo thứ tự alphabet
    allGenres.sort();
    
    // Hiển thị số lượng thể loại
    availableGenres.textContent = allGenres.length;
    
    // Tạo checkbox cho từng thể loại
    genreFilter.innerHTML = '';
    
    allGenres.forEach(genre => {
        // Đếm số phim cho mỗi thể loại
        const count = moviesData.filter(movie => 
            movie.genres.includes(genre)
        ).length;
        
        const option = document.createElement('div');
        option.className = 'filter-option';
        option.innerHTML = `
            <input type="checkbox" id="genre-${genre}" value="${genre}">
            <label for="genre-${genre}">${genre}</label>
            <span class="genre-count">${count}</span>
        `;
        
        genreFilter.appendChild(option);
        
        // Thêm sự kiện cho checkbox
        const checkbox = option.querySelector('input');
        checkbox.addEventListener('change', handleGenreFilter);
    });
}

// Xử lý bộ lọc thể loại
function handleGenreFilter() {
    selectedGenres = [];
    
    // Lấy tất cả checkbox được chọn
    const checkboxes = document.querySelectorAll('.filter-option input:checked');
    checkboxes.forEach(checkbox => {
        selectedGenres.push(checkbox.value);
    });
    
    // Áp dụng bộ lọc
    applyFilters();
}

// Xử lý tìm kiếm với debounce
function handleSearch() {
    searchTerm = searchInput.value.trim().toLowerCase();
    
    // Xóa timer cũ nếu có
    clearTimeout(debounceTimer);
    
    // Tạo timer mới với độ trễ 400ms
    debounceTimer = setTimeout(() => {
        applyFilters();
    }, 400);
}

// Áp dụng tất cả bộ lọc (thể loại và tìm kiếm)
function applyFilters() {
    let filteredMovies = [...moviesData];
    
    // Lọc theo thể loại nếu có
    if (selectedGenres.length > 0) {
        filteredMovies = filteredMovies.filter(movie => {
            return selectedGenres.some(genre => 
                movie.genres.includes(genre)
            );
        });
    }
    
    // Lọc theo từ khóa tìm kiếm nếu có
    if (searchTerm) {
        filteredMovies = filteredMovies.filter(movie => 
            movie.title.toLowerCase().includes(searchTerm)
        );
    }
    
    // Cập nhật tiêu đề hiển thị
    updateGridTitle();
    
    // Cập nhật danh sách phim hiện tại
    currentMovies = [...filteredMovies];
    
    // Áp dụng sắp xếp
    applySorting();
    
    // Hiển thị kết quả
    displayMovies(currentMovies);
    
    // Cập nhật thống kê
    updateStats();
}

// Áp dụng sắp xếp
function applySorting() {
    const sortValue = sortSelect.value;
    
    switch(sortValue) {
        case 'year-desc':
            currentMovies.sort((a, b) => b.year - a.year);
            break;
        case 'year-asc':
            currentMovies.sort((a, b) => a.year - b.year);
            break;
        case 'title-asc':
            currentMovies.sort((a, b) => a.title.localeCompare(b.title));
            break;
        case 'title-desc':
            currentMovies.sort((a, b) => b.title.localeCompare(a.title));
            break;
        default:
            // Không sắp xếp
            break;
    }
}

// Cập nhật tiêu đề lưới phim
function updateGridTitle() {
    if (selectedGenres.length === 0 && !searchTerm) {
        gridTitle.textContent = "Tất cả phim";
    } else if (selectedGenres.length > 0 && searchTerm) {
        gridTitle.textContent = `Kết quả cho "${searchTerm}" trong ${selectedGenres.join(", ")}`;
    } else if (selectedGenres.length > 0) {
        gridTitle.textContent = `Phim thể loại: ${selectedGenres.join(", ")}`;
    } else if (searchTerm) {
        gridTitle.textContent = `Kết quả cho "${searchTerm}"`;
    }
}

// Hiển thị danh sách phim
function displayMovies(movies) {
    if (movies.length === 0) {
        moviesContainer.innerHTML = '';
        noResults.style.display = 'block';
        return;
    }
    
    noResults.style.display = 'none';
    
    // Xóa nội dung cũ
    moviesContainer.innerHTML = '';
    
    // Tạo thẻ phim cho mỗi bộ phim
    movies.forEach(movie => {
        const movieCard = document.createElement('div');
        movieCard.className = 'movie-card';
        movieCard.setAttribute('data-id', movie.id);
        
        movieCard.innerHTML = `
            <img src="${movie.posterUrl}" alt="${movie.title}" class="movie-poster" loading="lazy">
            <div class="movie-info">
                <h3 class="movie-title">${movie.title}</h3>
                <p class="movie-year">${movie.year}</p>
                <div class="movie-genres">
                    ${movie.genres.map(genre => 
                        `<span class="genre-tag">${genre}</span>`
                    ).join('')}
                </div>
            </div>
        `;
        
        // Thêm sự kiện click để hiển thị modal chi tiết
        movieCard.addEventListener('click', () => showMovieDetail(movie.id));
        
        moviesContainer.appendChild(movieCard);
    });
}

// Hiển thị modal chi tiết phim
function showMovieDetail(movieId) {
    const movie = moviesData.find(m => m.id === movieId);
    
    if (!movie) return;
    
    modalBody.innerHTML = `
        <div class="movie-detail">
            <img src="${movie.posterUrl}" alt="${movie.title}" class="detail-poster">
            <div class="detail-info">
                <h2>${movie.title}</h2>
                <div class="detail-meta">
                    <span class="detail-year">${movie.year}</span>
                    <span class="detail-rating">⭐ ${movie.rating}/10</span>
                    <span class="detail-director">${movie.director}</span>
                </div>
                <p class="detail-description">${movie.description}</p>
                
                <div class="detail-section">
                    <h4><i class="fas fa-tags"></i> Thể loại</h4>
                    <div class="movie-genres">
                        ${movie.genres.map(genre => 
                            `<span class="genre-tag">${genre}</span>`
                        ).join('')}
                    </div>
                </div>
                
                <div class="detail-section">
                    <h4><i class="fas fa-users"></i> Diễn viên</h4>
                    <div class="detail-cast">
                        ${movie.cast.map(actor => 
                            `<span class="cast-member">${actor}</span>`
                        ).join('')}
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Hiển thị modal
    movieModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Đóng modal
function closeMovieModal() {
    movieModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Cập nhật thống kê
function updateStats() {
    totalMovies.textContent = moviesData.length;
    displayedMovies.textContent = currentMovies.length;
}

// Khởi tạo chế độ sáng/tối
function initTheme() {
    const savedTheme = localStorage.getItem('movieAppTheme');
    
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggle.checked = true;
    } else {
        document.body.classList.remove('dark-mode');
        themeToggle.checked = false;
    }
}

// Chuyển đổi chế độ sáng/tối
function toggleTheme() {
    if (themeToggle.checked) {
        document.body.classList.add('dark-mode');
        localStorage.setItem('movieAppTheme', 'dark');
    } else {
        document.body.classList.remove('dark-mode');
        localStorage.setItem('movieAppTheme', 'light');
    }
}

// Xóa tất cả bộ lọc
function clearAllFilters() {
    // Xóa các checkbox
    const checkboxes = document.querySelectorAll('.filter-option input');
    checkboxes.forEach(checkbox => {
        checkbox.checked = false;
    });
    
    // Xóa ô tìm kiếm
    searchInput.value = '';
    
    // Reset biến
    selectedGenres = [];
    searchTerm = '';
    
    // Áp dụng lại bộ lọc (hiển thị tất cả phim)
    applyFilters();
}

// Thiết lập tất cả sự kiện
function setupEventListeners() {
    // Sự kiện tìm kiếm với debounce
    searchInput.addEventListener('input', handleSearch);
    
    // Sự kiện sắp xếp
    sortSelect.addEventListener('change', () => {
        applySorting();
        displayMovies(currentMovies);
    });
    
    // Sự kiện xóa bộ lọc
    clearFiltersBtn.addEventListener('click', clearAllFilters);
    
    // Sự kiện chế độ sáng/tối
    themeToggle.addEventListener('change', toggleTheme);
    
    // Sự kiện modal
    closeModal.addEventListener('click', closeMovieModal);
    
    // Đóng modal khi click bên ngoài
    movieModal.addEventListener('click', (e) => {
        if (e.target === movieModal) {
            closeMovieModal();
        }
    });
    
    // Đóng modal bằng phím Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && movieModal.classList.contains('active')) {
            closeMovieModal();
        }
    });
}

// Khởi chạy ứng dụng khi trang đã tải xong
document.addEventListener('DOMContentLoaded', initApp);