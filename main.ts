input.onButtonEvent(Button.A, input.buttonEventClick(), function () {
    fahrenheit = celsius * 9 / 5 + 32
    basic.showNumber(fahrenheit)
})
let fahrenheit = 0
let celsius = 0
celsius = input.temperature()
basic.showNumber(celsius)
basic.forever(function () {
    if (30 < celsius) {
        basic.showLeds(`
            . . # . .
            . . # . .
            . . # . .
            . . . . .
            . . # . .
            `)
    } else {
        basic.showLeds(`
            . . # . .
            . # # # .
            . # # # .
            . # . # .
            . # # # .
            `)
    }
})
