import classNames from "classnames";
import type { ComponentProps } from "react";

type InputProps = ComponentProps<"input">;
export function Input({ className, ...other }: InputProps) {
	return <input className={classNames("block px-2 py-1 bg-surface-3 rounded-md outline-0", className)} {...other} />;
}
