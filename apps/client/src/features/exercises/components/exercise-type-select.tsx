import { useState } from 'react';
import { Field, FieldLabel } from '@/components/ui/field';
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select';
import { cn } from '@/lib/utils';

const EXERCISES_TYPES = [
	{
		option: 'Peso e repetições',
		value: 'WEIGHT_AND_REPS',
	},
	{
		option: 'Apenas repetições',
		value: 'REPS_ONLY',
	},
	{
		option: 'peso corporal com carga',
		value: 'BODYWEIGHT_WITH_WEIGHT',
	},
	{
		option: 'peso corporal assistido',
		value: 'ASSISTED_BODYWEIGHT',
	},
	{
		option: 'Duração',
		value: 'DURATION',
	},
	{
		option: 'Peso e duração',
		value: 'WEIGHT_AND_DURATION',
	},
	{
		option: 'Distancia e duração',
		value: 'DISTANCE_AND_DURATION',
	},
	{
		option: 'Peso e distância',
		value: 'WEIGHT_AND_DISTANCE',
	},
];

export default function ExerciseTypeSelect() {
	const [value, setValue] = useState('');
	return (
		<Field>
			<FieldLabel
				htmlFor='exercise-type-select'
				className='w-auto'
			>
				Tipo de exercício
			</FieldLabel>
			<NativeSelect
				value={value}
				onChange={(event) => setValue(event.target.value)}
				className={cn(value !== '' ? 'text-foreground' : 'text-muted-foreground')}
				id='exercise-type-select'
			>
				<NativeSelectOption
					value={''}
					className='bg-popover text-foreground'
				>
					Busque ou selecione o tipo
				</NativeSelectOption>
				{EXERCISES_TYPES.map((exerciseType) => (
					<NativeSelectOption
						value={exerciseType.value}
						key={exerciseType.option}
						className='bg-popover text-foreground'
					>
						{exerciseType.option}
					</NativeSelectOption>
				))}
			</NativeSelect>
		</Field>
	);
}
