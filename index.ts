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

enum CarriageState { UP, DOWN }
enum LineColor { BLACK = "чёрный", RED = "красный", GREEN = "зелёный" }

class Plotter {
    x: number = 0;
    y: number = 0;
    angle: number = 0;
    color: LineColor = LineColor.BLACK;
    carriageDown: boolean = false;
    private logger: Logger;

    constructor(logger: Logger) {
        this.logger = logger;
    }

    move(distance: number): void {
        let rad = this.angle * Math.PI / 180;
        let newX = this.x + distance * Math.cos(rad);
        let newY = this.y + distance * Math.sin(rad);
        newX = Math.round(newX);
        newY = Math.round(newY);

        if (this.carriageDown) {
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
        this.carriageDown = false;
    }

    carriageDown(): void {
        this.logger.log("Опускаем каретку");
        this.carriageDown = true;
    }

    setColor(color: LineColor): void {
        this.logger.log(`Устанавливаем ${color} цвет линии.`);
        this.color = color;
    }

    setPosition(x: number, y: number): void {
        this.logger.log(`Устанавливаем позицию каретки в (${x}, ${y}).`);
        this.x = x;
        this.y = y;
    }
}

function drawTriangle(plt: Plotter, size: number): void {
    plt.setColor(LineColor.GREEN);
    for (let i = 0; i < 3; i++) {
        plt.carriageDown();
        plt.move(size);
        plt.carriageUp();
        plt.turn(120);
    }
}

const plotter = new Plotter(new LogToConsole());
drawTriangle(plotter, 100);