import { XIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import CreateExerciseForm from './create-exercise-form';

export default function CreateExerciseDialog() {
	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button>Open</Button>
			</DialogTrigger>

			<DialogContent
				className='p-0 gap-0'
				showCloseButton={false}
			>
				<DialogHeader className='flex items-center flex-row justify-between p-6'>
					<DialogTitle>Criar exercício personalizado</DialogTitle>
					<DialogClose asChild>
						<Button
							variant='ghost'
							className=''
							size='icon-sm'
						>
							<XIcon />
							<span className='sr-only'>Close</span>
						</Button>
					</DialogClose>
				</DialogHeader>

				<Separator />
				<CreateExerciseForm />
			</DialogContent>
		</Dialog>
	);
}
