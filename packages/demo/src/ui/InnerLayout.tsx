import type { LayoutProps } from "headless-form/types";

export function InnerLayout({ label, children }: LayoutProps) {
	return (
		<div>
			<div className="flex items-center gap-4">
				<div className="text-lg font-bold">{label}</div>
                <div className="h-[1px] flex-1 bg-surface-3 mt-1"/>
			</div>
			<div className="flex flex-col gap-4 mt-4">{children}</div>
		</div>
	);
}
