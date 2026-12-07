import { api } from '@/lib/api-client';
import type { MuscleGroupResponse } from '../types/muscle-group/muscle-group-response';

export default async function getMuscleGroup() {
	return await api.get<MuscleGroupResponse[]>('/muscle-group');
}
