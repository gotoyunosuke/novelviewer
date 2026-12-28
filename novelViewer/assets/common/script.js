'use strict';

{
    const drawerBtn = document.getElementById('drawerBtn');
    const inpageLink = document.getElementById('inpageLink');
    const mainContent = document.getElementById('content1');
    const nav = document.getElementById('nav');
    let drawerIndicator = 'close';
    function switchingDrawer() {
        if(drawerIndicator === 'close') {
            nav.classList.remove('drawer-close');
            inpageLink.classList.remove('drawer-close');
            content1.classList.add('drawer-open');
            drawerIndicator = 'open';
        } else if(drawerIndicator === 'open') {
            nav.classList.add('drawer-close');
            inpageLink.classList.add('drawer-close');
            content1.classList.remove('drawer-open');
            drawerIndicator = 'close';
        }
    }
    drawerBtn.addEventListener('click', switchingDrawer);
}