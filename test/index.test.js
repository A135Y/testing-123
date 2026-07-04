const { main } = require('../src/index');

describe('sameorder', () => {
  it('exports a main function', () => {
    expect(typeof main).toBe('function');
  });

  it('runs without throwing', () => {
    expect(() => main()).not.toThrow();
  });
});
