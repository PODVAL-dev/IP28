var userName = prompt('Как к вам обращаться?');

if (userName == null || userName == '') {
    userName = 'друг';
}

var titleText = 'Привет, ' + userName + '! Добро пожаловать на сайт группы отелей Selly Hotels!';

var promoTitle = document.getElementById('promoTitle'); 
promoTitle.innerText = titleText;                       