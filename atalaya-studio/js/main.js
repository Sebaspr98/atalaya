// Estructura básica de JavaScript para capturar acciones de la página
import { formatearNombre } from './utils.js';
console.log(formatearNombre(' atalaya studio ')); // "ATALAYA STUDIO"
// Lectura de datos
import {renderizarTestimonios, validarFormulario} from './ui.js';
import { obtenerUsuarios } from './api.js';
import { renderGaleria } from './gallery.js';
import { crearCard } from './card.js';
const seccion = document.getElementById('servicios');
const card = crearCard('Diseño Web', 'Desarrollo de interfaces modernas.');
seccion.appendChild(card);
const formulario = document.getElementById('contact-form');
const contenedorTestimonios = document.getElementById('contenedor-testimonios');
const usuarios = await obtenerUsuarios();
if (usuarios) {
    renderizarTestimonios(usuarios, contenedorTestimonios);
}