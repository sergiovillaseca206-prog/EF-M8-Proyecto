async function register() {
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  const res = await fetch('/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ email: username, password })
  });

  const data = await res.json();
  alert(JSON.stringify(data));
}

async function login() {
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  const res = await fetch('/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ email: username, password })
  });

  const data = await res.json();

  if (data.token) {
    localStorage.setItem('token', data.token);
    alert('Login exitoso');
  } else {
    alert(data.error);
  }
}

async function perfil() {
  const token = localStorage.getItem('token');

  const res = await fetch('/perfil', {
    method: 'GET',
    headers: {
      'Authorization': 'Bearer ' + token
    }
  });

  const data = await res.json();
  alert(JSON.stringify(data));
}

// ... Tus funciones de register y login (puedes dejarlas arriba)

async function cargarTableros() {
    const token = localStorage.getItem('token');
    if (!token) return;

    try {
        const res = await fetch('/api/tableros', {
            method: 'GET',
            headers: {
                'Authorization': 'Bearer ' + token
            }
        });

        const tableros = await res.json();
        const contenedor = document.getElementById('contenedor-tableros');
        
        if (!contenedor) return; // Seguridad por si no estamos en el dashboard

        if (tableros.length === 0) {
            contenedor.innerHTML = '<p style="color: #888;">Aún no tienes proyectos creados.</p>';
            return;
        }

        contenedor.innerHTML = ''; 
        tableros.forEach(t => {
            const card = document.createElement('div');
            card.style = "background: #f4f4f4; padding: 15px; border-radius: 8px; border-left: 5px solid #000; margin-bottom: 10px;";
            card.innerHTML = `
                <strong style="display: block;">${t.nombre}</strong>
                <small style="color: #666;">ID: ${t.id}</small>
            `;
            contenedor.appendChild(card);
        });
    } catch (error) {
        console.error("Error al cargar tableros:", error);
    }
}

// Esta línea hace que los tableros se carguen SOLOS al entrar al dashboard
if (window.location.pathname.includes('dashboard')) {
    document.addEventListener('DOMContentLoaded', cargarTableros);
}