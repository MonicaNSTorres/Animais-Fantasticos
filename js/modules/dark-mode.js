export default class DarkMode{
    constructor(botaoDark){
        this.botaoDark = document.querySelector(botaoDark);
        this.html = document.documentElement;

        this.eventToggleMode = this.eventToggleMode.bind(this);
    }

    toggleMode(){
        this.botaoDark.classList.toggle('ativo');
        this.html.classList.toggle('dark');
    }

    eventToggleMode(event) {
        event.preventDefault();
        this.toggleMode();
    }

    addDarkEvents(){
        this.botaoDark.addEventListener('click', this.eventToggleMode);
    }

    init(){
        if(this.botaoDark){
            this.addDarkEvents();
        }
        return this;
    }
}