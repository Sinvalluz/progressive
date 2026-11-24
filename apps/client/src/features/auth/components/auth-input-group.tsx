import { useState } from 'react';
import { type Control, Controller, type FieldValues, type Path } from 'react-hook-form';
import { EyeIcon } from '@/components/ui/eye';
import { EyeOffIcon } from '@/components/ui/eye-off';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { cn } from '@/lib/utils';

type AuthInputGroupProps<T extends FieldValues> = {
	name: Path<T>;
	control: Control<T>;
	placeholder: string;
	type: React.HTMLInputTypeAttribute;
	label: string;
	maxLength: number;
};

export default function AuthInputGroup<T extends FieldValues>(props: AuthInputGroupProps<T>) {
	const [showPassword, setShowPassword] = useState<boolean>(false);
	const isPassword = props.type === 'password';
	const inputType = isPassword && showPassword ? 'text' : props.type;
	const IconPassword = showPassword ? EyeIcon : EyeOffIcon;
	return (
		<Controller
			name={props.name}
			control={props.control}
			render={({ field, fieldState }) => (
				<Field
					data-invalid={fieldState.invalid}
					className=''
				>
					<FieldLabel
						className='text-foreground'
						htmlFor={field.name}
					>
						{props.label}
					</FieldLabel>
					<InputGroup className='h-11.5 px-1'>
						<InputGroupInput
							{...field}
							id={field.name}
							aria-invalid={fieldState.invalid}
							type={inputType}
							maxLength={props.maxLength}
							autoComplete='on'
							placeholder={props.placeholder}
							className={cn(isPassword ? 'rounded-l-md' : 'rounded-md')}
						/>
						{isPassword && (
							<InputGroupAddon align='inline-end'>
								<IconPassword
									className='cursor-pointer text-muted-foreground bg-transparent'
									size={20}
									onClick={() => setShowPassword(!showPassword)}
									onMouseDown={(e) => e.preventDefault()}
								/>
							</InputGroupAddon>
						)}
					</InputGroup>

					<div className='flex justify-between items-center'>
						<div>
							{fieldState.invalid && (
								<FieldError
									errors={[fieldState.error]}
									className='transition-all'
								/>
							)}
						</div>
						<span className='text-xs text-muted-foreground'>
							{field.value.length}/{props.maxLength}
						</span>
					</div>
				</Field>
			)}
		/>
	);
}
