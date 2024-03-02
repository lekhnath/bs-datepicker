declare type BSDatepickerSelector = string | HTMLElement;

export declare type BSDatepickerLocale = {
    days: string[],
    daysShort: string[],
    daysMin: string[],
    months: string[],
    monthsShort: string[],
    today: string,
    clear: string,
    dateFormat: string,
    timeFormat: string,
    firstDay: 0 | 1 | 2 | 3 | 4 | 5 | 6,
}

export declare type BSDatepickerButton = {
    content: string | ((dp: BSDatepicker) => string),
    tagName?: keyof HTMLElementTagNameMap,
    className?: string,
    attrs?: Record<string, string>,
    onClick?: (dp: BSDatepicker) => void
}

export declare type BSDatepickerButtonPresets = 'clear' | 'today';

export declare type BSDatepickerPosition = 'left' | 'left top' | 'left bottom' | 'top' | 'top left' | 'top right' | 'right' | 'right top' | 'right bottom' | 'bottom' | 'bottom left' | 'bottom right';
export declare type BSDatepickerViews = 'days' | 'months' | 'years';
export declare type BSDatepickerViewsSingle = 'day' | 'month' | 'year';
export declare type BSDatepickerDate = string | number | Date;
export declare type BSDatepickerNavEntry = string | ((dp: BSDatepicker) => string);
export declare type BSDatepickerDecade = [number, number];
export declare type BSDatepickerPositionCallback = (
    {
        $datepicker,
        $target,
        $pointer,
        isViewChange,
        done
    }: {
        $datepicker: HTMLDivElement,
        $target: HTMLInputElement,
        $pointer: HTMLElement,
        isViewChange: boolean,
        done: () => void
    }) => void | (() => void)

export declare type BSDatepickerOptions = {
    classes: string
    inline: boolean,
    locale: Partial<BSDatepickerLocale>,
    startDate: BSDatepickerDate,
    firstDay: number,
    isMobile: boolean,
    visible: boolean,
    weekends: [number, number],
    dateFormat: string | ((d: Date) => string),
    altField: BSDatepickerSelector,
    altFieldDateFormat: string,
    toggleSelected: boolean,
    keyboardNav: boolean,
    selectedDates: BSDatepickerDate[] | false,
    container: BSDatepickerSelector,
    position: BSDatepickerPosition | BSDatepickerPositionCallback,
    offset: number,
    view: BSDatepickerViews,
    minView: BSDatepickerViews,
    showOtherMonths: boolean,
    selectOtherMonths: boolean,
    moveToOtherMonthsOnSelect: boolean,
    showOtherYears: boolean,
    selectOtherYears: boolean,
    moveToOtherYearsOnSelect: boolean,
    minDate: BSDatepickerDate | false,
    maxDate: BSDatepickerDate | false,
    disableNavWhenOutOfRange: true,
    multipleDates: number | true | false,
    multipleDatesSeparator: string,
    range: boolean,
    dynamicRange: boolean,
    buttons: BSDatepickerButtonPresets | BSDatepickerButton | (BSDatepickerButtonPresets | BSDatepickerButton)[] | false,
    monthsField: keyof BSDatepickerLocale,
    showEvent: string,
    autoClose: boolean,
    prevHtml: string,
    nextHtml: string,
    navTitles: {
        days?: BSDatepickerNavEntry,
        months?: BSDatepickerNavEntry,
        years?: BSDatepickerNavEntry
    },
    timepicker: boolean,
    onlyTimepicker: boolean,
    dateTimeSeparator: string,
    timeFormat: string,
    minHours: number,
    maxHours: number,
    minMinutes: number,
    maxMinutes: number,
    hoursStep: number,
    minutesStep: number,

    onSelect: ({ date, formattedDate, datepicker }: { date: Date | Date[], formattedDate: string | string[], datepicker: BSDatepicker }) => void,
    onChangeViewDate: ({ month, year, decade }: { month: number, year: number, decade: BSDatepickerDecade }) => void,
    onChangeView: (view: BSDatepickerViews) => void,
    onRenderCell: (params: { date: Date, cellType: BSDatepickerViewsSingle, datepicker: BSDatepicker }) => ({
        disabled?: boolean,
        classes?: string,
        html?: string
        attrs?: Record<string, string | number | undefined>
    } | void),
    onShow: (isAnimationComplete: boolean) => void,
    onHide: (isAnimationComplete: boolean) => void,
    onClickDayName: ({ dayIndex, datepicker }: { dayIndex: number, datepicker: BSDatepicker }) => void
}


declare class BSDatepicker<E extends HTMLElement = HTMLInputElement> {
    constructor(el: string | E, opts?: Partial<BSDatepickerOptions>)
    static defaults: BSDatepickerOptions
    static version: string
    static defaultGlobalContainerId: string
    static buildGlobalContainer: (id?: string) => void;
    show: () => void
    hide: () => void
    next: () => void
    prev: () => void
    selectDate: (date: BSDatepickerDate | BSDatepickerDate[], opts?: { updateTime?: boolean, silent?: boolean }) => void
    unselectDate: (date: BSDatepickerDate) => void
    clear: () => void
    formatDate: (date: BSDatepickerDate, format: string) => string
    destroy: () => void
    update: (newOpts: Partial<BSDatepickerOptions>) => void
    setCurrentView: (newView: BSDatepickerViews) => void
    setViewDate: (newViewDate: BSDatepickerDate) => void
    setFocusDate: (date: BSDatepickerDate | false, opts?: { viewDateTransition?: boolean }) => void
    up: (date?: BSDatepickerDate) => void
    down: (date?: BSDatepickerDate) => void

    $el: E
    $datepicker: HTMLDivElement
    viewDate: Date
    currentView: BSDatepickerViews
    selectedDates: Date[]
    focusDate: Date | false
    visible: boolean
}


export default BSDatepicker;
