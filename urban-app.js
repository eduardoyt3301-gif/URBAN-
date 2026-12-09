document.addEventListener('DOMContentLoaded', () => {
    // --- NAVEGACIÓN ENTRE NIVELES Y MENÚ MÓVIL ---
    const navBtns = document.querySelectorAll('.nav-btn');
    const secciones = document.querySelectorAll('.seccion');
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
    });

    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            navBtns.forEach(b => b.classList.remove('active'));
            secciones.forEach(s => s.classList.remove('active'));

            btn.classList.add('active');
            const target = btn.getAttribute('data-target');
            document.getElementById(target).classList.add('active');
            navLinks.classList.remove('open');
        });
    });

    // --- PARTE 1: RESERVA DE TRANSPORTE Y ENTORNO ---
    const transportesData = [
        {
            id: 'U-10',
            nombre: 'Bus Express Urban U-10',
            tipo: 'Bus Troncal',
            tarifa: 'S/ 2.50',
            paradero: 'Paradero Central - Puerta 2',
            ubicacionActual: 'Av. Javier Prado (a 350m del paradero)',
            llegadaParadero: '3 minutos',
            ocupacion: 'Media (60% asientos libres)',
            entorno: 'Paradero iluminado, acceso con rampa, tráfico fluido en vía exclusiva.'
        },
        {
            id: 'C-04',
            nombre: 'Colectivo Rápido C-04',
            tipo: 'Minibús Urbano',
            tarifa: 'S/ 3.00',
            paradero: 'Esquina Plaza Norte',
            ubicacionActual: 'Óvalo Miraflores (a 800m del paradero)',
            llegadaParadero: '6 minutos',
            ocupacion: 'Baja (85% asientos libres)',
            entorno: 'Zona comercial con vigilancia, clima despejado, sin desvíos.'
        },
        {
            id: 'M-01',
            nombre: 'Metro Ligero Urban L1',
            tipo: 'Tren Eléctrico',
            tarifa: 'S/ 1.50',
            paradero: 'Estación Cultura - Andén B',
            ubicacionActual: 'Ingresando a estación anterior',
            llegadaParadero: '2 minutos',
            ocupacion: 'Alta (20% espacio disponible)',
            entorno: 'Estación techada, aire acondicionado a bordo, flujo rápido.'
        }
    ];

    let transporteSeleccionado = transportesData[0];
    const listaTransportes = document.getElementById('listaTransportes');
    const detalleEntornoTransporte = document.getElementById('detalleEntornoTransporte');

    function renderizarTransportes() {
        listaTransportes.innerHTML = '';
        transportesData.forEach(t => {
            const card = document.createElement('div');
            card.className = `transporte-card ${t.id === transporteSeleccionado.id ? 'seleccionado' : ''}`;
            card.innerHTML = `
                <div class="transporte-info">
                    <h4>${t.nombre}</h4>
                    <p>${t.tipo} • Llega en ${t.llegadaParadero}</p>
                </div>
                <span class="precio-tag">${t.tarifa}</span>
            `;
            card.addEventListener('click', () => {
                transporteSeleccionado = t;
                renderizarTransportes();
                renderizarEntorno(false);
            });
            listaTransportes.appendChild(card);
        });
    }

    function renderizarEntorno(reservado = false) {
        const t = transporteSeleccionado;
        detalleEntornoTransporte.innerHTML = `
            <h4>${t.nombre} (${t.id})</h4>
            <div class="entorno-grid">
                <div class="entorno-dato">
                    <span>Paradero Asignado</span>
                    <strong>📍 ${t.paradero}</strong>
                </div>
                <div class="entorno-dato">
                    <span>Ubicación del Bus</span>
                    <strong>🚌 ${t.ubicacionActual}</strong>
                </div>
                <div class="entorno-dato">
                    <span>Tiempo al Paradero</span>
                    <strong>⏱️ ${t.llegadaParadero}</strong>
                </div>
                <div class="entorno-dato">
                    <span>Capacidad a Bordo</span>
                    <strong>💺 ${t.ocupacion}</strong>
                </div>
            </div>
            <div class="entorno-dato" style="margin-bottom: 1rem;">
                <span>Condiciones del Entorno</span>
                <strong>${t.entorno}</strong>
            </div>
            <button class="btn-rojo" id="btnConfirmarReserva">Reservar Asiento y Abordar este Transporte</button>
            ${reservado ? `<div class="alerta-reserva-ok">✅ Reserva confirmada en <strong>${t.nombre}</strong>. Dirígete a <strong>${t.paradero}</strong>.</div>` : ''}
        `;

        document.getElementById('btnConfirmarReserva').addEventListener('click', () => {
            renderizarEntorno(true);
            document.getElementById('tituloTransporteAbordo').textContent = `A bordo de: ${t.nombre}`;
            document.getElementById('tramoActualTexto').textContent = `Tramo desde: ${t.paradero} ➔ Destino Final`;
        });
    }

    // --- PARTE 2: UBICACIÓN EN TIEMPO REAL (A BORDO) ---
    let progresoViaje = 35;
    let minutosRestantes = 14;
    const lineaProgreso = document.getElementById('lineaProgreso');
    const vehiculoVivo = document.getElementById('vehiculoVivo');
    const tiempoLlegada = document.getElementById('tiempoLlegada');
    const velocidadTexto = document.getElementById('velocidadTexto');
    const btnAvanzarRecorrido = document.getElementById('btnAvanzarRecorrido');

    btnAvanzarRecorrido.addEventListener('click', () => {
        if (progresoViaje < 90) {
            progresoViaje += 18;
            if (progresoViaje > 92) progresoViaje = 92;
            minutosRestantes = Math.max(1, minutosRestantes - 4);
        } else {
            progresoViaje = 15;
            minutosRestantes = 18;
        }

        lineaProgreso.style.width = `${progresoViaje}%`;
        vehiculoVivo.style.left = `${progresoViaje}%`;
        tiempoLlegada.textContent = `${minutosRestantes} min`;

        const proxima = progresoViaje < 45 ? 'Estación Plaza' : (progresoViaje < 75 ? 'Av. Principal' : 'Destino Final');
        velocidadTexto.innerHTML = `Velocidad actual: <strong>46 km/h</strong> | Próxima parada: <strong>${proxima}</strong>`;
    });

    // --- PARTE 3: NUEVAS RUTAS (AHORRO TIEMPO Y DINERO) ---
    const formNuevaRuta = document.getElementById('formNuevaRuta');
    const resultadosRutas = document.getElementById('resultadosRutas');

    const rutasBase = [
        {
            nombre: 'Ruta Directa Vía Expresa',
            detalle: 'Sin transbordos • Carril segregado Urban',
            tiempo: '18 min',
            costo: 'S/ 2.20',
            ahorroTiempo: 'Ahorras 14 min',
            ahorroDinero: 'Ahorras S/ 1.30',
            destacada: true
        },
        {
            nombre: 'Ruta Intermodal Express',
            detalle: 'Bus Alimentador + Metro Ligero Urban',
            tiempo: '22 min',
            costo: 'S/ 1.80',
            ahorroTiempo: 'Ahorras 10 min',
            ahorroDinero: 'Ahorras S/ 1.70',
            destacada: false
        }
    ];

    function renderizarRutas(origen = 'Paradero Central', destino = 'Terminal Norte') {
        resultadosRutas.innerHTML = rutasBase.map(r => `
            <div class="ruta-opcion ${r.destacada ? 'destacada' : ''}">
                <div class="ruta-opcion-top">
                    <strong>${r.nombre}</strong>
                    <span class="precio-tag">${r.costo} • ${r.tiempo}</span>
                </div>
                <p style="font-size: 0.86rem; color: #475569;">Tramo: <strong>${origen}</strong> ➔ <strong>${destino}</strong></p>
                <p style="font-size: 0.84rem; color: #64748b;">${r.detalle}</p>
                <div class="ahorro-badges">
                    <span class="tag-ahorro">⏱️ ${r.ahorroTiempo}</span>
                    <span class="tag-ahorro rojo">💰 ${r.ahorroDinero}</span>
                </div>
            </div>
        `).join('');
    }

    formNuevaRuta.addEventListener('submit', (e) => {
        e.preventDefault();
        const origen = document.getElementById('origenRuta').value.trim();
        const destino = document.getElementById('destinoRuta').value.trim();
        renderizarRutas(origen, destino);
    });

    // --- PARTE 4: MECANISMOS AUTOMATIZADOS ---
    let sugerenciasData = [
        {
            id: 1,
            titulo: 'Retraso anticipado de 12 min en Av. Principal',
            sugerencia: 'Desviar recorrido por Vía Alterna Norte para mantener tu hora de llegada.',
            estado: 'pendiente'
        },
        {
            id: 2,
            titulo: 'Alta demanda detectada en Estación Plaza',
            sugerencia: 'Abordar unidad U-12 que viene vacía 2 minutos detrás.',
            estado: 'pendiente'
        }
    ];

    let sugerenciaEditandoId = null;
    const listaSugerencias = document.getElementById('listaSugerencias');
    const btnGenerarSugerencia = document.getElementById('btnGenerarSugerencia');
    const modalModificar = document.getElementById('modalModificar');
    const modalTextoOriginal = document.getElementById('modalTextoOriginal');
    const nuevoParametroSugerencia = document.getElementById('nuevoParametroSugerencia');
    const btnGuardarModificacion = document.getElementById('btnGuardarModificacion');
    const btnCerrarModal = document.getElementById('btnCerrarModal');

    function renderizarSugerencias() {
        listaSugerencias.innerHTML = '';
        sugerenciasData.forEach(s => {
            const card = document.createElement('div');
            card.className = `sugerencia-card ${s.estado}`;

            let badgeTexto = 'Pendiente de decisión';
            if (s.estado === 'aceptada') badgeTexto = '✔ Sugerencia Aplicada';
            if (s.estado === 'rechazada') badgeTexto = '✖ Rechazada';

            card.innerHTML = `
                <div class="sugerencia-top">
                    <strong style="color: var(--azul);">⚠️ ${s.titulo}</strong>
                    <span class="badge-azul">${badgeTexto}</span>
                </div>
                <p style="font-size: 0.92rem;"><strong>Sugerencia automática:</strong> ${s.sugerencia}</p>
                <div class="sugerencia-acciones">
                    <button class="btn-azul" onclick="cambiarEstadoSugerencia(${s.id}, 'aceptada')">Aceptar</button>
                    <button class="btn-secundario" onclick="abrirModalModificar(${s.id})">Modificar</button>
                    <button class="btn-rechazar" onclick="cambiarEstadoSugerencia(${s.id}, 'rechazada')">Rechazar</button>
                </div>
            `;
            listaSugerencias.appendChild(card);
        });
    }

    window.cambiarEstadoSugerencia = (id, nuevoEstado) => {
        sugerenciasData = sugerenciasData.map(s => s.id === id ? { ...s, estado: nuevoEstado } : s);
        renderizarSugerencias();
    };

    window.abrirModalModificar = (id) => {
        const sug = sugerenciasData.find(s => s.id === id);
        if (!sug) return;
        sugerenciaEditandoId = id;
        modalTextoOriginal.textContent = `Alerta: ${sug.titulo}`;
        modalModificar.classList.remove('oculto');
    };

    btnGuardarModificacion.addEventListener('click', () => {
        if (sugerenciaEditandoId !== null) {
            const ajuste = nuevoParametroSugerencia.value;
            sugerenciasData = sugerenciasData.map(s => 
                s.id === sugerenciaEditandoId 
                    ? { ...s, sugerencia: `${ajuste} (Modificado por usuario)`, estado: 'aceptada' } 
                    : s
            );
            renderizarSugerencias();
        }
        modalModificar.classList.add('oculto');
    });

    btnCerrarModal.addEventListener('click', () => {
        modalModificar.classList.add('oculto');
    });

    btnGenerarSugerencia.addEventListener('click', () => {
        const nuevoId = Date.now();
        sugerenciasData.unshift({
            id: nuevoId,
            titulo: 'Congestión repentina detectada en Óvalo Central (+9 min)',
            sugerencia: 'Adelantar salida 5 minutos y tomar Corredor Expreso.',
            estado: 'pendiente'
        });
        renderizarSugerencias();
    });

    // Inicializar vistas
    renderizarTransportes();
    renderizarEntorno(false);
    renderizarRutas();
    renderizarSugerencias();
});
