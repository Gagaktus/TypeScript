import { Plotter, LogToConsole } from './plotter';

function drawTriangle(plt: Plotter, size: number): void {
    plt.setColor('Green');
    for (let i = 0; i < 3; ++i) {
        plt.carriageDown();
        plt.move(size);
        plt.carriageUp();
        plt.turn(120.0);
    }
}

const plotter = new Plotter(new LogToConsole());
drawTriangle(plotter, 100.0);