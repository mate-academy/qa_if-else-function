'use strict';

describe('ifElse', () => {
  const { ifElse } = require('./ifElse');

  it('should be declared', () => {
    expect(ifElse).toBeInstanceOf(Function);
  });

  it('should call condition with no arguments', () => {
    const condition = jest.fn(() => true);
    const first = jest.fn();
    const second = jest.fn();

    ifElse(condition, first, second);

    expect(condition).toHaveBeenCalledTimes(1);
    expect(condition).toHaveBeenCalledWith();
  });

  it(
    'should call first callback and not second when condition' +
      ' returns true',
    () => {
      const condition = jest.fn(() => true);
      const first = jest.fn();
      const second = jest.fn();

      ifElse(condition, first, second);

      expect(first).toHaveBeenCalledTimes(1);
      expect(first).toHaveBeenCalledWith();
      expect(second).not.toHaveBeenCalled();
    },
  );

  it(
    'should call second callback and not first when condition' +
      ' returns false',
    () => {
      const condition = jest.fn(() => false);
      const first = jest.fn();
      const second = jest.fn();

      ifElse(condition, first, second);

      expect(second).toHaveBeenCalledTimes(1);
      expect(second).toHaveBeenCalledWith();
      expect(first).not.toHaveBeenCalled();
    },
  );

  it('should return undefined', () => {
    const result = ifElse(
      () => true,
      () => 'first',
      () => 'second',
    );

    expect(result).toBeUndefined();
  });
});
