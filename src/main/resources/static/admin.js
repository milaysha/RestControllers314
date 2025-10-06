const API_URL = 'http://localhost:8080/api/admin';
let allRoles = [];

// Загрузка всех юзероа и показ в таблице
function getAllUsers() {
    fetch(`${API_URL}/users`)
        .then(res => res.json())
        .then(users => loadUserTable(users));
}

// Загрузка всех ролес
function getAllRoles() {
    fetch(`${API_URL}/roles`)
        .then(res => res.json())
        .then(roles => {
            allRoles = roles;
            loadRoleSelect('rolesNew');
            loadRoleSelect('editRole');
        });
}

// Заполн ролей
function loadRoleSelect(selectId) {
    const select = document.getElementById(selectId);
    select.innerHTML = '';
    allRoles.forEach(role => {
        const option = document.createElement('option');
        option.value = role.id;
        option.textContent = role.name;
        select.appendChild(option);
    });
}

// Загрузка юзера в таблицу
function loadUserTable(users) {
    const tbody = document.getElementById('tableBodyAdmin');
    tbody.innerHTML = '';
    users.forEach(user => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${user.id}</td>
            <td>${user.username}</td>
            <td>${user.roles.map(r => r.name).join(', ')}</td>
            <td>
                <button class="btn btn-sm btn-primary" data-bs-toggle="modal" data-bs-target="#editModal"
                        onclick="openEditModal(${user.id})">Изменить</button>
            </td>
            <td>
                <button class="btn btn-sm btn-danger" data-bs-toggle="modal" data-bs-target="#deleteModal"
                        onclick="openDeleteModal(${user.id})">Удалить</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// Добавление нового пользователя
document.getElementById('newUserForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const messageDiv = document.getElementById('newUserMessage');
    messageDiv.innerHTML = ''; // очищаем старое сообщение

    const selectedRoleIds = [];
    if (document.getElementById('roleUserNew').checked) selectedRoleIds.push(1);
    if (document.getElementById('roleAdminNew').checked) selectedRoleIds.push(2);

    const user = {
        username: document.getElementById('usernameNew').value,
        password: document.getElementById('passwordNew').value,
        roleIds: selectedRoleIds // просто массив id
    };

    fetch(`${API_URL}/users`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(user)
    }).then(async res => {
        const text = await res.text(); // получаем текст ответа
        if (res.ok) {
            this.reset();
            getAllUsers();
            document.getElementById('users-tab').click();
            messageDiv.innerHTML = `<div class="alert alert-success">${text}</div>`;
        } else {
            messageDiv.innerHTML = `<div class="alert alert-danger">${text}</div>`;
        }
    }).catch(err => {
        messageDiv.innerHTML = `<div class="alert alert-danger">Ошибка сети: ${err}</div>`;
    });
});

//модалка для изменений  !!!!!!
function openEditModal(userId) {
    fetch(`${API_URL}/users/${userId}`)
        .then(res => res.json())
        .then(user => {

            document.getElementById('editId').value = user.id;
            document.getElementById('editUsername').value = user.username;
            document.getElementById('editPassword').value = ''; // пароль оставляем пустым

            //снимаем галоки
            document.getElementById('editRoleUser').checked = false;
            document.getElementById('editRoleAdmin').checked = false;

            // Отмечаем роли=
            user.roles.forEach(role => {
                if (role.name === 'ROLE_USER') document.getElementById('editRoleUser').checked = true;
                if (role.name === 'ROLE_ADMIN') document.getElementById('editRoleAdmin').checked = true;
            });
        });
}
// Сохранение изменений юзера
document.getElementById('editBtn').addEventListener('click', function () {
    const selectedRoles = [];
    if (document.getElementById('editRoleUser').checked) selectedRoles.push({id: 1, name: 'ROLE_USER'});
    if (document.getElementById('editRoleAdmin').checked) selectedRoles.push({id: 2, name: 'ROLE_ADMIN'});

    const user = {
        id: document.getElementById('editId').value,
        username: document.getElementById('editUsername').value,
        password: document.getElementById('editPassword').value,
        roles: selectedRoles
    };

    fetch(`${API_URL}/users`, {
        method: 'PUT',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(user)
    }).then(res => {
        if (res.ok) {
            getAllUsers();
            closeModals();
        } else {
            alert('Ошибка при обновлении пользователя');
        }
    });
});

// Открытие модалки дляудаления
function openDeleteModal(userId) {
    fetch(`${API_URL}/users/${userId}`)
        .then(res => res.json())
        .then(user => {
            document.getElementById('deleteId').value = user.id;
            document.getElementById('deleteUsername').value = user.username;
            document.getElementById('deleteRoles').value = user.roles.map(r => r.name).join(', ');
        });
}

// Удаление пользователя
function deleteUser() {
    const userId = document.getElementById('deleteId').value;
    fetch(`${API_URL}/users/${userId}`, {method: 'DELETE'})
        .then(res => {
            if (res.ok) {
                getAllUsers();
                closeModals();
            } else {
                alert('Ошибка при удалении пользователя');
            }
        });
}

// Закрытие всех модальных окон
function closeModals() {
    document.querySelectorAll('.btn-close').forEach(btn => btn.click());
}

// Инициализация
getAllRoles();
getAllUsers();