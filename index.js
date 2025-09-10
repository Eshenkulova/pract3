// -1-

// var num = Number(prompt('Введите число от 2 до 10'));

// if (num >= 2 && num <= 10) {
//     for (var i = 1; i <= 10; i++) {
//         console.log(num + ' × ' + i + ' = ' + (num * i));
//     }
// } else {
//     console.log('Ошибка: число должно быть от 2 до 10');
// }



// -2-

// var cards = ["46782346", "45781218", "79874568", "12157845", "36151845", "41250895", "41201961"];

// var visaCount = 0;

// for (var card of cards) {
//     if (card[0] === '4') {
//         visaCount++;
//     }
// }

// console.log('Карт VISA ' + visaCount + ' из ' + cards.length);


// -3-

var cardType = prompt('Введите тип карты (SILVER, GOLD, PLATINUM)').toUpperCase();

var liters = Number(prompt('Введите количество литров бензина'));

var points = 0;

if (liters > 0) {
    switch(cardType) {
        case 'SILVER':
            points = liters * 0.5;
            break;
        case 'GOLD':
            points = liters * 0.75;
            break;
        case 'PLATINUM':
            points = liters * 1;
            break;
        default:
            console.log('Неизвестный тип карты');
            points = -1; 
    }

    if(points >= 0) {
        console.log('Баллов начислено: ' + points);
    }
} else {
    console.log('Количество литров должно быть положительным числом');
}
