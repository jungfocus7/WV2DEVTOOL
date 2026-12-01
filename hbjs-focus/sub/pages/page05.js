import { hfdc } from "../../hfjs/core/hfdc.mjs";
import { hfWeich } from "../../hfjs/mods/hfWeich.mjs";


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
 * @param {string} ct
 * @param {number} _
 */
const fn_wc_cbf = (ct, _) => {
    if (ct === hfWeich.CBT_UPDATE) {
        _cx = _wcx.now;
        _cy = _wcy.now;

        if (_uc === 0) {
            _uc = 1;
        } else {
            _uc = 0;
            _sce.setAttribute('cx', ''+_cx);
            _sce.setAttribute('cy', ''+_cy);

            fn_print(`${ct}: (X=${ _cx }, Y=${ _cy });`);
        }
    } else if (ct === hfWeich.CBT_END) {
        if (_ec === 0) {
            _ec = 1;
        } else {
            _ec = 0;
            _cx = _wcx.end;
            _cy = _wcy.end;

            fn_print(`${ct}: (X=${ _cx }, Y=${ _cy });`);
        }
    }
};

/**
 * @param {PointerEvent} pe
 */
const fn_svgCont_clh = (pe) => {
    fn_print();

    let mx = pe.offsetX;
    let my = pe.offsetY;
    fn_print(`begin: (X=${_cx}, Y=${_cy});`);
    fn_print(`end: (X=${mx}, Y=${my});`);

    _uc = 0;
    _ec = 0;
    _wcx.fn_to(mx);
    _wcy.fn_to(my);
};

/** @type {SVGSVGElement} */
let _svgCont = null;

/** @type {SVGCircleElement} */
let _sce = null;

/** @type {HTMLTextAreaElement} */
let _tam = null;

let _cx = 0; // current x
let _cy = 0; // current y

let _uc = 0;
let _ec = 0;

/** @type {hfWeich} */
let _wcx = null;
/** @type {hfWeich} */
let _wcy = null;


const fn_initWork = () => {
    _svgCont = _pec.querySelector('svg.c_svg');
    hfdc.fn_log(_svgCont);
    // _svgCont.addEventListener('click', fn_svgCont_clh);
    _svgCont.addEventListener('mousedown', (me) => {
        fn_print();

        let mx = me.offsetX;
        let my = me.offsetY;
        fn_print(`begin: (X=${_cx}, Y=${_cy});`);
        fn_print(`end: (X=${mx}, Y=${my});`);

        _uc = 0;
        _ec = 0;
        _wcx.fn_to(mx);
        _wcy.fn_to(my);
    });

    _sce = /** @type {SVGCircleElement} */ (_svgCont.lastElementChild);
    hfdc.fn_log(_sce);

    _tam = _pec.querySelector('textarea.c_tam');
    hfdc.fn_log(_tam);

    try {
        _pec.querySelector('div.c_tip').textContent = `
[Empty]
        `.trim();
    } catch (err) {
        hfdc.fn_log(err);
    }

    _cx = Number.parseInt(_sce.getAttribute('cx'), 10); // current x
    _cy = Number.parseInt(_sce.getAttribute('cy'), 10); // current y
    hfdc.fn_log(_cx, _cy);

    _wcx = new hfWeich(_cx, 0.02, 1.0, fn_wc_cbf);
    _wcy = new hfWeich(_cy, 0.02, 1.0, fn_wc_cbf);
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
        _wcx.fn_stop();
        _wcy.fn_stop();

        return;
    }
};

/**
 * @param {PointerEvent} pe
 */
const fn_btn_clh = (pe) => {
    hfdc.fn_log('fn_btn_clh');

    let he = /** @type {HTMLDivElement} */ (pe.currentTarget);
    let nm = he.textContent.trim();
    hfdc.fn_log(nm);

    switch (nm) {
        case 'Clear': {
            fn_print(null);
            _wcx.fn_stop();
            _wcy.fn_stop();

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

