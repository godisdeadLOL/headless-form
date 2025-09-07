import z from "zod";
import { getByPathZod, mutateByPath } from "./utils";

describe("utils", () => {
	test("getByPathZod", () => {
		const schema = z.object({
			foo: z.string(),
			nested: z.object({
				bar: z.number(),
			}),
		});

		expect(getByPathZod(schema, ["foo"])).toBe(schema.shape.foo);
		expect(getByPathZod(schema, ["nested", "bar"])).toBe(schema.shape.nested.shape.bar);
	});

	test("mutateByPath", () => {
		const data: any = {
			foo: "15",
			nested: {
				bar: "44",
			},
		};

		mutateByPath(data, ["foo"], 42);
		expect(data.foo).toBe(42);

		mutateByPath(data, ["nested", "bar"], "42");
		expect(data.nested.bar).toBe("42");

		mutateByPath(data, ["nested", "foo", "bar"], "lol");
		expect(data.nested.foo).toEqual({ bar: "lol" });
	});
});
