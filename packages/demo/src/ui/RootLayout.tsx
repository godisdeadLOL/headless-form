import type { LayoutProps } from "headless-form/types";

export function RootLayout({ label, children }: LayoutProps) {
	return (
		<div className="p-4 rounded-md border-1 bg-surface-2 border-neutral-700 shadow-md">
			<div className="text-lg font-bold">{label}</div>
			<div className="flex flex-col gap-4 mt-4">{children}</div>
		</div>
	);
}
