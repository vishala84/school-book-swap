const booksData = [
    {id:1, title:'Harry Potter', author:'J.K. Rowling', category:'Genre', details:'Fantasy, Ages 8-12', img:'https://via.placeholder.com/300x200/4a90e2/ffffff?text=Harry+Potter'},
    {id:2, title:'Math Basics', author:'School Pub', category:'Subject', details:'Mathematics, Grade 7', img:'https://via.placeholder.com/300x200/e74c3c/ffffff?text=Math'},
    {id:3, title:'Diary of a Wimpy Kid', author:'Jeff Kinney', category:'Age Group', details:'Ages 6-9, Good condition', img:'https://via.placeholder.com/300x200/27ae60/ffffff?text=Wimpy+Kid'},
    {id:4, title:'Science Experiments', author:'Jane Doe', category:'Grade Level', details:'Grade 6, Like new', img:'https://via.placeholder.com/300x200/f39c12/ffffff?text=Science'},
    {id:5, title:'Percy Jackson', author:'Rick Riordan', category:'Genre', details:'Adventure, Ages 9-12', img:'https://via.placeholder.com/300x200/9b59b6/ffffff?text=Percy'},
    {id:6, title:'History of India', author:'ABC Books', category:'Subject', details:'History, Fair condition', img:'https://via.placeholder.com/300x200/34495e/ffffff?text=History'}
];
let allBooks = [...booksData];

const productContainer = document.querySelector('#products_wrapper');
const ulEl = document.querySelector('ul');
const btnEl = document.querySelector('.btn_search');
const inputEl = document.querySelector('.form_control');
const bookForm = document.getElementById('bookForm');

window.addEventListener('DOMContentLoaded', () => {
    displayBooks(allBooks);
    const categories = allBooks.reduce((values, item) => {
        if (!values.includes(item.category)) values.push(item.category);
        return values;
    }, ['All']);
    const categoryBtns = categories.map(cat => `<li><a href="#" data-id="${cat}">${cat}</a></li>`).join('');
    ulEl.innerHTML = categoryBtns;
    const linksEl = document.querySelectorAll('li a');
    linksEl.forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            const category = e.target.dataset.id;
            ulEl.querySelectorAll('a').forEach(a => a.classList.remove('active'));
            e.target.classList.add('active');
            const bookCategory = category === 'All' ? allBooks : allBooks.filter(b => b.category === category);
            displayBooks(bookCategory);
        });
    });
});

function displayBooks(books) {
    let displayData = books.map(book => `
        <div class="products">
            <div class="pr_img"><img src="${book.img}" alt="${book.title}"></div>
            <div class="content">
                <h3 class="title">${book.title}</h3>
                <p class="author">by ${book.author}</p>
                <span class="category">${book.category}</span>
                <p class="details">${book.details}</p>
            </div>
        </div>
    `).join('');
    productContainer.innerHTML = displayData;
}

bookForm.addEventListener('submit', e => {
    e.preventDefault();
    const title = document.getElementById('title').value;
    const author = document.getElementById('author').value;
    const category = document.getElementById('category').value;
    const details = document.getElementById('details').value;
    const newBook = {
        id: Date.now(),
        title, author, category, details,
        img: 'https://via.placeholder.com/300x200/4a90e2/ffffff?text=New+Book'
    };
    allBooks.unshift(newBook);
    displayBooks(allBooks);
    bookForm.reset();
    alert('Book added! Refresh page to see in lists.');
});

btnEl.addEventListener('click', () => {
    const searchValue = inputEl.value.toLowerCase();
    if (searchValue) {
        const searchBooks = allBooks.filter(b => 
            b.title.toLowerCase().includes(searchValue) || 
            b.author.toLowerCase().includes(searchValue) ||
            b.details.toLowerCase().includes(searchValue)
        );
        displayBooks(searchBooks);
        inputEl.value = '';
    }
});
