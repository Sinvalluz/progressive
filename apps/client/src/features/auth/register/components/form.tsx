import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { paths } from '@/config/path';
import type { ResponseError } from '@/types/response-error';
import HookFormController from '../../components/auth-input-group';
import { registerRequest } from '../services/register-request';
import { type RegisterFormData, RegisterFormSchema } from '../types/register-form';

export default function RegisterForm() {
	const form = useForm<RegisterFormData>({
		resolver: zodResolver(RegisterFormSchema),
		defaultValues: {
			name: '',
			email: '',
			password: '',
			confirmPassword: '',
		},
	});

	const navigate = useNavigate();

	const registering = useMutation({
		mutationFn: registerRequest,
		onSuccess: () => {
			navigate(paths.dashboard.getHref());
		},
		onError: (error: AxiosError<ResponseError>) => {
			console.error(error);
			toast.error(
				error.response
					? error.response?.data.error.message
					: 'Erro ao tentar fazer o cadastro. Tente novamente mais tarde.',
				{
					position: 'bottom-right',
				},
			);
		},
	});

	function onSubmit(data: RegisterFormData) {
		registering.mutate(data);
		form.reset();
	}
	return (
		<form
			onSubmit={form.handleSubmit(onSubmit)}
			className='space-y-1 w-full '
		>
			<HookFormController
				label='Nome de usuário'
				name='name'
				control={form.control}
				placeholder='Seu nome'
				type='text'
				maxLength={50}
			/>
			<HookFormController
				label='Email'
				name='email'
				control={form.control}
				placeholder='email@exemplo.com'
				type='email'
				maxLength={100}
			/>
			<HookFormController
				label='Senha'
				name='password'
				control={form.control}
				placeholder='••••••••'
				type='password'
				maxLength={100}
			/>
			<HookFormController
				label='Confirmação de senha'
				name='confirmPassword'
				control={form.control}
				placeholder='••••••••'
				type='password'
				maxLength={100}
			/>

			<Button
				type='submit'
				className='w-full p-4 h-auto font-bold cursor-pointer mt-2'
			>
				{registering.isPending ? <Spinner /> : 'Criar conta'}
			</Button>
		</form>
	);
}
