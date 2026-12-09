import {expect} from '@jest/globals';
import React, {act} from 'react';
import type {ReactNode} from 'react';
import MarkdownTextInput from '../MarkdownTextInput.web';
import parseExpensiMark from '../parseExpensiMark';
import type * as StyleUtils from '../styleUtils';

type Root = {render: (node: ReactNode) => void; unmount: () => void};

// The repo has no @types/react-dom, so the one function the tests need is typed here
// eslint-disable-next-line @typescript-eslint/no-var-requires, @typescript-eslint/no-require-imports
const {createRoot} = require('react-dom/client') as {createRoot: (container: Element) => Root};

jest.mock('../web/MarkdownTextInput.css', () => ({}));

// The real module needs react-native-web's style compiler, which Jest can't load here. These tests only look at class names.
jest.mock('../web/utils/webStyleUtils', () => {
  const {mergeMarkdownStyleWithDefault} = jest.requireActual<typeof StyleUtils>('../styleUtils');
  let id = 0;
  return {
    parseToReactDOMStyle: () => ({}),
    processMarkdownStyle: mergeMarkdownStyleWithDefault,
    idGenerator: {
      next: () => {
        id += 1;
        return {value: `${id}`, done: false};
      },
    },
  };
});

// React only warns about updates outside act() when it knows it runs in a test environment
(globalThis as {IS_REACT_ACT_ENVIRONMENT?: boolean}).IS_REACT_ACT_ENVIRONMENT = true;

function renderInput(className?: string) {
  const container = document.createElement('div');
  document.body.appendChild(container);
  let root: Root | undefined;
  act(() => {
    root = createRoot(container);
    root.render(
      <MarkdownTextInput
        value="Hello *world*"
        parser={parseExpensiMark}
        className={className}
      />,
    );
  });
  const input = container.querySelector('[contenteditable]');
  act(() => root?.unmount());
  container.remove();
  return input;
}

describe('MarkdownTextInput className on web', () => {
  it('adds the given class names to the editable element after its own class', () => {
    const input = renderInput('fs-unmask custom-class');

    expect(input?.className).toBe('react-native-live-markdown-input-singleline fs-unmask custom-class');
  });

  it('keeps only its own class when no class names are given', () => {
    const input = renderInput();

    expect(input?.className).toBe('react-native-live-markdown-input-singleline');
  });
});
