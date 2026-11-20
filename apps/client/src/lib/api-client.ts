import Axios from 'axios';
import { env } from '@/config/env';

const api = Axios.create({
	baseURL: env.API_URL,
	withCredentials: true,
});

let refreshPromise: Promise<unknown> | null = null;

api.interceptors.response.use(
	(response) => {
		return response;
	},
	async (error) => {
		const config = error.config;

		if (
			error.response?.status === 401 &&
			error.response?.data.error.code === 'UNAUTHORIZED' &&
			config?.url !== '/auth/refresh' &&
			!config?._retry
		) {
			config._retry = true;

			try {
				if (!refreshPromise) {
					refreshPromise = api.get('/auth/refresh');
				}

				await refreshPromise;

				return api(config);
			} catch (error) {
				return Promise.reject(error);
			} finally {
				refreshPromise = null;
			}
		}

		return Promise.reject(error);
	},
);

export { api };
