import type { Meta, StoryObj } from '@storybook/vue3-vite';
import Badge from './Badge.vue';

const meta = { component: Badge, args: { text: 'New' } } satisfies Meta<typeof Badge>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
