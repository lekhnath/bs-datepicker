/* eslint-disable */

import BSDatepicker from 'datepicker'; // please refer to webpack module resolution config for more info
import { ad2bs, bs2ad } from './src/convertDate';
import { closest, getWordBoundaryRegExp, parseDateString } from './src/utils';
import en from 'locale/en';
import ne from 'locale/ne';
import { createPopper } from '@popperjs/core';
let $input1 = document.querySelector('#dp1');
let $input2 = document.querySelector('#dp2');
let $bntDestroy = document.querySelector('#destroy');
let $btnAction = document.querySelector('#action');
let $btnUpdate = document.querySelector('#update');
import anime from 'animejs';

let mDate = new Date();
let selected = false;

window.BSDatepicker = BSDatepicker;


console.log('Today', ad2bs(mDate));
console.log('Apr 13, 1933', ad2bs(new Date("1933-04-13")));
console.log('Apr 14, 1933', ad2bs(new Date("1933-04-14")));
console.log('May 30, 1992', ad2bs(new Date("1992-05-30")));
console.log('Mar 25, 1990', ad2bs(new Date("1990-03-25")));


// console.log('AD -> BS', ad2bs(new Date(1992, 4, 30)));
// console.log('AD -> BS', ad2bs(new Date()));
// console.log('AD -> BS', ad2bs(new Date(2022, 3, 14)));
// console.log('AD -> BS', ad2bs(new Date("2022-04-14")));
// console.log('AD -> BS', ad2bs(new Date(2022, 3, 15)));
// console.log('AD -> BS', ad2bs(new Date("2022-04-15")));
// console.log('AD -> BS', ad2bs(new Date(1990, 2, 25)));
// console.log('AD -> BS', ad2bs(new Date(2022, 3, 14)));
// console.log('AD -> BS', ad2bs(new Date(2022, 3, 15)));
// console.log('AD -> BS', ad2bs(new Date(1933, 3, 12)));
// console.log('AD -> BS', ad2bs(new Date(1933, 3, 13)));
// console.log('AD -> BS', ad2bs(new Date(1933, 3, 14)));
// console.log('AD -> BS', ad2bs(new Date()));
// console.log('Info', new Date(1992, 4, 30));
console.log('BS -> AD', bs2ad(2049, 2, 17));
console.log('BS -> AD', bs2ad(2046, 12, 12));
console.log('BS -> AD', bs2ad(2081, 2, 15));
console.log('BS -> AD', bs2ad(2080, 12, 1));
console.log('BS -> AD', bs2ad(2079, 1, 1));

// console.log(BSDatepicker.replacer("2049-12-12", getWordBoundaryRegExp('yyyy-mm-dd')));

// console.log(parseDateString("2079-11-32", "yyyy.mm.dd"));
// console.log(parseDateString("12/31/2022", "mm/dd/yyyy"));
// console.log(parseDateString("31-12-2022", "dd/mm/yyyy"));


// newopts = {
//     selectedDates: [new Date()],
//     onSelect({date, formattedDate, datepicker}) {
//         selected = true;
//         console.log('on select');
//     },
//     multipleDates: true,
//     dateFormat: 'EEEE, MMMM d, yyyy',
//     onClickDayName({dayIndex, datepicker}) {
//         let month = datepicker.viewDate.getMonth(),
//             year = datepicker.viewDate.getFullYear(),
//             selected = [],
//             days = 31;

//         while(days) {
//             let date = new Date(year, month, days);

//             if (date.getDay() === dayIndex) {
//                 selected.push(date)
//             }

//             days -= 1;
//         }

//         datepicker.clear();
//         datepicker.selectDate(selected);

//     },
//     onRenderCell(cell) {
//     },
//     // visible: true
// }

let opts = {
    locale: ne,
    // minDate: Date.now(),
    inline: false,
    visible: false,
    // locale: en,
    // timepicker: true,
    // container: '.input-wrap',
    // timepicker: true,
    // maxDate: mDate,
    // container: '.container',
    isMobile: false,
    // timepicker: true,
    autoClose: false,
    range: false,
    toggleSelected: false,
    // position: customPosition,
    // position: 'right center',
    // position: manualPosition,
    // classes: '-anime-',
    selectedDates: [
        // new Date("1992-05-30"),
        // new Date(1992, 4, 30),
        // new Date("1992-05-30T13:30:00"),
        // new Date("1990-03-25T16:30:00"),
    ],
    onChangeView(view) {
        // console.log(dp1.getCell('2021-01-01', 'month'))
    },
    onSelect({ date, formattedDate, datepicker }) {
        // datepicker.setViewDate(date);
        // console.log('selected', date, datepicker.ad2bs(date));
    },
    multipleDates: false,

    // dateFormat: 'yyyy/MM/dd',
    dateFormat: 'yyyy.MM.dd',

    // timepicker: false,
    timeFormat: 'hh:mm AA',

    bsMode: true,

    buttons: [
        {
            content(dp) {
                return dp.locale.today;
            },
            onClick(dp) {
                const today = new Date();
                dp.selectDate(today);
                dp.setViewDate(today);
            }
        },
        'clear',
        {
            content(dp) {
                return dp.opts.bsMode
                    ? 'A.D.'
                    : 'B.S.';
            },

            onClick(dp) {
                const bsMode = !dp.opts.bsMode;
                let newViewDate;
                let today = new Date();
                let todayBS = dp.ad2bs(today);

                const viewDateBS = dp.ad2bs(dp.viewDate);
                newViewDate = bs2ad(viewDateBS.year, viewDateBS.month, 1);

                if (todayBS.year == viewDateBS.year && todayBS.month == viewDateBS.month) {
                    newViewDate = today;
                }

                const selectedDate = [...dp.selectedDates].pop();

                if (selectedDate) {
                    newViewDate = selectedDate;
                }

                dp.update({
                    bsMode: !dp.opts.bsMode,
                    locale: bsMode ? ne : en,
                    dateFormat: bsMode ? 'yyyy.MM.dd' : 'yyyy/MM/dd',
                    // viewDate: newViewDate
                });

                dp.setViewDate(newViewDate);
            }
        },

    ],

    // dateFormat(d) {
    //     // console.log(d);
    //     // return d.toLocaleString();
    //     // if (d.length > 3) {
    //     //     return  'выбрано '
    //     // }
    //     // console.log('date format', d);
    //     // return d.map(d => {
    //     //     return d.toLocaleDateString();
    //     // })
    // },
    // onRenderCell({type}) {
    //     console.log('render', type);
    // },
    // visible: true
}

function manualPosition({ $datepicker, $target, $pointer, done }) {
    let coords = $target.getBoundingClientRect(),
        dpHeight = $datepicker.clientHeight,
        dpWidth = $datepicker.clientWidth;

    let top = coords.y + coords.height / 2 + window.scrollY - dpHeight / 2;
    let left = coords.x + coords.width / 2 - dpWidth / 2;

    $datepicker.style.left = `${left}px`;
    $datepicker.style.top = `${top}px`;

    $pointer.style.display = 'none';

}

function customPosition({ $datepicker, $target, $pointer, isViewChange, done }) {
    let popper = createPopper($target, $datepicker, {
        placement: 'bottom',
        onFirstUpdate: state => {
            anime.remove($datepicker);

            $datepicker.style.transformOrigin = 'center top';

            if (!isViewChange) {

                anime({
                    targets: $datepicker,
                    opacity: [0, 1],
                    rotateX: [-90, 0],
                    easing: 'spring(1.3, 80, 5, 0)',
                })
            }
        },
        modifiers: [
            {
                name: 'offset',
                options: {
                    offset: [0, 20]
                }
            },
            {
                name: 'arrow',
                options: {
                    element: $pointer,
                }
            },
            {
                name: 'computeStyles',
                options: {
                    gpuAcceleration: false,
                },
            },
        ]
    });

    return () => {
        anime({
            targets: $datepicker,
            opacity: 0,
            rotateX: -90,
        }).finished.then(() => {
            popper.destroy();
            done();
        })
    }
}

window.dp1 = new window.BSDatepicker($input1, opts);

$bntDestroy.addEventListener('click', dp1.destroy)


let dates = [new Date(), new Date('1992-05-30'), new Date('2021-06-15')];
let toggle = true;
$btnUpdate.addEventListener('click', () => {
    dp1.update({
        // isMobile: toggle,
        // view: 'years',
        // prevHtml: 'prev',
        // range: !dp.opts.range,
        // minDate: new Date(),
        // maxDate: new Date('2021-06-27'),
        locale: en,
        buttons: ['today'],
        selectedDates: dates[Math.floor(Math.random() * dates.length - 1)],
        timepicker: !dp1.opts.timepicker,
    })
    toggle = !toggle;
})

$btnAction.addEventListener('click', () => {
    dp1.selectDate(new Date(), { silent: true });
});

if (module.hot) {
    module.hot.accept();
}


