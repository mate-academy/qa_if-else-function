'use strict';

const { ifElse } = require('./ifElse');

describe('ifElse', () => {
  let first;
  let second;

  beforeEach(() => {
    first = jest.fn();
    second = jest.fn();
  });

  it('should call `condition` once', () => {
    const condition = jest.fn(() => true);

    ifElse(condition, first, second);

    expect(condition).toHaveBeenCalledTimes(1);
  });

  it('should call `condition` with no arguments', () => {
    const condition = jest.fn(() => true);

    ifElse(condition, first, second);

    expect(condition).toHaveBeenCalledWith();
  });

  it('should call `first` when `condition` returns true', () => {
    const condition = jest.fn(() => true);

    ifElse(condition, first, second);

    expect(first).toHaveBeenCalledTimes(1);
  });

  it('should not call `second` when `condition` returns true', () => {
    const condition = jest.fn(() => true);

    ifElse(condition, first, second);

    expect(second).not.toHaveBeenCalled();
  });

  it('should call `first` with no arguments', () => {
    const condition = jest.fn(() => true);

    ifElse(condition, first, second);

    expect(first).toHaveBeenCalledWith();
  });

  it('should call `second` when `condition` returns false', () => {
    const condition = jest.fn(() => false);

    ifElse(condition, first, second);

    expect(second).toHaveBeenCalledTimes(1);
  });

  it('should not call `first` when `condition` returns false', () => {
    const condition = jest.fn(() => false);

    ifElse(condition, first, second);

    expect(first).not.toHaveBeenCalled();
  });

  it('should call `second` with no arguments', () => {
    const condition = jest.fn(() => false);

    ifElse(condition, first, second);

    expect(second).toHaveBeenCalledWith();
  });

  it('should run `second` when `condition` returns a truthy value that is not `true`', () => {
    const condition = jest.fn(() => 1);

    ifElse(condition, first, second);

    expect(second).toHaveBeenCalledTimes(1);
    expect(first).not.toHaveBeenCalled();
  });
});
