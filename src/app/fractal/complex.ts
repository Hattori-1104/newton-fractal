export class Complex {
    public readonly re: number;
    public readonly im: number;
    constructor(re: number, im = 0) {
        this.re = re;
        this.im = im;
    }

    add(other: Complex): Complex {
        return new Complex(this.re + other.re, this.im + other.im);
    }

    sub(other: Complex): Complex {
        return new Complex(this.re - other.re, this.im - other.im);
    }

    mul(other: Complex): Complex {
        return new Complex(
            this.re * other.re - this.im * other.im,
            this.re * other.im + this.im * other.re,
        );
    }

    div(other: Complex): Complex {
        const denom = other.re ** 2 + other.im ** 2;
        return new Complex(
            (this.re * other.re + this.im * other.im) / denom,
            (this.im * other.re - this.re * other.im) / denom,
        );
    }

    abs(): number {
        return Math.hypot(this.re, this.im);
    }
}
