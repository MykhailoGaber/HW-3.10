function repeatMessage(times, messageCreator) {
    for (let i = 0; i < times; i++) {
        console.log(messageCreator(i));
    }
}

const simpleMessage = i => `Повідомлення №${i + 1}`;
const helloMessage = i => `Привіт! ${i + 1}`;

repeatMessage(3, simpleMessage);
repeatMessage(2, helloMessage);