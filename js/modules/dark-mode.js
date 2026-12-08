export default class DarkMode{
    constructor(botaoDark){
        this.botaoDark = document.querySelector(botaoDark);

        this.eventToggleMode = this.eventToggleMode.bind(this);
    }

    toggleMode(){
        this.botaoDark.classList.toggle('dark');
    }

    eventToggleMode(event) {
        event.preventDefault();
        this.toggleMode();
    }

    addDarkEvents(){
        this.botaoDark.addEventListener('click', this.eventToggleMode);
    }

    init(){
        this.addDarkEvents();
        return this;
    }
}