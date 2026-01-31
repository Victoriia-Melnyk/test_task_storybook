import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Input } from './Input';

const meta: Meta<typeof Input> = {
	title: 'Input/Input',
	component: Input,
	argTypes: {
		type: {
			control: 'radio',
			options: ['text', 'password', 'number'],
		},
		placeholder: {
			control: 'text',
		},
		clearable: {
			control: 'boolean',
		},
		onChange: {
			action: 'changed',
		},
	},
};

export default meta;
type Story = StoryObj<typeof Input>;

const Template = (args: React.ComponentProps<typeof Input>) => {
	const [value, setValue] = useState('');
	return <Input {...args} value={value} onChange={setValue} />;
};

export const Text: Story = {
	render: args => <Template {...args} />,
	args: {
		placeholder: 'Text input',
	},
};

export const Password: Story = {
	render: args => <Template {...args} />,
	args: {
		type: 'password',
		placeholder: 'Password',
	},
};

export const Number: Story = {
	render: args => <Template {...args} />,
	args: {
		type: 'number',
		placeholder: 'Number',
	},
};

export const Clearable: Story = {
	render: args => <Template {...args} />,
	args: {
		clearable: true,
		placeholder: 'Clearable input',
	},
};
