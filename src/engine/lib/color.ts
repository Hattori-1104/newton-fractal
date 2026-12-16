export class Color {
	readonly r: number
	readonly g: number
	readonly b: number
	readonly a: number

	private constructor(r: number, g: number, b: number, a: number = 255) {
		this.r = Color.validateChannel(r)
		this.g = Color.validateChannel(g)
		this.b = Color.validateChannel(b)
		this.a = Color.validateChannel(a)
	}

	static rgb(r: number, g: number, b: number) {
		return new Color(r, g, b)
	}

	static rgba(r: number, g: number, b: number, a: number) {
		return new Color(r, g, b, a)
	}

	static fromHex(hex: string): Color {
		let value = hex.replace(/^#/, "")

		if (!/^(?:[0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(value)) {
			throw new Error(`Invalid hex color: ${hex}`)
		}

		if (value.length === 3 || value.length === 4) {
			value = [...value].map((c) => c + c).join("")
		}

		if (value.length === 6) {
			value += "ff"
		}

		return new Color(
			parseInt(value.slice(0, 2), 16),
			parseInt(value.slice(2, 4), 16),
			parseInt(value.slice(4, 6), 16),
			parseInt(value.slice(6, 8), 16),
		)
	}

	static readonly TRANSPARENT = new Color(0, 0, 0, 0)
	static readonly BLACK = new Color(0, 0, 0)
	static readonly WHITE = new Color(255, 255, 255)
	static readonly RED = new Color(255, 0, 0)
	static readonly YELLOW = new Color(255, 255, 0)
	static readonly GREEN = new Color(0, 255, 0)
	static readonly CYAN = new Color(0, 255, 255)
	static readonly BLUE = new Color(0, 0, 255)
	static readonly MAGENTA = new Color(255, 0, 255)

	get isOpaque(): boolean {
		return this.a === 255
	}

	get isTransparent(): boolean {
		return this.a === 0
	}

	get isTranslucent(): boolean {
		return this.a < 255
	}

	static validateChannel(value: number): number {
		if (!Number.isFinite(value) || value < 0 || value > 255) {
			throw new Error(`無効な値です: ${value}`)
		}
		return value
	}

	static lerp(from: Color, to: Color, t: number): Color {
		if (!Number.isFinite(t)) {
			throw new RangeError("Invalid interpolation factor")
		}

		t = Math.max(0, Math.min(1, t))

		const lerp = (a: number, b: number) => Math.round(a + (b - a) * t)

		return new Color(lerp(from.r, to.r), lerp(from.g, to.g), lerp(from.b, to.b), lerp(from.a, to.a))
	}

	static blend(target: Color, source: Color, opacity = 1.0): Color {
		if (!Number.isFinite(opacity) || opacity < 0 || opacity > 1) {
			throw new RangeError("Invalid opacity")
		}

		const sa = (source.a / 255) * opacity
		const ta = target.a / 255

		// 完全に透明な前景
		if (sa === 0) return target

		// 完全に不透明な前景
		if (sa === 1) return source

		const tw = ta * (1 - sa)
		const a = sa + tw

		const blend = (t: number, s: number) => Math.round((s * sa + t * tw) / a)

		return new Color(
			blend(target.r, source.r),
			blend(target.g, source.g),
			blend(target.b, source.b),
			Math.round(a * 255),
		)
	}
}
