import { isDateBigger, isDateSmaller, getLeadingZeroNum } from "./utils";

function sum(list) {
    return (list || []).reduce((a, b) => a + b, 0);
}

export function daysInMonth(year, month) {
    [year, month] = fixYearAndMonth(year, month);
    return bsCalendarData[year.toString()][month - 1];
}

function dateFromDate(date) {
    let y = date.getFullYear();
    let m = getLeadingZeroNum(date.getMonth() + 1);
    let d = getLeadingZeroNum(date.getDate());

    return new Date(`${y}-${m}-${d}T00:00:00`);
}

export function ad2bs(date) {
    const minDate = minADDate(), maxDate = maxADDate();

    if (isDateSmaller(date, minDate) || isDateBigger(date, maxDate)) {
        throw new Error('Date out of conversion range: ' + date.toDateString());
    }

    let days_diff = Math.floor((date - AD_DATE_START) / (86400 * 1000)) + 1;

    let [bs_year, bs_month, bs_day] = [...bsDateStart];

    while (days_diff > 0) {
        let days_in_bs_year = sum(bsCalendarData[bs_year.toString()]);

        if (days_diff <= days_in_bs_year) {

            for (let month = 1; month <= 12; month++) {
                let days_in_bs_month = daysInMonth(bs_year, month);

                if (days_diff <= days_in_bs_month) {
                    bs_day = days_diff;
                    bs_month = month;
                    days_diff = 0;
                    break;

                } else {
                    bs_month += 1;
                    days_diff -= days_in_bs_month;
                }
            }

        } else {
            bs_year += 1;
            days_diff -= days_in_bs_year;
        }
    }

    let result = {
        year: bs_year,
        month: bs_month,
        date: bs_day,
    }

    return result;
}

export function bs2ad(bsYear, bsMonth, bsDate) {
    let [year, month, date] = fixBsDate(bsYear, bsMonth, bsDate);

    if (month < 1 || month > 12) {
        throw new Error(`Invalid BS date: ${bsYear}-${bsMonth}-${bsDate}`);
    }

    const startDate = new Date(AD_DATE_START.getFullYear(), AD_DATE_START.getMonth(), AD_DATE_START.getDate());

    let days_since_begining = 0;
    let timestamp;

    for (let y = bsDateStart[0]; y < year; y++) {
        days_since_begining += sum(bsCalendarData[y.toString()]);
    }

    days_since_begining += sum(
        (bsCalendarData[year.toString()] || []).slice(0, month - 1)
    )

    days_since_begining += (date - 1);

    timestamp = startDate.getTime() + (days_since_begining * 86400 * 1000);

    const result = new Date(timestamp);
    
    // console.log('bs - ad', {year, month, date, result});
    
    return result;
}

function fixYearAndMonth(year, month) {
    let monthSign;
    let yearFactor;

    if (month <= 0) {
        yearFactor = Math.ceil((Math.abs(month) + 1) / 12);
        monthSign = -1;
        month = (month + (12 * yearFactor));
    } else {
        monthSign = 1;
        yearFactor = Math.floor((month - 1) / 12);
        month = ((month - 1) % 12) + 1;
    }

    if (month === 0) {
        month = 12;
        yearFactor += 1;
    }

    if (monthSign == 1) {
        year += yearFactor;
    } else {
        year -= yearFactor;
    }

    return [year, month];
}

function fixBsDate(year, month, date) {
    [year, month] = fixYearAndMonth(year, month);

    let mashanta = daysInMonth(year, month);

    if (date > mashanta) {
        return fixBsDate(year, month + 1, date - mashanta);
    } else if (date <= 0) {
        let mashanta = daysInMonth(year, month - 1);
        return fixBsDate(year, month - 1, mashanta - Math.abs(date));
    }

    return [year, month, date];
}

export function minADDate() {
    return AD_DATE_START;
}

export function maxADDate() {
    let year = Number(Object.keys(bsCalendarData).pop());
    let month = 12;
    return bs2ad(year, month, daysInMonth(year, month));
}

export function minBSDate() {
    return bsDateStart;
}

export function maxBSDate() {
    let year = Number(Object.keys(bsCalendarData).pop());
    let month = 12;
    let date = daysInMonth(year, month);

    return [year, month, date];
}

export function clampBSDate(year, month, date) {

    const [maxYear, maxMonth, maxDate] = maxBSDate();
    const [minYear, minMonth, minDate] = minBSDate();

    if (
        (year > maxYear) ||
        (year == maxYear && month > maxMonth) ||
        (year == maxYear && month == maxMonth && date > maxDate)
    ) {
        return [maxYear, maxMonth, maxDate];
    }

    if (
        (year < minYear) ||
        (year == minYear && month < minMonth) ||
        (year == minYear && month == minMonth && date < minDate)
    ) {
        return [minYear, minMonth, minDate];
    }

    return fixBsDate(year, month, date);
}

const AD_DATE_START = dateFromDate(new Date("1933-04-13")); // April 13, 1933
const bsDateStart = [1990, 1, 1];
const bsCalendarData = {
    "1990": [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    "1991": [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
    "1992": [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
    "1993": [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    "1994": [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    "1995": [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
    "1996": [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
    "1997": [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    "1998": [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    "1999": [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    "2000": [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
    "2001": [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    "2002": [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    "2003": [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    "2004": [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
    "2005": [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    "2006": [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    "2007": [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    "2008": [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 29, 31],
    "2009": [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    "2010": [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    "2011": [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    "2012": [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
    "2013": [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    "2014": [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    "2015": [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    "2016": [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
    "2017": [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    "2018": [31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    "2019": [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
    "2020": [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
    "2021": [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    "2022": [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
    "2023": [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
    "2024": [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
    "2025": [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    "2026": [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    "2027": [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
    "2028": [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    "2029": [31, 31, 32, 31, 32, 30, 30, 29, 30, 29, 30, 30],
    "2030": [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    "2031": [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
    "2032": [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    "2033": [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    "2034": [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    "2035": [30, 32, 31, 32, 31, 31, 29, 30, 30, 29, 29, 31],
    "2036": [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    "2037": [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    "2038": [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    "2039": [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
    "2040": [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    "2041": [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    "2042": [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    "2043": [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
    "2044": [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    "2045": [31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    "2046": [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    "2047": [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
    "2048": [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    "2049": [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
    "2050": [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
    "2051": [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
    "2052": [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    "2053": [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
    "2054": [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
    "2055": [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    "2056": [31, 31, 32, 31, 32, 30, 30, 29, 30, 29, 30, 30],
    "2057": [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    "2058": [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
    "2059": [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    "2060": [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    "2061": [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    "2062": [30, 32, 31, 32, 31, 31, 29, 30, 29, 30, 29, 31],
    "2063": [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    "2064": [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    "2065": [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    "2066": [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 29, 31],
    "2067": [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    "2068": [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    "2069": [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    "2070": [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
    "2071": [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    "2072": [31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    "2073": [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    "2074": [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
    "2075": [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    "2076": [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
    "2077": [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
    "2078": [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
    "2079": [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    "2080": [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
    "2081": [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
    "2082": [31, 31, 32, 31, 31, 30, 30, 30, 29, 30, 30, 30],
    "2083": [31, 31, 32, 31, 31, 30, 30, 30, 29, 30, 30, 30],
    "2084": [31, 31, 32, 31, 31, 30, 30, 30, 29, 30, 30, 30],
    "2085": [31, 32, 31, 32, 30, 31, 30, 30, 29, 30, 30, 30],
    "2086": [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 30, 30],
    "2087": [31, 31, 32, 31, 31, 31, 30, 29, 30, 30, 30, 30],
    "2088": [30, 31, 32, 32, 30, 31, 30, 30, 29, 30, 30, 30],
    "2089": [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 30, 30],
    "2090": [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 30, 30],
    "2091": [31, 31, 32, 31, 31, 31, 30, 30, 29, 30, 30, 30],
    "2092": [30, 31, 32, 32, 31, 30, 30, 30, 29, 30, 30, 30],
    "2093": [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 30, 30],
    "2094": [31, 31, 32, 31, 31, 30, 30, 30, 29, 30, 30, 30],
    "2095": [31, 31, 32, 31, 31, 31, 30, 29, 30, 30, 30, 30],
    "2096": [30, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    "2097": [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 30, 30],
    "2098": [31, 31, 32, 31, 31, 31, 29, 30, 29, 30, 29, 31],
    "2099": [31, 31, 32, 31, 31, 31, 30, 29, 29, 30, 30, 30],
    "2100": [31, 32, 31, 32, 30, 31, 30, 29, 30, 29, 30, 30],
};