import { useState } from 'react';
import cn from 'classnames';
import styles from './SidebarMenu.module.css';

export type MenuItem = {
	id: string;
	label: string;
	children?: MenuItem[];
};

type MenuItemProps = {
	item: MenuItem;
	level: number;
	expandedIds: string[];
	onToggle: (id: string) => void;
};

export type SidebarMenuProps = {
	open: boolean;
	title?: string;
	items: MenuItem[];
	onClose: () => void;
};

export const SidebarMenu = ({
	open,
	title = 'Menu',
	items,
	onClose,
}: SidebarMenuProps) => {
	const [expandedIds, setExpandedIds] = useState<string[]>([]);

	const toggle = (id: string) => {
		setExpandedIds(prev =>
			prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id],
		);
	};

	return (
		<div className={cn(styles.root, open && styles.rootOpen)}>
			<div className={styles.backdrop} onClick={onClose} aria-hidden="true" />

			<aside
				className={cn(
					styles.panel,
					open ? styles.panelOpen : styles.panelClosed,
				)}
			>
				<header className={styles.header}>
					<h2 className={styles.title}>{title}</h2>
					<button
						type="button"
						className={styles.closeButton}
						onClick={onClose}
					>
						✖️
					</button>
				</header>

				<nav className={styles.nav}>
					<ul className={styles.list}>
						{items.map(item => (
							<MenuItem
								key={item.id}
								item={item}
								level={0}
								expandedIds={expandedIds}
								onToggle={toggle}
							/>
						))}
					</ul>
				</nav>
			</aside>
		</div>
	);
};

const MenuItem = ({ item, level, expandedIds, onToggle }: MenuItemProps) => {
	const hasChildren = Boolean(item.children?.length);
	const isExpanded = expandedIds.includes(item.id);

	return (
		<li className={styles.item}>
			<button
				type="button"
				className={cn(styles.itemButton, styles[`level${level}`])}
				onClick={() => {
					if (hasChildren) onToggle(item.id);
				}}
			>
				<span>{item.label}</span>
				{hasChildren && (
					<span
						className={cn(styles.chevron, isExpanded && styles.chevronOpen)}
					>
						▸
					</span>
				)}
			</button>

			{hasChildren && isExpanded && (
				<ul className={styles.subList}>
					{item.children!.map(child => (
						<MenuItem
							key={child.id}
							item={child}
							level={level + 1}
							expandedIds={expandedIds}
							onToggle={onToggle}
						/>
					))}
				</ul>
			)}
		</li>
	);
};
