const t = [
    'Привіт світ!\n',
    'Робимо текст, що біжить...\n',
    'Здоров’я та щоденного натхнення, та обов’язкового везіння у потрібну хвилину.\n',
];
 
function textType() {
    let line = 0;
    let count = 0;
    let text = '';
    let htmlText = document.querySelector('.text');
    

    function textLine() {
        
        let interval = setTimeout(function() {
            //рисуем строку
            text += t[line][count];
            htmlText.innerHTML = text + '|';
            count++;
        
        if (count >= t[line].length) {
            count = 0;
            line++;
            if (line == t.length) {
                clearTimeout(interval); //остановлеваем строку
                htmlText.innerHTML = text; //убираем вертикальный слеш 
                return true;
            }  
        }
        
        textLine();
        
        }, getRandomInt(getRandomInt(250 * 2.5)));
    }

    function getRandomInt(max) {
        return Math.floor(Math.random() * Math.floor(max));//функция которая делает рванный режим
    }
    
    textLine();
}

textType();

document.addEventListener("DOMContentLoaded", () => {
    const blocks = document.querySelectorAll(".block");
    let delay = 0;

    blocks.forEach((block, index) => {
        setTimeout(() => {
            block.classList.add("visible");
        }, delay);
        delay += 18000; // задержка между блоками (мс)
    });
});