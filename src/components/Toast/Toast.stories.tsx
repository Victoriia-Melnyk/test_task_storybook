import type { Meta, StoryObj } from '@storybook/react-vite';
import { Toast } from './Toast';

const meta: Meta<typeof Toast> = {
	title: 'Feedback/Toast',
	component: Toast,
	argTypes: {
		type: {
			control: 'radio',
			options: ['success', 'error', 'info', 'warning'],
		},
		message: { control: 'text' },
		subText: { control: 'text' },
		duration: { control: 'number' },
		closable: { control: 'boolean' },
	},
};

export default meta;
type Story = StoryObj<typeof Toast>;

export const Success: Story = {
	args: {
		type: 'success',
		message: 'Success message',
		subText: 'Everything went well.',
		duration: 3000,
		closable: true,
	},
};

export const Error: Story = {
	args: {
		type: 'error',
		message: 'Error message',
		subText: 'Something went wrong. Try again.',
		duration: 4000,
		closable: true,
	},
};

export const Info: Story = {
	args: {
		type: 'info',
		message: 'Info message',
		subText: 'New version is available.',
		duration: 2500,
		closable: true,
	},
};

export const Warning: Story = {
	args: {
		type: 'warning',
		message: 'Warning message',
		subText: 'We think you should check it.',
		duration: 0,
		closable: true,
	},
};
