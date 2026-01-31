import type { Meta, StoryObj } from '@storybook/react-vite';
import { SidebarMenu, type MenuItem } from './SidebarMenu';

const meta: Meta<typeof SidebarMenu> = {
	title: 'Navigation/SidebarMenu',
	component: SidebarMenu,
	argTypes: {
		open: { control: 'boolean' },
		title: { control: 'text' },
		onClose: { action: 'close' },
	},
};

export default meta;
type Story = StoryObj<typeof SidebarMenu>;

const oneLevelItems: MenuItem[] = [
	{ id: 'home', label: 'Home' },
	{ id: 'profile', label: 'Profile' },
	{ id: 'settings', label: 'Settings' },
	{ id: 'help', label: 'Help' },
];

const twoLevelItems: MenuItem[] = [
	{ id: 'dashboard', label: 'Dashboard' },
	{
		id: 'products',
		label: 'Products',
		children: [
			{ id: 'products-all', label: 'All products' },
			{ id: 'products-new', label: 'New product' },
		],
	},
	{
		id: 'account',
		label: 'Account',
		children: [
			{
				id: 'account-security',
				label: 'Security',
				children: [
					{ id: 'account-security-password', label: 'Change password' },
					{ id: 'account-security-sessions', label: 'Active sessions' },
				],
			},
			{ id: 'account-billing', label: 'Billing' },
		],
	},
];

export const OneLevelOpened: Story = {
	args: {
		open: true,
		items: oneLevelItems,
	},
};

export const OneLevelClosed: Story = {
	args: {
		open: false,
		items: oneLevelItems,
	},
};

export const TwoLevelOpened: Story = {
	args: {
		open: true,
		items: twoLevelItems,
	},
};

export const TwoLevelClosed: Story = {
	args: {
		open: false,
		items: twoLevelItems,
	},
};
