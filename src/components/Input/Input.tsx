import { useState, type FC } from 'react';
import styles from './Input.module.css';

export type InputProps = {
	value: string;
	onChange: (value: string) => void;
	type?: 'text' | 'password' | 'number';
	placeholder?: string;
	clearable?: boolean;
};

export const Input: FC<InputProps> = ({
	value,
	onChange,
	type = 'text',
	placeholder,
	clearable = false,
}: InputProps) => {
	const [isPasswordVisible, setIsPasswordVisible] = useState(false);

	const inputType = type === 'password' && isPasswordVisible ? 'text' : type;

	return (
		<div className={styles.wrapper}>
			<input
				type={inputType}
				value={value}
				placeholder={placeholder}
				onChange={e => onChange(e.target.value)}
				className={styles.input}
			/>
			{clearable && value && (
				<button
					type="button"
					className={styles.clearButton}
					onClick={() => onChange('')}
				>
					❌
				</button>
			)}
			{type === 'password' && (
				<button
					type="button"
					className={styles.eyeButton}
					onClick={() => setIsPasswordVisible(value => !value)}
				>
					👁
				</button>
			)}
		</div>
	);
};
