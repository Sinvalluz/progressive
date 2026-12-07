import { Button } from '@/components/ui/button';
import { DialogClose } from '@/components/ui/dialog';
import EquipmentSelect from './equipment-select';
import ExerciseImageInput from './exercise-image-input';
import ExerciseNameInputGroup from './exercise-name-input-group';
import ExerciseTypeSelect from './exercise-type-select';
import MuscleGroupSelect from './muscle-group-select';

export default function CreateExerciseForm() {
	return (
		<form className='flex flex-col gap-3.5 p-6'>
			<ExerciseImageInput />
			<ExerciseNameInputGroup />
			<ExerciseTypeSelect />
			<EquipmentSelect />
			<MuscleGroupSelect />
			<div className='flex justify-end gap-4'>
				<DialogClose asChild>
					<Button
						type='button'
						variant={'secondary'}
						size={'sm'}
					>
						Cancelar
					</Button>
				</DialogClose>

				<Button
					type='submit'
					variant={'default'}
					size={'sm'}
				>
					Salvar Exercício
				</Button>
			</div>
		</form>
	);
}
