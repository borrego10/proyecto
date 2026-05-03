// ==========================================
// CORPORAL FIT - Sistema de Gimnasio
// Funcionalidades completas con localStorage
// ==========================================

// Variables globales
let usuarioActual = null;
let usuarios = [];
let pagos = [];
let reservas = [];

// ==========================================
// Inicialización
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    cargarDatos();
    verificarSesion();
    actualizarNavegacion();
});

// ==========================================
// Gestión de localStorage
// ==========================================
function cargarDatos() {
    // Cargar usuarios
    const usuariosGuardados = localStorage.getItem('corporalFit_usuarios');
    if (usuariosGuardados) {
        usuarios = JSON.parse(usuariosGuardados);
    }

    // Cargar pagos
    const pagosGuardados = localStorage.getItem('corporalFit_pagos');
    if (pagosGuardados) {
        pagos = JSON.parse(pagosGuardados);
    }

    // Cargar reservas
    const reservasGuardadas = localStorage.getItem('corporalFit_reservas');
    if (reservasGuardadas) {
        reservas = JSON.parse(reservasGuardadas);
    }

    // Cargar sesión activa
    const sesion = localStorage.getItem('corporalFit_sesion');
    if (sesion) {
        usuarioActual = JSON.parse(sesion);
    }
}

function guardarUsuarios() {
    localStorage.setItem('corporalFit_usuarios', JSON.stringify(usuarios));
}

function guardarPagos() {
    localStorage.setItem('corporalFit_pagos', JSON.stringify(pagos));
}

function guardarReservas() {
    localStorage.setItem('corporalFit_reservas', JSON.stringify(reservas));
}

// ==========================================
// Navegación entre pantallas
// ==========================================
function mostrarPantalla(pantallaId) {
    // Ocultar todas las pantallas
    document.querySelectorAll('.pantalla').forEach(p => {
        p.classList.remove('activa');
    });

    // Mostrar pantalla seleccionada
    const pantalla = document.getElementById(pantallaId);
    if (pantalla) {
        pantalla.classList.add('activa');
    }

    // Cerrar menú móvil si está abierto
    const navLinks = document.querySelector('.nav-links');
    if (navLinks.classList.contains('activa')) {
        navLinks.classList.remove('activa');
    }

    // Actualizar contenido específico según la pantalla
    if (pantallaId === 'dashboard') {
        actualizarDashboard();
    } else if (pantallaId === 'historial') {
        cargarHistorial();
    }

    // Scroll al inicio
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('activa');
}

function actualizarNavegacion() {
    const navLogin = document.getElementById('navLogin');
    const navRegistro = document.getElementById('navRegistro');
    const navDashboard = document.getElementById('navDashboard');
    const navSalir = document.getElementById('navSalir');

    if (usuarioActual) {
        if (navLogin) navLogin.style.display = 'none';
        if (navRegistro) navRegistro.style.display = 'none';
        if (navDashboard) navDashboard.style.display = 'block';
        if (navSalir) navSalir.style.display = 'block';
    } else {
        if (navLogin) navLogin.style.display = 'block';
        if (navRegistro) navRegistro.style.display = 'block';
        if (navDashboard) navDashboard.style.display = 'none';
        if (navSalir) navSalir.style.display = 'none';
    }
}

// ==========================================
// Registro de usuarios
// ==========================================
function registrarUsuario(event) {
    event.preventDefault();

    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim().toLowerCase();
    const password = document.getElementById('password').value;
    const sede = document.getElementById('sede').value;

    // Validaciones
    if (password.length < 6) {
        mostrarError('La contraseña debe tener al menos 6 caracteres');
        return;
    }

    // Verificar si el email ya existe
    const emailExiste = usuarios.some(u => u.email === email);
    if (emailExiste) {
        mostrarError('El correo electrónico ya está registrado');
        return;
    }

    // Crear nuevo usuario
    const nuevoUsuario = {
        id: Date.now(),
        nombre,
        email,
        password,
        sede,
        fechaRegistro: new Date().toISOString()
    };

    // Guardar usuario
    usuarios.push(nuevoUsuario);
    guardarUsuarios();

    // Mostrar éxito
    mostrarConfirmacion('¡Registro exitoso!', 'Tu cuenta ha sido creada. Ahora puedes iniciar sesión.');

    // Limpiar formulario
    document.getElementById('formularioRegistro').reset();

    // Redirigir a login
    setTimeout(() => {
        mostrarPantalla('login');
    }, 1500);
}

// ==========================================
// Login
// ==========================================
function iniciarSesion(event) {
    event.preventDefault();

    const email = document.getElementById('loginEmail').value.trim().toLowerCase();
    const password = document.getElementById('loginPassword').value;

    // Buscar usuario
    const usuario = usuarios.find(u => u.email === email && u.password === password);

    if (!usuario) {
        mostrarError('Correo o contraseña incorrectos');
        return;
    }

    // Iniciar sesión
    usuarioActual = usuario;
    localStorage.setItem('corporalFit_sesion', JSON.stringify(usuario));

    // Actualizar navegación
    actualizarNavegacion();

    // Mostrar dashboard
    mostrarConfirmacion('¡Bienvenido!', `Has iniciado sesión como ${usuario.nombre}`);
    mostrarPantalla('dashboard');

    // Limpiar formulario
    document.getElementById('formularioLogin').reset();
}

// ==========================================
// Cerrar sesión
// ==========================================
function cerrarSesion() {
    usuarioActual = null;
    localStorage.removeItem('corporalFit_sesion');
    actualizarNavegacion();
    mostrarPantalla('inicio');
    mostrarConfirmacion('Sesión cerrada', 'Has cerrado sesión correctamente');
}

// ==========================================
// Verificar sesión
// ==========================================
function verificarSesion() {
    if (usuarioActual) {
        actualizarNavegacion();
    }
}

// ==========================================
// Dashboard
// ==========================================
function actualizarDashboard() {
    if (!usuarioActual) {
        mostrarPantalla('login');
        return;
    }

    // Actualizar información del usuario
    document.getElementById('nombreUsuario').textContent = usuarioActual.nombre;
    document.getElementById('sedeUsuario').textContent = usuarioActual.sede === 'norte' ? 'Sede Norte' : 'Sede Sur';

    // Calcular estadísticas
    const pagosUsuario = pagos.filter(p => p.idUsuario === usuarioActual.id);
    const totalPagos = pagosUsuario.reduce((sum, p) => sum + p.monto, 0);
    const clasesReservadas = reservas.filter(r => r.idUsuario === usuarioActual.id).length;

    // Calcular días restantes (simulado - 30 días desde el último pago)
    let diasRestantes = 30;
    if (pagosUsuario.length > 0) {
        const ultimoPago = pagosUsuario.sort((a, b) => new Date(b.fecha) - new Date(a.fecha))[0];
        const fechaUltimoPago = new Date(ultimoPago.fecha);
        const hoy = new Date();
        const diferenciaDias = Math.floor((hoy - fechaUltimoPago) / (1000 * 60 * 60 * 24));
        diasRestantes = Math.max(0, 30 - diferenciaDias);
    }

    // Actualizar tarjetas
    document.getElementById('clasesReservadas').textContent = clasesReservadas;
    document.getElementById('totalPagos').textContent = `$${totalPagos.toLocaleString()}`;
    document.getElementById('diasRestantes').textContent = diasRestantes;
}

// ==========================================
// Registro de pagos
// ==========================================
function registrarPago(event) {
    event.preventDefault();

    if (!usuarioActual) {
        mostrarError('Debes iniciar sesión para realizar un pago');
        mostrarPantalla('login');
        return;
    }

    const monto = parseFloat(document.getElementById('monto').value);
    const concepto = document.getElementById('concepto').value;
    const metodoPago = document.getElementById('metodoPago').value;

    // Validar monto
    if (monto < 1000) {
        mostrarError('El monto mínimo es $1,000');
        return;
    }

    // Crear pago
    const nuevoPago = {
        id: Date.now(),
        idUsuario: usuarioActual.id,
        monto,
        concepto,
        metodoPago,
        fecha: new Date().toISOString()
    };

    // Guardar pago
    pagos.push(nuevoPago);
    guardarPagos();

    // Mostrar éxito
    mostrarConfirmacion('¡Pago registrado!', `Se ha registrado un pago de $${monto.toLocaleString()} por ${concepto}`);

    // Limpiar formulario
    document.getElementById('formularioPago').reset();

    // Actualizar dashboard
    actualizarDashboard();
}

// ==========================================
// Historial de pagos
// ==========================================
function cargarHistorial(filtro = 'todos') {
    if (!usuarioActual) {
        mostrarPantalla('login');
        return;
    }

    // Obtener pagos del usuario
    let pagosUsuario = pagos.filter(p => p.idUsuario === usuarioActual.id);

    // Aplicar filtro
    if (filtro !== 'todos') {
        pagosUsuario = pagosUsuario.filter(p => p.concepto === filtro);
    }

    // Ordenar por fecha (más reciente primero)
    pagosUsuario.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));

    // Renderizar lista
    const lista = document.getElementById('listaHistorial');

    if (pagosUsuario.length === 0) {
        lista.innerHTML = `
            <div class="historial-empty">
                <i class="fas fa-receipt"></i>
                <p>No hay pagos registrados</p>
            </div>
        `;
        return;
    }

    lista.innerHTML = pagosUsuario.map(pago => {
        const fecha = new Date(pago.fecha);
        const fechaFormateada = fecha.toLocaleDateString('es-ES', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        const hora = fecha.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });

        return `
            <div class="historial-item">
                <div class="historial-info">
                    <h4>${pago.concepto}</h4>
                    <p>${fechaFormateada} - ${hora}</p>
                    <p>Método: ${pago.metodoPago}</p>
                </div>
                <div class="historial-amount">$${pago.monto.toLocaleString()}</div>
            </div>
        `;
    }).join('');
}

function filtrarHistorial(filtro) {
    // Actualizar botones activos
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Recargar historial con filtro
    cargarHistorial(filtro);
}

// ==========================================
// Reservas de clases
// ==========================================
function reservarClase(nombreClase, horario) {
    if (!usuarioActual) {
        mostrarError('Debes iniciar sesión para reservar una clase');
        mostrarPantalla('login');
        return;
    }

    // Verificar si ya tiene reserva para esa clase
    const yaReservado = reservas.some(r => 
        r.idUsuario === usuarioActual.id && r.nombreClase === nombreClase
    );

    if (yaReservado) {
        mostrarError('Ya tienes una reserva para esta clase');
        return;
    }

    // Crear reserva
    const nuevaReserva = {
        id: Date.now(),
        idUsuario: usuarioActual.id,
        nombreClase,
        horario,
        fechaReserva: new Date().toISOString()
    };

    // Guardar reserva
    reservas.push(nuevaReserva);
    guardarReservas();

    // Mostrar éxito
    mostrarConfirmacion('¡Clase reservada!', `Has reservado tu cupo en ${nombreClase} (${horario})`);

    // Actualizar dashboard
    actualizarDashboard();
}

// ==========================================
// Modales
// ==========================================
function mostrarConfirmacion(titulo, mensaje) {
    document.getElementById('modalTitulo').textContent = titulo;
    document.getElementById('modalMensaje').textContent = mensaje;
    document.getElementById('modalConfirmacion').classList.add('activa');
}

function cerrarModal() {
    document.getElementById('modalConfirmacion').classList.remove('activa');
}

function mostrarError(mensaje) {
    document.getElementById('modalErrorMessage').textContent = mensaje;
    document.getElementById('modalError').classList.add('activa');
}

function cerrarModalError() {
    document.getElementById('modalError').classList.remove('activa');
}

// ==========================================
// Utilidades
// ==========================================

// Cerrar modales al hacer click fuera
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('activa');
    }
});

// Prevenir envío de formularios por defecto
document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', (e) => {
        // El manejo se hace en las funciones específicas
    });
});

// ==========================================
// Datos de demostración (opcional)
// ==========================================
function cargarDatosDemo() {
    // Solo se ejecuta si no hay usuarios
    if (usuarios.length === 0) {
        // Usuario de demostración
        usuarios.push({
            id: 1,
            nombre: 'Usuario Demo',
            email: 'demo@corporalfit.com',
            password: '123456',
            sede: 'norte',
            fechaRegistro: new Date().toISOString()
        });
        guardarUsuarios();

        // Pagos de demostración
        const hoy = new Date();
        const hace15Dias = new Date(hoy.getTime() - (15 * 24 * 60 * 60 * 1000));
        const hace30Dias = new Date(hoy.getTime() - (30 * 24 * 60 * 60 * 1000));

        pagos.push(
            {
                id: 1,
                idUsuario: 1,
                monto: 80000,
                concepto: 'Mensualidad',
                metodoPago: 'Tarjeta',
                fecha: hace30Dias.toISOString()
            },
            {
                id: 2,
                idUsuario: 1,
                monto: 15000,
                concepto: 'Clase Particular',
                metodoPago: 'Efectivo',
                fecha: hace15Dias.toISOString()
            }
        );
        guardarPagos();

        // Reservas de demostración
        reservas.push(
            {
                id: 1,
                idUsuario: 1,
                nombreClase: 'Yoga',
                horario: 'Lun-Mié-Vie 7:00 AM',
                fechaReserva: hace30Dias.toISOString()
            },
            {
                id: 2,
                idUsuario: 1,
                nombreClase: 'Spinning',
                horario: 'Lun-Mié-Vie 5:00 PM',
                fechaReserva: hace15Dias.toISOString()
            }
        );
        guardarReservas();
    }
}

// Descomentar la siguiente línea para cargar datos de demostración
// cargarDatosDemo();

console.log('🏋️ CORPORAL FIT - Sistema cargado correctamente');
console.log('💡 Usuario demo: demo@corporalfit.com / 123456');