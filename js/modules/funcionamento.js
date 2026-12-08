//código refatorado
export default class Funcionamento{
    constructor(funcionamento, activeClass){
        this.funcionamento = document.querySelector(funcionamento);
        this.activeClass = activeClass;
    }

    dadosFuncionamento(){
        this.diasSemana = this.funcionamento.dataset.semana.split(',').map(Number);
        this.horarioSemana = this.funcionamento.dataset.horario.split(',').map(Number);
    }

    dadosAgora(){
        this.dataAgora = new Date();
        this.diasAgora = this.dataAgora.getDay();
        this.horarioAgora = this.dataAgora.getHours();
    }

    estaAberto(){
        const semanaAberto = this.diasSemana.indexOf(this.diasAgora) !== -1;
        const horarioAberto = this.horarioAgora >= this.horarioSemana[0] && this.horarioAgora < this.horarioSemana[1];

        return semanaAberto && horarioAberto;
    }

    ativaAberto(){
        if(this.estaAberto()){
            this.funcionamento.classList.add(this.activeClass);
        }
    }

    init(){
        if(this.funcionamento){
            this.dadosFuncionamento();
            this.dadosAgora();
            this.ativaAberto();
        }

        return this;
    }
}

/*export default function initFuncionamento(){
    const funcionamento = document.querySelector('[data-semana]');
    const diasSemana = funcionamento.dataset.semana.split(',').map(Number);
    const horarioSemana = funcionamento.dataset.horario.split(',').map(Number);

    const dataAgora = new Date();
    const diasAgora = dataAgora.getDay();
    const horarioAgora = dataAgora.getHours();

    const semanaAberto = diasSemana.indexOf(diasAgora) !== -1;
    const horarioAberto = horarioAgora >= horarioSemana[0] && horarioAgora < horarioSemana[1];

    if(semanaAberto && horarioAberto){
        funcionamento.classList.add('aberto');
    }
}*/