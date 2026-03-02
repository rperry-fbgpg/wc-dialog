import type { Preview } from '@storybook/web-components-vite';

const preview: Preview = {
  parameters: {
    layout: 'centered',
    docs: {
      story: {
        inline: false,
        iframeHeight: '400px',
      },
    },
  },
};

export default preview;
