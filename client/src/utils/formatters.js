import { format, parseISO, isToday, isYesterday, isThisWeek, isThisMonth } from 'date-fns';

// Format currency with proper locale and symbol
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

// Format date to readable format
export const formatDate = (dateString) => {
  if (!dateString) return '';

  try {
    const date = typeof dateString === 'string' ? parseISO(dateString) : dateString;
    return format(date, 'MMM dd, yyyy');
  } catch (error) {
    return dateString;
  }
};

// Format date to short format
export const formatDateShort = (dateString) => {
  if (!dateString) return '';

  try {
    const date = typeof dateString === 'string' ? parseISO(dateString) : dateString;
    return format(date, 'MM/dd/yyyy');
  } catch (error) {
    return dateString;
  }
};

// Format date with relative labels (Today, Yesterday, etc.)
export const formatDateRelative = (dateString) => {
  if (!dateString) return '';

  try {
    const date = typeof dateString === 'string' ? parseISO(dateString) : dateString;

    if (isToday(date)) {
      return 'Today';
    } else if (isYesterday(date)) {
      return 'Yesterday';
    } else if (isThisWeek(date)) {
      return format(date, 'EEEE'); // Day name
    } else if (isThisMonth(date)) {
      return format(date, 'MMM dd');
    } else {
      return format(date, 'MMM dd, yyyy');
    }
  } catch (error) {
    return dateString;
  }
};

// Format date for input field (YYYY-MM-DD)
export const formatDateForInput = (date) => {
  if (!date) return '';

  try {
    const d = date instanceof Date ? date : parseISO(date);
    return format(d, 'yyyy-MM-dd');
  } catch (error) {
    return '';
  }
};

// Get today's date in YYYY-MM-DD format
export const getTodayDate = () => {
  return format(new Date(), 'yyyy-MM-dd');
};

// Format percentage
export const formatPercentage = (value, decimals = 1) => {
  return `${value.toFixed(decimals)}%`;
};

// Format number with commas
export const formatNumber = (value) => {
  return new Intl.NumberFormat('en-US').format(value);
};
