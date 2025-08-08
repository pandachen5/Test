"use strict";

let num = '100';

function getType(arg) {
    let prepare
    if (typeof arg === 'number') {
        if (num >= 1)
        prepare = getLength(arg);
        console.log(arg, 'Число', prepare);
    } else if (typeof arg === 'string') {
		if (num <= 100)
        prepare = getLength(arg);
        console.log(arg, 'Строка', prepare);
    }

}

getType(num);

function getLength(arg) {
    let rty = 'short';

    if (arg.length > 5 /*|| arg > 100*/) {
        rty = 'long';
    }
    return rty;
}
