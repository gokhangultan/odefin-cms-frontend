export const formatPhone = (value) => {
    // Sadece rakamları al
    let digits = value.replace(/\D/g, '').slice(0, 10);
    if (!digits) return '';
    let formatted = '';
    if (digits.length < 4) {
        formatted = `(${digits}`;
    } else if (digits.length < 7) {
        formatted = `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
    } else if (digits.length < 9) {
        formatted = `(${digits.slice(0, 3)}) ${digits.slice(3, 6)} ${digits.slice(6)}`;
    } else {
        formatted = `(${digits.slice(0, 3)}) ${digits.slice(3, 6)} ${digits.slice(6, 8)} ${digits.slice(8)}`;
    }
    return formatted;
};