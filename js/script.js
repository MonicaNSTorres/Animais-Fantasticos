import ScrollSuave from './modules/scroll-suave.js';
import AnimacaoScoll from './modules/scroll-animacao.js';
import Accordion from './modules/accordion.js';
import TabNav from './modules/tabnav.js';
import Modal from './modules/modal.js';
import Tooltip from './modules/tooltip.js';
import DropdownMenu from './modules/dropdown-menu.js';
import MenuMobile from './modules/menu-mobile.js';
import AnimaNumeros from './modules/anima-numeros.js';
import Funcionamento from './modules/funcionamento.js';
import initFetchAnimais from './modules/fecth-animais.js';
import fecthBitcoin from './modules/fetch-bitcoin.js';
import SlideNav from './modules/slide.js';
import DarkMode from './modules/dark-mode.js';
import fetchDogs from './modules/fetch-dogs.js';

const scrollSuave = new ScrollSuave('[data-menu="suave"] a[href^="#"]');
scrollSuave.init();

const accordion = new Accordion('[data-anime="accordion"] dt');
accordion.init();

const tabNav = new TabNav('[data-tab="menu"] li', '[data-tab="content"] section');
tabNav.init();

const modal = new Modal('[data-modal="abrir"]', '[data-modal="fechar"]', '[data-modal="container"]');
modal.init();

const tooltip = new Tooltip('[data-tooltip]');
tooltip.init();

const animaNumeros = new AnimaNumeros('[data-numero]');
animaNumeros.init();

fecthBitcoin('https://api.blockchain.com/v3/exchange/tickers/', '.btc-preco');

const animacaoScoll = new AnimacaoScoll('[data-anime="scroll"]');
animacaoScoll.init();

const dropDownMenu = new DropdownMenu('[data-dropdown]');
dropDownMenu.init();

const menuMobile = new MenuMobile('[data-menu="button"]', '[data-menu="list"]');
menuMobile.init();

const funcionamento = new Funcionamento('[data-semana]', 'aberto');
funcionamento.init();

initFetchAnimais();

const slide = new SlideNav('.slide', '.slide-wrapper');
slide.init();
slide.addControl('.custom-controls');

const darkMode = new DarkMode('[data-mode="dark"]');
darkMode.init();

lucide.createIcons();

fetchDogs('https://api.thedogapi.com/v1/breeds/', '.dog-api');