import { Toaster } from '@/components/ui/sonner';
import AppProviders from '@/providers';
import { AppRouter } from './router';

export default function App() {
	return (
		<AppProviders>
			<AppRouter />
			<Toaster />
		</AppProviders>
	);
}
