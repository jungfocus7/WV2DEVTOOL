import { hfdc } from "../../hfjs/core/hfdc.mjs";
import { hfFrameRepeater } from "../../hfjs/mods/hfFrameRepeater.mjs";


//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
/**
 * @param {string} msg
 * @param {boolean} ba
 * @returns
 */
const fn_print = (msg=null, ba=true) => {
    if (msg == null) {
        _tam.value = '';
        return;
    }

    // hfdc.fn_log(_tam.`textContent);
    // hfdc.fn_log(_tam.innerHTML);
    // hfdc.fn_log(_tam.value); //textarea는 value권장(아주)
    let txv = (ba) ? (_tam.value + msg + '\n') : msg;
    _tam.value = txv;
    _tam.scrollTop = _tam.scrollHeight;
};


let _frpt = new hfFrameRepeater(5, (et, re, rc) => {
    fn_print(`et:${et}, re:${re}, rc:${rc}`);
});
// fn_print(`${_frpt.toString()}`);


/**
 * @param {KeyboardEvent} ke
 */
const fn_keydown = (ke) => {
    hfdc.fn_log('fn_keydown');
    // hfdc.fn_log(ke.code);

    ke.preventDefault();

    let kcd = ke.code;
    if (kcd === 'Backquote') {
        _frpt.fn_reset();
    } else if (kcd === 'Digit1') {
        _frpt.fn_run();
    } else if (kcd === 'Digit2') {
        _frpt.fn_stop();
    } else if (kcd === 'Delete') {
        _frpt.fn_stop();
        fn_print(null);
    }
};

/**
 * @param {PointerEvent} pe
 */
const fn_btn_clh = (pe) => {
    // hfdc.fn_log('fn_btn_clh');

    let he = /** @type {HTMLDivElement} */ (pe.currentTarget);
    let nm = he.textContent.trim();
    // hfdc.fn_log(nm);

    switch (nm) {
        case 'Clear': {
            _frpt.fn_stop();
            fn_print(null);
            break;
        }
    }
};


//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
/**
 * ??
 */
const fn_clear = () => {
    hfdc.fn_log('fn_clear');
};

/**
 * ??
 */
const fn_stop = () => {
    hfdc.fn_log('fn_stop');
};

/**
 * @param {IPageData} pd
 */
const fn_init = (pd) => {
    // hfdc.fn_log('fn_init');

    _pageData = pd;
    // hfdc.fn_log(_pageData.mbtn, _pageData.pge);

    _pageData.pge.addEventListener('keydown', fn_keydown);
    _pec = _pageData.pge.querySelector('div.c_pec');
    // hfdc.fn_log(_pec);
    _pec.style.visibility = 'visible';

    _tam = _pec.querySelector('textarea.c_tam');
    // hfdc.fn_log(_tam);

    _footer = _pec.querySelector('div.c_footer');
    // hfdc.fn_log(_footer);

    _pec.querySelector('div.c_tip').textContent = `
[##KeyDown]
 Backquote: reset(), Digit1: start(), Digit2: stop(), Delete: Clear
    `.trim();

    _btnArr = /** @type {HTMLDivElement[]} */ (Array.from(_footer.children));
    // hfdc.fn_log(_btnArr);
    for (let he of _btnArr) {
        he.addEventListener('click', fn_btn_clh);
    }
};

/** @type {IPageData} */
let _pageData = null;

/** @type {HTMLDivElement} */
let _pec = null;

/** @type {HTMLTextAreaElement} */
let _tam = null;

/** @type {HTMLDivElement} */
let _footer = null;

/** @type {HTMLDivElement[]} */
let _btnArr = null;


export default {
    fn_clear, fn_stop, fn_init
};

