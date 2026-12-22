import {beforeEach, expect, jest, test} from '@jest/globals';
import React, {act} from 'react';
import type {ReactNode} from 'react';
import * as Worklets from 'react-native-worklets';
import type {MarkdownRange} from '../commonTypes';

jest.mock('react-native-worklets', () => ({
  createSerializable: jest.fn((value: unknown) => value),
  createWorkletRuntime: jest.fn(() => ({})),
  scheduleOnRuntime: jest.fn((_runtime: unknown, worklet: () => void) => worklet()),
}));
jest.mock('../NativeLiveMarkdownModule', () => ({__esModule: true, default: {install: jest.fn()}}));
jest.mock('../MarkdownTextInputDecoratorViewNativeComponent', () => ({__esModule: true, default: () => null}));

// eslint-disable-next-line import/first
import MarkdownTextInput from '../MarkdownTextInput';

// The repo has no @types/react-dom, so the one function the tests need is typed here
// eslint-disable-next-line @typescript-eslint/no-var-requires, @typescript-eslint/no-require-imports
const {createRoot} = require('react-dom/client') as {createRoot: (container: Element) => {render: (node: ReactNode) => void}};

// React only warns about updates outside act() when it knows it runs in a test environment
(globalThis as {IS_REACT_ACT_ENVIRONMENT?: boolean}).IS_REACT_ACT_ENVIRONMENT = true;

type Parser = (text: string) => MarkdownRange[];

function createParser(hash: number, implementation: Parser = () => []) {
  return Object.assign(jest.fn(implementation), {__workletHash: hash});
}

function mount(parser: Parser) {
  act(() => {
    createRoot(document.createElement('div')).render(<MarkdownTextInput parser={parser} />);
  });
}

beforeEach(() => {
  global.jsi_setMarkdownRuntime = jest.fn();
  global.jsi_registerMarkdownWorklet = jest.fn(() => 1);
  global.jsi_unregisterMarkdownWorklet = jest.fn();
});

test('warms up a parser with non-empty text when its first input mounts', () => {
  const parser = createParser(1);
  mount(parser);
  expect(parser).toHaveBeenCalledTimes(1);
  expect(parser.mock.calls[0]?.[0]).not.toBe('');
});

test('does not warm up the same parser again', () => {
  mount(createParser(2));
  const sameWorklet = createParser(2);
  mount(sameWorklet);
  expect(sameWorklet).not.toHaveBeenCalled();
});

test('warms up a different parser', () => {
  mount(createParser(3));
  const other = createParser(4);
  mount(other);
  expect(other).toHaveBeenCalledTimes(1);
});

test('still mounts when the parser throws', () => {
  const parser = createParser(5, () => {
    throw new Error('parser failed');
  });
  expect(() => mount(parser)).not.toThrow();
});

test('keeps the objects captured by the parser on the markdown runtime', () => {
  const parser = createParser(6);
  mount(parser);
  expect(Worklets.createSerializable).toHaveBeenCalledWith(parser, true);
});
