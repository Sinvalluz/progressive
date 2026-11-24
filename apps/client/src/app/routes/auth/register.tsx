import Logo from '@/components/ui/logo';
import { ScrollArea } from '@/components/ui/scroll-area';
import AuthHeader from '@/features/auth/components/auth-header';
import RegisterMain from '@/features/auth/register/components/main';

export default function RegisterRouter() {
	return (
		<div className='min-h-dvh flex p-4 justify-center w-full items-baseline sm:items-center gap-4'>
			<section className='hidden lg:flex justify-center items-center flex-1 h-full'>
				<Logo className='w-45.75 h-31.5 block' />
			</section>
			<div className='flex-1 overflow-y-auto flex items-center justify-center'>
				<ScrollArea>
					<div className='animate-up lg:max-w-110 px-0 lg:px-16 xl:px-32 h-full box-content'>
						<AuthHeader />
						<RegisterMain />
					</div>
				</ScrollArea>
			</div>
		</div>
	);
}
