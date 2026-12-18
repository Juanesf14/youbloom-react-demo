const KENYA_PHONE_REGEX = /^\+254\d{9}$/;

export function validatePhone(value) {
    const phone = value.trim();
    if (!phone) return 'Phone number is required';
    if (!phone.startsWith('+254')) {
        return 'Phone number must start with country code +254';
    }
    if (!KENYA_PHONE_REGEX.test(phone)) {
        return 'Phone number must have 9 digits after +254';
    }
    return null;
}