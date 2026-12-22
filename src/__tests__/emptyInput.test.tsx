import {beforeEach, expect, jest, test} from '@jest/globals';
import {updateInputStructure} from '../web/utils/parserUtils';
import type {MarkdownRange} from '../commonTypes';
import type {MarkdownTextInputElement} from '../MarkdownTextInput.web';

const parser = jest.fn<(text: string) => MarkdownRange[]>();

beforeEach(() => {
  parser.mockReset();
  parser.mockReturnValue([]);
});

function createInput() {
  return document.createElement('div') as unknown as MarkdownTextInputElement;
}

test('does not call the parser for empty text', () => {
  updateInputStructure(parser, createInput(), '', null);
  expect(parser).not.toHaveBeenCalled();
});

test('clears the input when the text becomes empty', () => {
  const input = createInput();
  updateInputStructure(parser, input, 'hello', null);
  expect(input.innerHTML).toContain('hello');

  updateInputStructure(parser, input, '', null);
  expect(input.innerHTML).toBe('');
  expect(parser.mock.calls).toEqual([['hello']]);
});
