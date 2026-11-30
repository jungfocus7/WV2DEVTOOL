import { hfdc } from "../../hfjs/core/hfdc.mjs";
import {
    hfEasing_elastic,
    hfTween,
} from "../../hfjs/mods/hfTween.mjs";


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

/**
 * @param {string} et EventType
 * @param {number} cv CurrentValue
 */
const fn_twa_cbf = (et, cv) => {
    if (et === hfTween.CBT_UPDATE) {
        _cx = _bx + (_xv * cv);
        _cy = _by + (_yv * cv);
        _ce.setAttribute('cx', ''+_cx);
        _ce.setAttribute('cy', ''+_cy);
        fn_print(`${et}: (X=${_cx}, Y=${_cy});`);
    } else if (et === hfTween.CBT_END) {
        fn_print(`${et}: (X=${_cx}, Y=${_cy});`);
    }
};

/**
 * @param {PointerEvent} pe
 */
const fn_svgCont_clh = (pe) => {
    fn_print();
    fn_print(`begin: (X=${_cx}, Y=${_cy});`);
    _bx = _cx, _by = _cy;
    _ex = pe.offsetX, _ey = pe.offsetY;
    _xv = _ex - _cx, _yv = _ey - _cy;
    _twa.fn_fromTo(0, 1);
};

/** @type {SVGSVGElement} */
let _svgCont = null;

/** @type {SVGCircleElement} */
let _ce = null;

/** @type {HTMLTextAreaElement} */
let _tam = null;

let _cx = 0; // current x
let _cy = 0; // current y

let _bx = 0.0, _by = 0.0; // begin point
let _ex = 0.0, _ey = 0.0; // end point
let _xv = 0.0, _yv = 0.0; // vector point

/** @type {hfTween} */
let _twa = null;


const fn_initWork = () => {
    _svgCont = _pec.querySelector('svg.c_svg');
    hfdc.fn_log(_svgCont);
    _svgCont.addEventListener('click', fn_svgCont_clh);

    _ce = /** @type {SVGCircleElement} */ (_svgCont.lastElementChild);
    hfdc.fn_log(_ce);

    _tam = _pec.querySelector('textarea.c_tam');
    hfdc.fn_log(_tam);

    try {
        _pec.querySelector('div.c_tip').textContent = `
[Empty]
        `.trim();
    } catch (err) {
        hfdc.fn_log(err);
    }

    _cx = Number.parseInt(_ce.getAttribute('cx'), 10); // current x
    _cy = Number.parseInt(_ce.getAttribute('cy'), 10); // current y
    hfdc.fn_log(_cx, _cy);

    _twa = new hfTween(_cy, 36, hfEasing_elastic.fn_easeOut, fn_twa_cbf);
};




//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
/**
 * @param {KeyboardEvent} ke
 */
const fn_keydown = (ke) => {
    hfdc.fn_log('fn_keydown');

    ke.preventDefault();

    const kcd = ke.code;
    if (kcd === 'Delete') {
        fn_print(null);
        _twa.fn_stop();
        return;
    }
};

/**
 * @param {PointerEvent} pe
 */
const fn_btn_clh = (pe) => {
    hfdc.fn_log('fn_btn_clh');

    /** @type {HTMLDivElement} */
    let he = /** @type {HTMLDivElement} */ (pe.currentTarget);
    let nm = he.textContent.trim();
    // dcs.log(nm);

    switch (nm) {
        case 'Clear': {
            fn_print(null);
            _twa.fn_stop();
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
    hfdc.fn_log('fn_init');

    _pageData = pd;
    hfdc.fn_log(_pageData.mbtn, _pageData.pge);

    _pageData.pge.addEventListener('keydown', fn_keydown);
    _pec = _pageData.pge.querySelector('div.c_pec');
    hfdc.fn_log(_pec);
    _pec.style.visibility = 'visible';

    _footer = _pec.querySelector('div.c_footer');
    hfdc.fn_log(_footer);

    let hea = /** @type {HTMLDivElement[]} */ (Array.from(_footer.children));
    for (let he of hea) {
        he.addEventListener('click', fn_btn_clh);
    }

    fn_initWork();
};

/** @type {IPageData} */
let _pageData = null;

/** @type {HTMLDivElement} */
let _pec = null;

/** @type {HTMLDivElement} */
let _footer = null;


export default {
    fn_clear, fn_stop, fn_init
};

