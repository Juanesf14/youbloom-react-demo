import { validatePhone } from './validators';

describe('validatePhone', () => {
    test('requires a value', () => {
        expect(validatePhone('   ')).toBe('Phone number is required');
    });

    test('requires the +254 country code', () => {
        expect(validatePhone('0712345678')).toBe(
            'Phone number must start with country code +254'
        );
    });

    test('requires 9 digits after the country code', () => {
        expect(validatePhone('+25471234')).toBe('Phone number must have 9 digits after +254');
    });

    test('accepts a valid Kenyan number', () => {
        expect(validatePhone('+254712345678')).toBeNull();
    });
});