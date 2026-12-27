'use strict';

{
    const pageLink = new URLSearchParams(window.location.search);
    const work = pageLink.get('work');
    const loadScript = document.createElement('script');
    let title = '読み込み中...';
    if(work === 'bindumejigoku') {
        loadScript.src = '../novels/bindumejigoku.js';
        title = '瓶詰地獄';
        document.body.appendChild(loadScript);
    } else if(work === 'tokatonton') {
        loadScript.src = '../novels/tokatonton.js';
        title = 'トカトントン';
        document.body.appendChild(loadScript);
    } else if(work === 'susi') {
        loadScript.src = '../novels/susi.js';
        title = '鮨';
        document.body.appendChild(loadScript);
    } else if(work === 'otominoteisou') {
        loadScript.src = '../novels/otominoteisou.js';
        title = 'お富の貞操';
        document.body.appendChild(loadScript);
    }
    document.title = `小説閲覧サイト | ${title}`;
}