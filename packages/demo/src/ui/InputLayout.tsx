import type { PropsWithChildren } from "react";

type InputLayoutProps = {
	label: string;
} & PropsWithChildren;

export function InputLayout({ label, children }: InputLayoutProps) {
	return (
		<label className="flex flex-col gap-2">
			<div>{label}</div>
			{children}
		</label>
	);
}
