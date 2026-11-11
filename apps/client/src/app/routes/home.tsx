import HomeFooter from '@/features/home/components/footer';
import HomeHeader from '@/features/home/components/home-header';
import { HomeSidebar } from '@/features/home/components/home-sidebar';
import HomeMain from '@/features/home/components/main';

export default function HomeRoute() {
	return (
		<>
			<HomeSidebar />
			<div className='min-h-screen flex-1 min-w-0 relative space-y-16'>
				<HomeHeader />
				<HomeMain />
				<HomeFooter />
			</div>
		</>
	);
}
