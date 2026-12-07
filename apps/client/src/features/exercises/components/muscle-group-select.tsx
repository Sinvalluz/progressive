import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { Field, FieldLabel } from '@/components/ui/field';
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select';
import { cn } from '@/lib/utils';
import capitalizeWords from '@/utils/capitalize-words';
import getMuscleGroup from '../services/get-muscle-group';

export default function MuscleGroupSelect() {
	const { data: equipmentsResponse } = useQuery({
		queryKey: ['muscle-groups'],
		queryFn: getMuscleGroup,
	});

	const [value, setValue] = useState('');
	return (
		<Field>
			<FieldLabel
				htmlFor='exercise-type-select'
				className='w-auto'
			>
				Grupo(s) musculares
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
					Busque ou selecione os grupos
				</NativeSelectOption>
				{equipmentsResponse?.data.map((muscleGroup) => (
					<NativeSelectOption
						value={muscleGroup.id}
						key={muscleGroup.id}
						className='bg-popover text-foreground'
					>
						{capitalizeWords(muscleGroup.name)}
					</NativeSelectOption>
				))}
			</NativeSelect>
		</Field>
	);
}
