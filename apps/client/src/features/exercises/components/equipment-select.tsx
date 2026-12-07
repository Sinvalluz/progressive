import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { Field, FieldLabel } from '@/components/ui/field';
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select';
import { cn } from '@/lib/utils';
import capitalizeWords from '@/utils/capitalize-words';
import getEquipments from '../services/get-equipments';

export default function EquipmentSelect() {
	const { data: equipmentsResponse } = useQuery({
		queryKey: ['equipments'],
		queryFn: getEquipments,
	});

	const [value, setValue] = useState('');

	return (
		<Field>
			<FieldLabel
				htmlFor='exercise-type-select'
				className='w-auto'
			>
				Equipamento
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
					Busque ou selecione o equipamento
				</NativeSelectOption>
				{equipmentsResponse?.data.map((equipment) => (
					<NativeSelectOption
						value={equipment.id}
						key={equipment.id}
						className='bg-popover text-foreground'
					>
						{capitalizeWords(equipment.name)}
					</NativeSelectOption>
				))}
			</NativeSelect>
		</Field>
	);
}
