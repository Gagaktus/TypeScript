interface Logger {
    log(message: string): void;
}

class LogToConsole implements Logger {
    private counter = 1;

    log(message: string): void {
        console.log(`${this.counter}. ${message}`);
        this.counter++;
    }
}

enum CarriageState {
    UP,
    DOWN
}

enum LineColor {
    BLACK = "чёрный",
    RED = "красный",
    GREEN = "зелёный"
}

class Plotter {
    private x: number = 0;
    private y: number = 0;
    private angle: number = 0;
    private color: LineColor = LineColor.BLACK;
    private isCarriageDown: boolean = false;   // ← переименовано
    private logger: Logger;

    constructor(logger: Logger) {
        this.logger = logger;
    }

    move(distance: number): void {
        const rad = this.angle * Math.PI / 180;
        let newX = this.x + distance * Math.cos(rad);
        let newY = this.y + distance * Math.sin(rad);
        newX = Math.round(newX);
        newY = Math.round(newY);

        if (this.isCarriageDown) {
            this.logger.log(`...Чертим линию из (${this.x}, ${this.y}) в (${newX}, ${newY}) используя ${this.color} цвет.`);
        } else {
            this.logger.log(`Передвигаем на ${distance} от точки (${this.x}, ${this.y})`);
        }

        this.x = newX;
        this.y = newY;
    }

    turn(angle: number): void {
        this.logger.log(`Поворачиваем на ${angle} градусов`);
        this.angle = (this.angle + angle) % 360;
    }

    carriageUp(): void {
        this.logger.log("Поднимаем каретку");
        this.isCarriageDown = false;
    }

    carriageDown(): void {
        this.logger.log("Опускаем каретку");
        this.isCarriageDown = true;
    }

    setColor(colorName: string): void {
        let mappedColor: LineColor;
        switch (colorName.toLowerCase()) {
            case 'black': mappedColor = LineColor.BLACK; break;
            case 'red': mappedColor = LineColor.RED; break;
            case 'green': mappedColor = LineColor.GREEN; break;
            default: mappedColor = LineColor.BLACK;
        }
        this.color = mappedColor;
        this.logger.log(`Устанавливаем ${this.color} цвет линии.`);
    }

    setPosition(x: number, y: number): void {
        this.logger.log(`Устанавливаем позицию каретки в (${x}, ${y}).`);
        this.x = x;
        this.y = y;
    }
}

export { Logger, LogToConsole, Plotter, CarriageState, LineColor };