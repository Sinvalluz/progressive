import { ImageUp, XIcon } from 'lucide-react';
import { useRef, useState } from 'react';
import Cropper, { type Point } from 'react-easy-crop';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export default function ExerciseImageInput() {
	const inputRef = useRef<HTMLInputElement>(null);
	const [image, setImage] = useState<string | null>(null);
	const [crop, setCrop] = useState<Point>({ x: 0, y: 0 });
	const [zoom, setZoom] = useState(1);

	function handleImageChange(event: React.ChangeEvent<HTMLInputElement>) {
		const file = event.target.files?.[0];

		if (!file) return;

		setImage(URL.createObjectURL(file));
	}

	function handleButtonToFindImage() {
		inputRef.current?.click();
	}
	return (
		<div
			className={cn(
				'group border flex flex-col gap-2.5 p-4 items-center justify-center rounded-lg text-center h-60 relative',
			)}
		>
			{image ? (
				<>
					<Button
						variant='ghost'
						className='absolute top-4 right-4 group-hover:bg-muted group-hover:text-foreground dark:group-hover:bg-muted/50 opacity-0 group-hover:opacity-100 z-40 cursor-pointer'
						size='icon-sm'
						onClick={() => setImage(null)}
					>
						<XIcon />
					</Button>

					<Cropper
						image={image}
						crop={crop}
						zoom={zoom}
						aspect={1}
						cropShape='round'
						showGrid={false}
						onCropChange={setCrop}
						onZoomChange={setZoom}
						classes={{
							containerClassName: 'rounded-lg',
						}}
					/>
				</>
			) : (
				<>
					<ImageUp />
					<p className='text-sm'>Escolha um arquivo ou arraste e solte-o aqui.</p>
					<span className='text-muted-foreground text-sm'>JPG, JPEG, PNG e SVG, até 10 MB.</span>
					<Button
						type='button'
						onClick={handleButtonToFindImage}
					>
						Procurar arquivo
					</Button>
					<Input
						ref={inputRef}
						type='file'
						onChange={handleImageChange}
						accept='image/*'
						className='hidden'
					/>
				</>
			)}
		</div>
	);
}
