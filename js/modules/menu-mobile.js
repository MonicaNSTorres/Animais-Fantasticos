//código refatorado
import outsideClick from './outsideclick.js';

export default class MenuMobile{
  constructor(menuButton, menuList, events){
    this.menuButton = document.querySelector(menuButton);
    this.menuList = document.querySelector(menuList);
    this.activeClass = 'active';

    if(events === undefined){
      this.events = ['touchstart', 'click'];
    }else{
      this.events = events;
    }

    this.openMenu = this.openMenu.bind(this);
  }

  openMenu() {
    this.menuList.classList.add(this.activeClass);
    this.menuButton.classList.add(this.activeClass);
    outsideClick(this.menuList, this.events, () => {
      this.menuList.classList.remove(this.activeClass);
      this.menuButton.classList.remove(this.activeClass);
    })
  }

  addMenuMobileEvents(){
    this.events.forEach(evento => {
      this.menuButton.addEventListener(evento, this.openMenu)
    });
  }

  init(){
    if(this.menuButton && this.menuList){
      this.addMenuMobileEvents();
    }
    return this;
  }
}

/*import outsideClick from './outsideclick.js';

export default function initMenuMobile() {
  const menuButton = document.querySelector('[data-menu="button"]');
  const menuList = document.querySelector('[data-menu="list"]');
  const eventos = ['click', 'touchstart'];
  
  if(menuButton) {
  function openMenu(event) {
    menuList.classList.add('active');
    menuButton.classList.add('active');
    outsideClick(menuList, eventos, () => {
      menuList.classList.remove('active');
      menuButton.classList.remove('active');
    })
  }
  eventos.forEach(evento => 
    menuButton.addEventListener(evento, openMenu));
  }
}*/