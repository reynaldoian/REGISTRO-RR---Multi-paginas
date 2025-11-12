// ========================================
// Estado Global
// ========================================
let currentPage = 1;
const totalPages = 5;

// ========================================
// Inicialización
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    loadFormState();
    updateProgress();
    attachEventListeners();
    updateEmptyStates();
});

// ========================================
// Gestión del Progreso
// ========================================
function updateProgress() {
    const progressFill = document.getElementById('progressFill');
    const progressLabel = document.getElementById('progressLabel');
    const percentage = (currentPage / totalPages) * 100;
    
    progressFill.style.width = `${percentage}%`;
    progressLabel.textContent = `Paso ${currentPage}/${totalPages}`;
}

// ========================================
// Navegación entre Páginas
// ========================================
function showPage(page) {
    document.querySelectorAll('.form-page').forEach(p => p.classList.remove('active'));
    document.getElementById(`page${page}`).classList.add('active');
    currentPage = page;
    updateProgress();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function nextPage(page) {
    if (validatePage(currentPage)) {
        saveFormState();
        showPage(page);
        if (page === 5) {
            showResumen();
        }
    }
}

function prevPage(page) {
    saveFormState();
    showPage(page);
}

// ========================================
// Validación de Páginas
// ========================================
function validatePage(page) {
    let valid = true;

    if (page === 1) {
        valid &= checkInput('nombre', 'El nombre es requerido');
        valid &= checkInput('apellidos', 'Los apellidos son requeridos');
        valid &= checkInput('cedula', 'La cédula/ID es requerida');
        valid &= checkInput('fechaNacimiento', 'La fecha de nacimiento es requerida');
        valid &= checkInput('telefono', 'El teléfono es requerido');
        valid &= checkInput('email', 'El email es requerido', 'email');
    }

    return Boolean(valid);
}

function checkInput(id, message, type = 'text') {
    const elem = document.getElementById(id);
    const errorElem = document.getElementById(`${id}Error`);
    
    if (!elem || !errorElem) return true;

    if (!elem.value.trim()) {
        errorElem.textContent = message;
        elem.classList.add('invalid');
        return false;
    }

    if (type === 'email' && !/\S+@\S+\.\S+/.test(elem.value)) {
        errorElem.textContent = 'Email inválido';
        elem.classList.add('invalid');
        return false;
    }

    errorElem.textContent = '';
    elem.classList.remove('invalid');
    return true;
}

// ========================================
// Actualizar Estados Vacíos
// ========================================
function updateEmptyStates() {
    const containers = [
        { container: 'familiaresContainer', empty: 'familiaresEmpty' },
        { container: 'condicionesContainer', empty: 'condicionesEmpty' },
        { container: 'internamientosContainer', empty: 'internamientosEmpty' }
    ];
    
    containers.forEach(({ container, empty }) => {
        const containerElem = document.getElementById(container);
        const emptyElem = document.getElementById(empty);
        
        if (containerElem && emptyElem) {
            if (containerElem.children.length === 0) {
                emptyElem.style.display = 'block';
            } else {
                emptyElem.style.display = 'none';
            }
        }
    });
}

// ========================================
// Gestión de Familiares (con Tabla)
// ========================================
function addFamiliar() {
    const nombre = document.getElementById('newFamiliarNombre').value.trim();
    const parentesco = document.getElementById('newFamiliarParentesco').value.trim();
    const edad = document.getElementById('newFamiliarEdad').value.trim();

    if (!nombre || !parentesco) {
        alert('Por favor complete el nombre y parentesco del familiar');
        return;
    }

    const container = document.getElementById('familiaresContainer');
    const row = document.createElement('tr');
    
    row.innerHTML = `
        <td>${nombre}</td>
        <td>${parentesco}</td>
        <td>${edad ? `${edad} años` : 'No especificada'}</td>
        <td>
            <button type="button" class="btn-remove" onclick="removeTableRow(this)">Eliminar</button>
        </td>
    `;

    container.appendChild(row);

    // Limpiar inputs
    document.getElementById('newFamiliarNombre').value = '';
    document.getElementById('newFamiliarParentesco').value = '';
    document.getElementById('newFamiliarEdad').value = '';

    saveFormState();
    updateEmptyStates();
}

// ========================================
// Gestión de Condiciones de Salud (con Tabla)
// ========================================
function addCondicion() {
    const nombre = document.getElementById('newCondicionNombre').value.trim();
    const anios = document.getElementById('newCondicionAnios').value.trim();
    const detalle = document.getElementById('newCondicionDetalle').value.trim();

    if (!nombre) {
        alert('Por favor especifique la condición de salud');
        return;
    }

    const container = document.getElementById('condicionesContainer');
    const row = document.createElement('tr');
    
    row.innerHTML = `
        <td>${nombre}</td>
        <td>${anios ? `${anios} años` : 'No especificado'}</td>
        <td>${detalle || 'Sin detalles adicionales'}</td>
        <td>
            <button type="button" class="btn-remove" onclick="removeTableRow(this)">Eliminar</button>
        </td>
    `;

    container.appendChild(row);

    // Limpiar inputs
    document.getElementById('newCondicionNombre').value = '';
    document.getElementById('newCondicionAnios').value = '';
    document.getElementById('newCondicionDetalle').value = '';

    saveFormState();
    updateEmptyStates();
}

// ========================================
// Gestión de Internamientos (con Tabla)
// ========================================
function addInternamiento() {
    const inicio = document.getElementById('newInternamientoInicio').value;
    const centro = document.getElementById('newInternamientoCentro').value.trim();
    const diagnostico = document.getElementById('newInternamientoDiagnostico').value.trim();

    if (!inicio || !diagnostico) {
        alert('Por favor complete la fecha y el diagnóstico');
        return;
    }

    const container = document.getElementById('internamientosContainer');
    const row = document.createElement('tr');
    
    row.innerHTML = `
        <td>${diagnostico}</td>
        <td>${formatDate(inicio)}</td>
        <td>${centro || 'No especificado'}</td>
        <td>
            <button type="button" class="btn-remove" onclick="removeTableRow(this)">Eliminar</button>
        </td>
    `;

    container.appendChild(row);

    // Limpiar inputs
    document.getElementById('newInternamientoInicio').value = '';
    document.getElementById('newInternamientoCentro').value = '';
    document.getElementById('newInternamientoDiagnostico').value = '';

    saveFormState();
    updateEmptyStates();
}

// ========================================
// Eliminar Fila de Tabla
// ========================================
function removeTableRow(button) {
    const row = button.closest('tr');
    row.remove();
    saveFormState();
    updateEmptyStates();
}

// ========================================
// Recolección de Datos del Formulario
// ========================================
function getFormData() {
    const data = {
        persona: {
            nombre: document.getElementById('nombre')?.value || '',
            apellidos: document.getElementById('apellidos')?.value || '',
            cedula: document.getElementById('cedula')?.value || '',
            fechaNacimiento: document.getElementById('fechaNacimiento')?.value || '',
            telefono: document.getElementById('telefono')?.value || '',
            email: document.getElementById('email')?.value || '',
            direccion: document.getElementById('direccion')?.value || '',
            estadoCivil: document.getElementById('estadoCivil')?.value || ''
        },
        familiares: [],
        condiciones: [],
        internamientos: []
    };

    // Recolectar familiares desde la tabla
    const familiaresRows = document.querySelectorAll('#familiaresContainer tr');
    familiaresRows.forEach(row => {
        const cells = row.querySelectorAll('td');
        data.familiares.push({
            nombre: cells[0].textContent,
            parentesco: cells[1].textContent,
            edad: cells[2].textContent.replace(' años', '')
        });
    });

    // Recolectar condiciones desde la tabla
    const condicionesRows = document.querySelectorAll('#condicionesContainer tr');
    condicionesRows.forEach(row => {
        const cells = row.querySelectorAll('td');
        data.condiciones.push({
            enfermedad: cells[0].textContent,
            años: cells[1].textContent.replace(' años', ''),
            detalle: cells[2].textContent === 'Sin detalles adicionales' ? '' : cells[2].textContent
        });
    });

    // Recolectar internamientos desde la tabla
    const internamientosRows = document.querySelectorAll('#internamientosContainer tr');
    internamientosRows.forEach(row => {
        const cells = row.querySelectorAll('td');
        data.internamientos.push({
            diagnostico: cells[0].textContent,
            fecha: cells[1].textContent,
            centro: cells[2].textContent === 'No especificado' ? '' : cells[2].textContent
        });
    });

    return data;
}

// ========================================
// Guardar y Cargar Estado
// ========================================
function saveFormState() {
    const data = getFormData();
    const state = {
        data,
        currentPage
    };
    localStorage.setItem('formState', JSON.stringify(state));
}

function loadFormState() {
    const savedState = localStorage.getItem('formState');
    if (!savedState) return;

    try {
        const { data, currentPage: savedPage } = JSON.parse(savedState);

        // Restaurar datos personales
        if (data.persona) {
            Object.keys(data.persona).forEach(key => {
                const elem = document.getElementById(key);
                if (elem) elem.value = data.persona[key] || '';
            });
        }

        // Restaurar familiares en la tabla
        const familiaresContainer = document.getElementById('familiaresContainer');
        familiaresContainer.innerHTML = '';
        data.familiares?.forEach(f => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${f.nombre}</td>
                <td>${f.parentesco}</td>
                <td>${f.edad ? `${f.edad} años` : 'No especificada'}</td>
                <td>
                    <button type="button" class="btn-remove" onclick="removeTableRow(this)">Eliminar</button>
                </td>
            `;
            familiaresContainer.appendChild(row);
        });

        // Restaurar condiciones en la tabla
        const condicionesContainer = document.getElementById('condicionesContainer');
        condicionesContainer.innerHTML = '';
        data.condiciones?.forEach(c => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${c.enfermedad}</td>
                <td>${c.años ? `${c.años} años` : 'No especificado'}</td>
                <td>${c.detalle || 'Sin detalles adicionales'}</td>
                <td>
                    <button type="button" class="btn-remove" onclick="removeTableRow(this)">Eliminar</button>
                </td>
            `;
            condicionesContainer.appendChild(row);
        });

        // Restaurar internamientos en la tabla
        const internamientosContainer = document.getElementById('internamientosContainer');
        internamientosContainer.innerHTML = '';
        data.internamientos?.forEach(i => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${i.diagnostico}</td>
                <td>${i.fecha}</td>
                <td>${i.centro || 'No especificado'}</td>
                <td>
                    <button type="button" class="btn-remove" onclick="removeTableRow(this)">Eliminar</button>
                </td>
            `;
            internamientosContainer.appendChild(row);
        });

        // Restaurar página actual
        if (savedPage) {
            showPage(savedPage);
        }
        
        // Actualizar estados vacíos
        updateEmptyStates();
    } catch (error) {
        console.error('Error al cargar estado guardado:', error);
    }
}

// ========================================
// Mostrar Resumen
// ========================================
function showResumen() {
    const data = getFormData();
    const resumen = document.getElementById('resumen');
    const jsonOutput = document.getElementById('jsonOutput');

    let html = '';

    // Datos Personales
    html += `
        <div class="summary-section">
            <div class="summary-header">
                <h3 class="summary-title">Datos Personales</h3>
                <button class="btn-edit" onclick="showPage(1)">✏️ Editar</button>
            </div>
            <div class="summary-body">
                <div class="summary-item">
                    <span class="summary-label">Nombre completo:</span>
                    <span class="summary-value">${data.persona.nombre} ${data.persona.apellidos}</span>
                </div>
                <div class="summary-item">
                    <span class="summary-label">Cédula / ID:</span>
                    <span class="summary-value">${data.persona.cedula}</span>
                </div>
                <div class="summary-item">
                    <span class="summary-label">Fecha Nac.:</span>
                    <span class="summary-value">${formatDate(data.persona.fechaNacimiento)}</span>
                </div>
                <div class="summary-item">
                    <span class="summary-label">Teléfono:</span>
                    <span class="summary-value">${data.persona.telefono}</span>
                </div>
                <div class="summary-item">
                    <span class="summary-label">Email:</span>
                    <span class="summary-value">${data.persona.email}</span>
                </div>
                ${data.persona.direccion ? `
                <div class="summary-item">
                    <span class="summary-label">Dirección:</span>
                    <span class="summary-value">${data.persona.direccion}</span>
                </div>` : ''}
                ${data.persona.estadoCivil ? `
                <div class="summary-item">
                    <span class="summary-label">Estado Civil:</span>
                    <span class="summary-value">${data.persona.estadoCivil}</span>
                </div>` : ''}
            </div>
        </div>
    `;

    // Familiares
    html += `
        <div class="summary-section">
            <div class="summary-header">
                <h3 class="summary-title">Familiares registrados</h3>
                <button class="btn-edit" onclick="showPage(2)">✏️ Editar</button>
            </div>
            <div class="summary-body">
                ${data.familiares.length > 0 ? `
                    <div class="summary-list">
                        ${data.familiares.map(f => `
                            <div class="summary-list-item">
                                ${f.nombre} - ${f.parentesco}${f.edad ? ` (${f.edad} años)` : ''}
                            </div>
                        `).join('')}
                    </div>
                ` : '<p style="color: var(--color-text-muted);">No hay familiares registrados</p>'}
            </div>
        </div>
    `;

    // Condiciones de Salud
    html += `
        <div class="summary-section">
            <div class="summary-header">
                <h3 class="summary-title">Condiciones pre-existentes de salud</h3>
                <button class="btn-edit" onclick="showPage(3)">✏️ Editar</button>
            </div>
            <div class="summary-body">
                ${data.condiciones.length > 0 ? `
                    <div class="summary-list">
                        ${data.condiciones.map(c => `
                            <div class="summary-list-item">
                                <strong>${c.enfermedad}</strong>${c.años ? ` (${c.años} años)` : ''}
                                ${c.detalle ? `<br><small style="color: var(--color-text-secondary);">${c.detalle}</small>` : ''}
                            </div>
                        `).join('')}
                    </div>
                ` : '<p style="color: var(--color-text-muted);">No hay condiciones registradas</p>'}
            </div>
        </div>
    `;

    // Internamientos
    html += `
        <div class="summary-section">
            <div class="summary-header">
                <h3 class="summary-title">Internamientos realizados</h3>
                <button class="btn-edit" onclick="showPage(4)">✏️ Editar</button>
            </div>
            <div class="summary-body">
                ${data.internamientos.length > 0 ? `
                    <div class="summary-list">
                        ${data.internamientos.map(i => `
                            <div class="summary-list-item">
                                <strong>${i.diagnostico}</strong><br>
                                <small style="color: var(--color-text-secondary);">
                                    ${i.fecha} • ${i.centro}
                                </small>
                            </div>
                        `).join('')}
                    </div>
                ` : '<p style="color: var(--color-text-muted);">No hay internamientos registrados</p>'}
            </div>
        </div>
    `;

    resumen.innerHTML = html;
    jsonOutput.textContent = JSON.stringify(data, null, 2);
}

// ========================================
// Utilidades
// ========================================
function formatDate(dateStr) {
    if (!dateStr) return '';
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('es-DO', { 
        year: 'numeric', 
        month: '2-digit', 
        day: '2-digit' 
    });
}

function copyJSON() {
    const jsonOutput = document.getElementById('jsonOutput');
    const text = jsonOutput.textContent;
    
    navigator.clipboard.writeText(text).then(() => {
        const btn = event.target;
        const originalText = btn.textContent;
        btn.textContent = '✓ Copiado';
        setTimeout(() => {
            btn.textContent = originalText;
        }, 2000);
    }).catch(err => {
        console.error('Error al copiar:', err);
        alert('No se pudo copiar el JSON');
    });
}

function clearForm() {
    if (!confirm('¿Está seguro de que desea limpiar todo el formulario? Esta acción no se puede deshacer.')) {
        return;
    }
    
    localStorage.removeItem('formState');
    location.reload();
}

function submitForm() {
    const data = getFormData();
    
    console.log('Formulario enviado:', data);
    
    alert('✅ Formulario grabado exitosamente!\n\nLos datos se han guardado en localStorage y están listos para ser enviados al servidor.\n\nRevise la consola para ver el JSON completo.');
    
    // Aquí iría la lógica para enviar al servidor
    // fetch('/api/registro', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify(data)
    // })
}

// ========================================
// Event Listeners
// ========================================
function attachEventListeners() {
    // Auto-guardar en inputs
    document.querySelectorAll('input, select, textarea').forEach(elem => {
        elem.addEventListener('input', () => {
            setTimeout(saveFormState, 300);
        });
    });

    // Limpiar errores al escribir
    document.querySelectorAll('input').forEach(elem => {
        elem.addEventListener('input', () => {
            const errorElem = document.getElementById(`${elem.id}Error`);
            if (errorElem) errorElem.textContent = '';
            elem.classList.remove('invalid');
        });
    });
}