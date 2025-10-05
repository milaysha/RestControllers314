const USER_API = 'http://localhost:8080/api/users/current';

function loadCurrentUser() {
    fetch(USER_API)
        .then(res => res.json())
        .then(user => {
            const tbody = document.getElementById('basicTable');
            tbody.innerHTML = `
                <tr>
                    <td>${user.id}</td>
                    <td>${user.username}</td>
                    <td>${user.roles.map(r => r.name).join(', ')}</td>
                </tr>
            `;
        });
}

loadCurrentUser();