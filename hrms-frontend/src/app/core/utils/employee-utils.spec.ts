import { TestBed } from '@angular/core/testing';
import { formatLocalDate, getInitials, parseLocalDate } from './employee-utils';

describe('employee-utils', () => {
  afterEach(() => {
    TestBed.resetTestingModule();
  });

  describe('getInitials', () => {
    it('should return initials from first name and last name', () => {
      expect(getInitials('John', 'Doe')).toBe('JD');
      expect(getInitials('john', 'doe')).toBe('JD');
    });

    it('should return initial from first name only if last name is missing', () => {
      expect(getInitials('John', '')).toBe('J');
      expect(getInitials('', 'Doe')).toBe('D');
    });

    it('should fall back to username initial if names are missing', () => {
      expect(getInitials('', '', 'admin')).toBe('A');
    });

    it('should return "?" if all names and username are missing', () => {
      expect(getInitials()).toBe('?');
      expect(getInitials('', '', '')).toBe('?');
    });
  });

  describe('local date helpers', () => {
    it('should format local Date as YYYY-MM-DD without UTC off-by-one shift', () => {
      const localMidnight = new Date(2000, 4, 1, 0, 0, 0);
      expect(formatLocalDate(localMidnight)).toBe('2000-05-01');
    });

    it('should parse YYYY-MM-DD into matching local calendar date', () => {
      const parsed = parseLocalDate('2000-05-01');
      expect(parsed).not.toBeNull();
      expect(parsed!.getFullYear()).toBe(2000);
      expect(parsed!.getMonth()).toBe(4);
      expect(parsed!.getDate()).toBe(1);
    });

    it('should return null for empty or invalid input', () => {
      expect(parseLocalDate(null)).toBeNull();
      expect(parseLocalDate('')).toBeNull();
      expect(parseLocalDate('not-a-date')).toBeNull();
    });
  });
});
