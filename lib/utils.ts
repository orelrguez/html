export const formatDuration = (minutes: number): string => {
  if (minutes < 60) {
    return `${minutes} min`;
  }
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  
  if (remainingMinutes === 0) {
    return `${hours}h`;
  }
  
  return `${hours}h ${remainingMinutes}min`;
};

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS'
  }).format(price);
};

export const generateWhatsAppUrl = (service: any): string => {
  const phone = '5491167876971';
  const message = `Hola! Me interesa el servicio "${service.name}" (${formatPrice(service.price)} - ${formatDuration(service.duration)}). ¿Podrían darme más información y disponibilidad?`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
};
