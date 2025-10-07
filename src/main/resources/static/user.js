async function loadUser() {
    try {
        const res = await fetch('/api/users/current');
        if (!res.ok) throw new Error('Ошибка при загрузке пользователя');
        const user = await res.json();

        document.getElementById('userId').textContent = user.id;
        document.getElementById('username').textContent = user.username;
        document.getElementById('roles').textContent = user.roles.map(r => r.name).join(', ');
    } catch (e) {
        console.error(e);
        alert('Не удалось загрузить данные пользователя');
    }
}

loadUser();