import { api } from '@/lib/api-client';
import type { EquipmentResponse } from '../types/equipment/equipment-response';

export default async function getEquipments() {
	return await api.get<EquipmentResponse[]>('/equipments');
}
