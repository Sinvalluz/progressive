import { Field, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';

export default function ExerciseNameInputGroup() {
	return (
		<Field>
			<FieldLabel htmlFor='exercise-name-input'>Nome do exercício</FieldLabel>
			<Input
				id='exercise-name-input'
				type='text'
				placeholder='Ex.: Supino reto'
				className='px-4 py-2'
			/>
		</Field>
	);
}
