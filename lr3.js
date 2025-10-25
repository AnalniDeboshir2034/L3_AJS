const BASE_URL = 'https://jsonplaceholder.typicode.com';


function getPostsSortedByTitleLength(callback) {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', `${BASE_URL}/posts`);
    xhr.onload = function() {
        if (xhr.status === 200) {
            const posts = JSON.parse(xhr.responseText);
            const sortedPosts = posts.sort((a, b) => b.title.length - a.title.length);
            callback(null, sortedPosts);
        } else {
            callback(new Error(`Ошибка: ${xhr.status}`), null);
        }
    };
    xhr.onerror = function() {
        callback(new Error('Ошибка сети'), null);
    };
    xhr.send();
}

function getCommentsSortedByName(callback) {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', `${BASE_URL}/comments`);
    xhr.onload = function() {
        if (xhr.status === 200) {
            const comments = JSON.parse(xhr.responseText);
            const sortedComments = comments.sort((a, b) => a.name.localeCompare(b.name));
            callback(null, sortedComments);
        } else {
            callback(new Error(`Ошибка: ${xhr.status}`), null);
        }
    };
    xhr.onerror = function() {
        callback(new Error('Ошибка сети'), null);
    };
    xhr.send();
}


function getUsersWithSelectedFields() {
    return fetch(`${BASE_URL}/users`)
        .then(response => {
            if (!response.ok) {
                throw new Error(`Ошибка: ${response.status}`);
            }
            return response.json();
        })
        .then(users => {
            return users.map(user => ({
                id: user.id,
                name: user.name,
                username: user.username,
                email: user.email,
                phone: user.phone
            }));
        });
}

function getUncompletedTodos() {
    return fetch(`${BASE_URL}/todos`)
        .then(response => {
            if (!response.ok) {
                throw new Error(`Ошибка: ${response.status}`);
            }
            return response.json();
        })
        .then(todos => {
            return todos.filter(todo => !todo.completed);
        });
}


async function getPostsSortedByTitleLengthAsync() {
    try {
        const response = await fetch(`${BASE_URL}/posts`);
        if (!response.ok) {
            throw new Error(`Ошибка: ${response.status}`);
        }
        const posts = await response.json();
        return posts.sort((a, b) => b.title.length - a.title.length);
    } catch (error) {
        throw new Error(`Ошибка при получении posts: ${error.message}`);
    }
}

async function getCommentsSortedByNameAsync() {
    try {
        const response = await fetch(`${BASE_URL}/comments`);
        if (!response.ok) {
            throw new Error(`Ошибка: ${response.status}`);
        }
        const comments = await response.json();
        return comments.sort((a, b) => a.name.localeCompare(b.name));
    } catch (error) {
        throw new Error(`Ошибка при получении comments: ${error.message}`);
    }
}

async function getUsersWithSelectedFieldsAsync() {
    try {
        const response = await fetch(`${BASE_URL}/users`);
        if (!response.ok) {
            throw new Error(`Ошибка: ${response.status}`);
        }
        const users = await response.json();
        return users.map(user => ({
            id: user.id,
            name: user.name,
            username: user.username,
            email: user.email,
            phone: user.phone
        }));
    } catch (error) {
        throw new Error(`Ошибка при получении users: ${error.message}`);
    }
}

    async function getUncompletedTodosAsync() {
    try {
        const response = await fetch(`${BASE_URL}/todos`);
        if (!response.ok) {
            throw new Error(`Ошибка: ${response.status}`);
        }
        const todos = await response.json();
        return todos.filter(todo => !todo.completed);
    } catch (error) {
        throw new Error(`Ошибка при получении todos: ${error.message}`);
    }
}


async function testAllFunctions() {
    console.log('=== Тестирование всех функций ===\n');

    console.log('1. Коллбэки - Posts отсортированные по длине title:');
    getPostsSortedByTitleLength((error, posts) => {
        if (error) {
            console.error('Ошибка:', error);
        } else {
            console.log('Успешно! Первый пост:', posts[0]?.title);
        }
    });

    console.log('2. Коллбэки - Comments отсортированные по имени:');
    getCommentsSortedByName((error, comments) => {
        if (error) {
            console.error('Ошибка:', error);
        } else {
            console.log('Успешно! Первый комментарий:', comments[0]?.name);
        }
    });

    console.log('3. Промисы - Users с выбранными полями:');
    getUsersWithSelectedFields()
        .then(users => {
            console.log('Успешно! Первый пользователь:', users[0]?.name);
        })
        .catch(error => console.error('Ошибка:', error));

    console.log('4. Промисы - Невыполненные todos:');
    getUncompletedTodos()
        .then(todos => {
            console.log('Успешно! Количество невыполненных:', todos.length);
        })
        .catch(error => console.error('Ошибка:', error));

    console.log('5. Async/Await - Все операции:');
    try {
        const [posts, comments, users, todos] = await Promise.all([
            getPostsSortedByTitleLengthAsync(),
            getCommentsSortedByNameAsync(),
            getUsersWithSelectedFieldsAsync(),
            getUncompletedTodosAsync()
        ]);
        
        console.log('Все async/await операции успешны!');
        console.log('Posts:', posts.length, 'шт.');
        console.log('Comments:', comments.length, 'шт.');
        console.log('Users:', users.length, 'шт.');
        console.log('Uncompleted todos:', todos.length, 'шт.');
    } catch (error) {
        console.error('Ошибка в async/await:', error);
    }
}


 testAllFunctions();