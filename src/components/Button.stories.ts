import type { Meta, StoryObj } from '@storybook/vue3-vite';
import Button from './Button.vue';

const meta = { component: Button, args: { label: 'Click' } } satisfies Meta<typeof Button>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
