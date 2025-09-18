import { v4 as uuidv4 } from 'uuid';

// generar id
export const generarId = () => {
  return uuidv4();
};

// formatear fecha (timestamp)
export const formatearFecha = (fecha) => {
  const fechaObj = new Date(Number(fecha));
  return fechaObj.toLocaleDateString();
};

// formatear cantidad a moneda simple
export const formatearCantidad = (cantidad) => {
  // asume número
  return Number(cantidad).toLocaleString('es-PE', { style: 'currency', currency: 'PEN' });
};

export default {
  generarId,
  formatearFecha,
  formatearCantidad
};
