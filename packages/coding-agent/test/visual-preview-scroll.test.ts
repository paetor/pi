import { expect, it } from "vitest";
import { VisualLinePreview } from "../src/modes/interactive/components/visual-truncate.ts";

it("reuses both mouse-layout and draw widths until invalidated", () => {
	let wraps = 0;
	const preview = new VisualLinePreview({
		text: "long tool output ".repeat(1000),
		maxVisualLines: 2,
		keep: "end",
		formatHint: (hidden) => `${++wraps}: ${hidden} hidden`,
	});
	const draw = preview.render(80);
	const mouse = preview.render(84);
	for (let wheel = 0; wheel < 10; wheel++) {
		expect(preview.render(80)).toEqual(draw);
		expect(preview.render(84)).toEqual(mouse);
	}
	expect(wraps).toBe(2);
	preview.invalidate();
	preview.render(80);
	preview.render(84);
	expect(wraps).toBe(4);
});
