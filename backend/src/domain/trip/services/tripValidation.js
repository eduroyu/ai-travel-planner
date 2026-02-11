const VALID_STATUS = new Set(['draft', 'confirmed']);

const normalizeText = value => String(value || '').trim();

const parseDateInput = value => {
  const date = new Date(String(value || ''));
  if (Number.isNaN(date.getTime())) return null;
  return date;
};

const ensureValidTripCreation = ({ destination, summary, startDate, endDate, status }) => {
  const cleanDestination = normalizeText(destination);
  const cleanSummary = normalizeText(summary);
  const parsedStartDate = parseDateInput(startDate);
  const parsedEndDate = parseDateInput(endDate);
  const cleanStatus = normalizeText(status || 'draft').toLowerCase();

  if (!cleanDestination || cleanDestination.length < 2) {
    const error = new Error('Destino inválido.');
    error.statusCode = 400;
    throw error;
  }

  if (!cleanSummary || cleanSummary.length < 10) {
    const error = new Error('Resumen inválido.');
    error.statusCode = 400;
    throw error;
  }

  if (!parsedStartDate || !parsedEndDate) {
    const error = new Error('Fechas inválidas.');
    error.statusCode = 400;
    throw error;
  }

  if (parsedEndDate.getTime() < parsedStartDate.getTime()) {
    const error = new Error('La fecha final debe ser mayor o igual a la fecha inicial.');
    error.statusCode = 400;
    throw error;
  }

  if (!VALID_STATUS.has(cleanStatus)) {
    const error = new Error('Estado inválido.');
    error.statusCode = 400;
    throw error;
  }

  return {
    cleanDestination,
    cleanSummary,
    parsedStartDate,
    parsedEndDate,
    cleanStatus
  };
};

module.exports = { ensureValidTripCreation };
