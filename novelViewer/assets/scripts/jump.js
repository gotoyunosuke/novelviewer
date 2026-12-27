'use strict';

{
    // 入力された作品名を受け取る
    const submitBlank = document.getElementById('searchByName');
    function submitName() {
        const workName = submitBlank.value.trim();
        createLink(workName);
    }
    // 作品名が存在する場合はそのページへのリンクを、ない場合は代替メッセージを表示する
    const linkPlace = document.getElementById('workLink');
    const noLink = document.getElementById('nothing');
    let workExist = true;
    function createLink(name) {
        if(name === '瓶詰地獄') {
            linkPlace.href = 'view.html?work=bindumejigoku';
            linkPlace.textContent = '瓶詰地獄を読む';
            workExist = true;
        } else if(name === 'トカトントン') {
            linkPlace.href = 'view.html?work=tokatonton';
            linkPlace.textContent = 'トカトントンを読む';
            workExist = true;
        } else if(name === '鮨') {
            linkPlace.href = 'view.html?work=susi';
            linkPlace.textContent = '鮨を読む';
            workExist = true;
        } else if(name === 'お富の貞操') {
        linkPlace.href = 'view.html?work=otominoteisou';
        linkPlace.textContent = 'お富の貞操を読む';
        workExist = true;
        } else {
            workExist = false;
        }
        if(workExist) {
            linkPlace.classList.remove('invisible');
            noLink.classList.add('invisible');
        } else if(!workExist) {
            noLink.classList.remove('invisible');
            linkPlace.classList.add('invisible');
        }
    }
    // 検索ボタンを押したときと、エンターキーを押したときに関数を呼び出す
    const submitBtn = document.getElementById('searchBtn');
    function pressEnter(event) {
        if(event.key === 'Enter' && !event.isComposing) {
            submitName();
        }
    }
    submitBlank.addEventListener('keydown', pressEnter);
    submitBtn.addEventListener('click',submitName);
}