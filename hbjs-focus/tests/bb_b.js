{
    /** 은행금리 (current interest rate) */
    const _cir = 3.6 / 100;
    /** 이자세금 */
    const _tax = 15.4 / 100;

    /**
     * 이자계산
     * @param {number} dep - deposit
     * @param {number} mv - minus value
     */
    const fn_calcInterest = (dep, mv=Number.NaN) => {
        let rv = Number.isFinite(mv) ? (dep - 600_000_000) : dep;
        rv *= _cir;
        rv -= (rv * _tax);
        rv = Math.floor(rv);
        // console.log(rv);
        return rv;
    };



    /** 반환 보중금 1.8억 */
    let eg31 = 180_000_000;
    console.log(`##eg31#[반환 보중금 1.8억]: ${eg31.toLocaleString()}원`);
    /** 최종합의된 월세 */
    let eg41 = 1_150_000;
    console.log(`##eg41#[최종합의된 월세]: ${eg41.toLocaleString()}원`);
    console.log('');

    console.log('--------------------------------------------------');
    let cd31 = fn_calcInterest(eg31);
    console.log(`##cd31#[1.8억의 1년이자]: ${cd31.toLocaleString()}원`);

    let cd41 = eg41 * 12;
    console.log(`##cd41#[1년월세 총합]: ${cd41.toLocaleString()}원`);

    let xc31 = cd41 - cd31;
    console.log(`##xc31#[반전세전환후 수익]: ${xc31.toLocaleString()}원`);

    // let xc32 = cd41 - xc31;
    // console.log(`##xc32#[??]: ${xc32.toLocaleString()}원`);
    console.log('');

    console.log('--------------------------------------------------');


    console.log('======================================================================');

};
