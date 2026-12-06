import { describe, expect, it } from 'vitest';
import { nearNumbers, nearSayings, pickNumber, thaiNumber } from './thaiNumbers';

describe('Thai numbers', () => {
  it('says 1 at the end as èt, 20 as yîi-sìp, and builds big numbers place by place', () => {
    expect(thaiNumber(11)).toMatchObject({ th: 'สิบเอ็ด', tr: 'sìp-èt' });
    expect(thaiNumber(21)).toMatchObject({ th: 'ยี่สิบเอ็ด', tr: 'yîi-sìp-èt' });
    expect(thaiNumber(1)).toMatchObject({ th: 'หนึ่ง' });
    expect(thaiNumber(101).th).toBe('หนึ่งร้อยเอ็ด');
    expect(thaiNumber(1231)).toMatchObject({ th: 'หนึ่งพันสองร้อยสามสิบเอ็ด', tr: 'nùeng-phan sǎwng-ráwy sǎam-sìp-èt' });
    expect(thaiNumber(1175).th).toBe('หนึ่งพันหนึ่งร้อยเจ็ดสิบห้า');
    expect(thaiNumber(20021).th).toBe('สองหมื่นยี่สิบเอ็ด');
  });
  it('offers wrong choices that differ from the answer and break a real rule', () => {
    for (const n of [11, 21, 25, 121, 1231, 5000]) {
      const wrong = nearSayings(n);
      expect(wrong).toHaveLength(3);
      expect(wrong).not.toContain(thaiNumber(n).tr);
    }
    expect(nearSayings(21)).toContain('yîi-sìp-nùeng');
    expect(nearNumbers(1231)).not.toContain(1231);
  });
  it('keeps every picked number inside its level', () => {
    const bounds = [[11, 99], [11, 999], [11, 9999], [11, 99999]];
    for (let lvl = 0; lvl < 4; lvl++) for (let i = 0; i < 300; i++) {
      const n = pickNumber(lvl);
      expect(n).toBeGreaterThanOrEqual(bounds[lvl][0]);
      expect(n).toBeLessThanOrEqual(bounds[lvl][1]);
    }
  });
});
