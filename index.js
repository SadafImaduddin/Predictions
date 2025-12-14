const prediction = [
    'Тебя ждет радостная новость',
    'Ты на правильном пути',
    'Удача уже рядом',
    'День принесет вдохновение',
    'Судьба уже сделала ход',
    'День принесет радость',
    'Впереди веселый период',
    'Доверься моменту',
    'Желание начнется сбываться',
    'Знак появится неожиданно',
    'Тайна скоро откроется',
    'Важная встреча впереди тебя',
    'Получишь хорошие новости',
    'Ты готова к переменам',
    'Время действововать', 
    'День будеть легким'
]

const pred = document.querySelector('.btn');
pred.addEventListener('click', function(){
    const random = prediction[Math.floor(Math.random() * prediction.length)];
    const pred = document.querySelector('.prediction');
    let i = 0;
    pred.textContent = '';
    function type(){
        if(i < random.length)
        pred.textContent += random.charAt(i);
        i++;
        setTimeout(type, 100);
    }
   type();
})
 