# CORPORAL FIT - Sistema de Gestión de Gimnasio

## 📋 Descripción
Sistema web completo para la gestión de un gimnasio con dos sedes. Funciona completamente en el navegador sin necesidad de backend, utilizando localStorage como base de datos.

## 🚀 Características

### Funcionalidades Principales
- ✅ **Registro de usuarios** con validación de correo único
- ✅ **Login seguro** con mantenimiento de sesión
- ✅ **Dashboard personalizado** con estadísticas del usuario
- ✅ **Registro de pagos** con múltiples conceptos y métodos
- ✅ **Historial de pagos** con filtros por concepto
- ✅ **Reserva de clases** con confirmación en tiempo real
- ✅ **Horarios de clases** con información detallada

### Diseño
- 🎨 Interfaz moderna tipo aplicación
- 📱 Diseño completamente responsivo
- 🎯 Colores corporativos: blanco y azul
- ✨ Animaciones suaves y transiciones
- 🃏 Componentes tipo tarjeta (cards)

## 📁 Estructura del Proyecto

```
chanches/
│
├── index.html          # Página principal con todas las secciones
├── styles.css          # Estilos CSS completos
├── script.js           # Lógica JavaScript y gestión de datos
├── img/                # Carpeta para imágenes (opcional)
└── README.md           # Documentación del proyecto
```

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Estilos modernos con variables CSS
- **JavaScript (ES6+)**: Lógica de la aplicación
- **localStorage**: Almacenamiento de datos persistente
- **Font Awesome**: Íconos vectoriales
- **Google Fonts**: Tipografía Poppins

## 🎯 Funcionamiento

### 1. Inicio
- Página de presentación del gimnasio
- Muestra características principales
- Botones de acceso rápido a registro y clases

### 2. Registro
- Formulario para crear nueva cuenta
- Validación de campos obligatorios
- Verificación de correo único
- Selección de sede (Norte o Sur)

### 3. Login
- Autenticación de usuarios registrados
- Mantenimiento de sesión con localStorage
- Redirección automática al dashboard

### 4. Dashboard
- Panel principal con información del usuario
- Tarjetas con estadísticas:
  - Clases reservadas
  - Total de pagos realizados
  - Días restantes de membresía
- Accesos rápidos a otras secciones

### 5. Pagos
- Formulario para registrar nuevos pagos
- Opciones de concepto:
  - Mensualidad
  - Clase Particular
  - Evaluación Física
  - Inscripción
  - Otro
- Métodos de pago:
  - Efectivo
  - Tarjeta
  - Transferencia

### 6. Historial
- Lista de todos los pagos realizados
- Filtros por tipo de concepto
- Información detallada de cada pago
- Orden cronológico inverso

### 7. Horarios
- Catálogo de clases disponibles
- Información de cada clase:
  - Nombre de la clase
  - Instructor
  - Días y horarios
  - Ubicación (sala)
  - Cupos disponibles
- Sistema de reservas con validación

## 💾 Almacenamiento de Datos

El sistema utiliza localStorage con las siguientes claves:

- `corporalFit_usuarios`: Array de usuarios registrados
- `corporalFit_pagos`: Registro de todos los pagos
- `corporalFit_reservas`: Reservas de clases
- `corporalFit_sesion`: Sesión activa del usuario

### Estructura de Datos

#### Usuario
```javascript
{
  id: number,
  nombre: string,
  email: string,
  password: string,
  sede: 'norte' | 'sur',
  fechaRegistro: string (ISO)
}
```

#### Pago
```javascript
{
  id: number,
  idUsuario: number,
  monto: number,
  concepto: string,
  metodoPago: string,
  fecha: string (ISO)
}
```

#### Reserva
```javascript
{
  id: number,
  idUsuario: number,
  nombreClase: string,
  horario: string,
  fechaReserva: string (ISO)
}
```

## 🔐 Seguridad

- Las contraseñas se almacenan en localStorage (solo para demostración)
- Validación de campos en frontend
- Verificación de sesiones activas
- Protección contra registros duplicados

## 📱 Responsive Design

El sistema se adapta a diferentes dispositivos:

- **Desktop**: Diseño completo con todas las funcionalidades
- **Tablet**: Menú adaptable y tarjetas reorganizadas
- **Móvil**: Menú hamburguesa y diseño vertical

## 🎨 Personalización

### Colores Principales
```css
--primary-color: #2563eb;      /* Azul principal */
--primary-dark: #1d4ed8;       /* Azul oscuro */
--secondary-color: #3b82f6;    /* Azul secundario */
--accent-color: #60a5fa;       /* Azul claro */
--success: #10b981;            /* Verde éxito */
--error: #ef4444;              /* Rojo error */
```

### Tipografía
- **Principal**: Poppins (Google Fonts)
- **Íconos**: Font Awesome 6.4.0

## 🚀 Cómo Usar

1. **Abrir el proyecto**:
   - Simplemente abre `index.html` en tu navegador
   - No se requiere servidor web

2. **Registro**:
   - Haz clic en "Registro" en el menú
   - Completa el formulario
   - El sistema validará que el correo sea único

3. **Login**:
   - Ingresa con tu correo y contraseña
   - El sistema mantendrá tu sesión activa

4. **Dashboard**:
   - Accede automáticamente después del login
   - Visualiza tus estadísticas
   - Usa los accesos rápidos

5. **Pagos**:
   - Ve a la sección "Pagos"
   - Completa el formulario
   - El pago se guardará en tu historial

6. **Reservas**:
   - Navega a "Horarios"
   - Selecciona una clase
   - Haz clic en "Reservar"

## 🧪 Datos de Demostración

Para cargar datos de prueba, descomenta la siguiente línea en `script.js`:

```javascript
cargarDatosDemo();
```

Esto creará:
- Usuario: `demo@corporalfit.com`
- Contraseña: `123456`
- Pagos y reservas de ejemplo

## ⚠️ Consideraciones

- **localStorage**: Los datos se guardan en el navegador del usuario
- **Persistencia**: Los datos permanecen mientras no se borre el caché
- **Seguridad**: No usar en producción sin backend real
- **Navegadores**: Compatible con navegadores modernos

## 🔄 Futuras Mejoras

- [ ] Backend con Node.js/Express
- [ ] Base de datos real (MongoDB/MySQL)
- [ ] Autenticación con JWT
- [ ] Panel de administrador
- [ ] Notificaciones por email
- [ ] Pasarela de pagos real
- [ ] Estadísticas avanzadas
- [ ] Exportar reportes a PDF

## 📞 Soporte

Para reportar errores o sugerencias, por favor crea un issue en el repositorio.

## 📄 Licencia

Este proyecto es de uso libre para fines educativos y de demostración.

---

**Desarrollado con ❤️ para CORPORAL FIT**

*Última actualización: Marzo 2026*