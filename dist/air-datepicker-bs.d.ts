declare type AirDatepickerBSSelector = string | HTMLElement;

export declare type AirDatepickerBSLocale = {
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

export declare type AirDatepickerBSButton = {
    content: string | ((dp: AirDatepickerBS) => string),
    tagName?: keyof HTMLElementTagNameMap,
    className?: string,
    attrs?: Record<string, string>,
    onClick?: (dp: AirDatepickerBS) => void
}

export declare type AirDatepickerBSButtonPresets = 'clear' | 'today';

export declare type AirDatepickerBSPosition = 'left' | 'left top' | 'left bottom' | 'top' | 'top left' | 'top right' | 'right' | 'right top' | 'right bottom' | 'bottom' | 'bottom left' | 'bottom right';
export declare type AirDatepickerBSViews = 'days' | 'months' | 'years';
export declare type AirDatepickerBSViewsSingle = 'day' | 'month' | 'year';
export declare type AirDatepickerBSDate = string | number | Date;
export declare type AirDatepickerBSNavEntry = string | ((dp: AirDatepickerBS) => string);
export declare type AirDatepickerBSDecade = [number, number];
export declare type AirDatepickerBSPositionCallback = (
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

export declare type AirDatepickerBSOptions = {
    classes: string
    inline: boolean,
    locale: Partial<AirDatepickerBSLocale>,
    startDate: AirDatepickerBSDate,
    firstDay: number,
    isMobile: boolean,
    visible: boolean,
    weekends: [number, number],
    dateFormat: string | ((d: Date) => string),
    altField: AirDatepickerBSSelector,
    altFieldDateFormat: string,
    toggleSelected: boolean,
    keyboardNav: boolean,
    selectedDates: AirDatepickerBSDate[] | false,
    container: AirDatepickerBSSelector,
    position: AirDatepickerBSPosition | AirDatepickerBSPositionCallback,
    offset: number,
    view: AirDatepickerBSViews,
    minView: AirDatepickerBSViews,
    showOtherMonths: boolean,
    selectOtherMonths: boolean,
    moveToOtherMonthsOnSelect: boolean,
    showOtherYears: boolean,
    selectOtherYears: boolean,
    moveToOtherYearsOnSelect: boolean,
    minDate: AirDatepickerBSDate | false,
    maxDate: AirDatepickerBSDate | false,
    disableNavWhenOutOfRange: true,
    multipleDates: number | true | false,
    multipleDatesSeparator: string,
    range: boolean,
    dynamicRange: boolean,
    buttons: AirDatepickerBSButtonPresets | AirDatepickerBSButton | (AirDatepickerBSButtonPresets | AirDatepickerBSButton)[] | false,
    monthsField: keyof AirDatepickerBSLocale,
    showEvent: string,
    autoClose: boolean,
    prevHtml: string,
    nextHtml: string,
    navTitles: {
        days?: AirDatepickerBSNavEntry,
        months?: AirDatepickerBSNavEntry,
        years?: AirDatepickerBSNavEntry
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

    onSelect: ({ date, formattedDate, datepicker }: { date: Date | Date[], formattedDate: string | string[], datepicker: AirDatepickerBS }) => void,
    onChangeViewDate: ({ month, year, decade }: { month: number, year: number, decade: AirDatepickerBSDecade }) => void,
    onChangeView: (view: AirDatepickerBSViews) => void,
    onRenderCell: (params: { date: Date, cellType: AirDatepickerBSViewsSingle, datepicker: AirDatepickerBS }) => ({
        disabled?: boolean,
        classes?: string,
        html?: string
        attrs?: Record<string, string | number | undefined>
    } | void),
    onShow: (isAnimationComplete: boolean) => void,
    onHide: (isAnimationComplete: boolean) => void,
    onClickDayName: ({ dayIndex, datepicker }: { dayIndex: number, datepicker: AirDatepickerBS }) => void
}


declare class AirDatepickerBS<E extends HTMLElement = HTMLInputElement> {
    constructor(el: string | E, opts?: Partial<AirDatepickerBSOptions>)
    static defaults: AirDatepickerBSOptions
    static version: string
    static defaultGlobalContainerId: string
    static buildGlobalContainer: (id?: string) => void;
    show: () => void
    hide: () => void
    next: () => void
    prev: () => void
    selectDate: (date: AirDatepickerBSDate | AirDatepickerBSDate[], opts?: { updateTime?: boolean, silent?: boolean }) => void
    unselectDate: (date: AirDatepickerBSDate) => void
    clear: () => void
    formatDate: (date: AirDatepickerBSDate, format: string) => string
    destroy: () => void
    update: (newOpts: Partial<AirDatepickerBSOptions>) => void
    setCurrentView: (newView: AirDatepickerBSViews) => void
    setViewDate: (newViewDate: AirDatepickerBSDate) => void
    setFocusDate: (date: AirDatepickerBSDate | false, opts?: { viewDateTransition?: boolean }) => void
    up: (date?: AirDatepickerBSDate) => void
    down: (date?: AirDatepickerBSDate) => void

    $el: E
    $datepicker: HTMLDivElement
    viewDate: Date
    currentView: AirDatepickerBSViews
    selectedDates: Date[]
    focusDate: Date | false
    visible: boolean
}


export default AirDatepickerBS;
