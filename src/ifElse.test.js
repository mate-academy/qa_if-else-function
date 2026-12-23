'use strict';

describe('ifElse', () => {
  const { ifElse } = require('./ifElse');

  it('should be a function', () => {
    expect(ifElse).toBeInstanceOf(Function);
  });

  it('should return undefined', () => {
    const result = ifElse(
      () => true,
      () => {},
      () => {},
    );

    expect(result).toBeUndefined();
  });

  it('should call the first function when the condition is true', () => {
    const firstFunction = jest.fn();
    const secondFunction = jest.fn();

    ifElse(() => true, firstFunction, secondFunction);

    expect(firstFunction).toHaveBeenCalledTimes(1);
    expect(secondFunction).not.toHaveBeenCalled();
  });

  it('should call the second function when the condition is false', () => {
    const firstFunction = jest.fn();
    const secondFunction = jest.fn();

    ifElse(() => false, firstFunction, secondFunction);

    expect(secondFunction).toHaveBeenCalledTimes(1);
    expect(firstFunction).not.toHaveBeenCalled();
  });

  it(
    'should call the second function' +
      'when the condition returns a truthy value other than true',
    () => {
      const firstFunction = jest.fn();
      const secondFunction = jest.fn();

      ifElse(() => 1, firstFunction, secondFunction);

      expect(firstFunction).not.toHaveBeenCalled();
      expect(secondFunction).toHaveBeenCalledTimes(1);
    },
  );
});
