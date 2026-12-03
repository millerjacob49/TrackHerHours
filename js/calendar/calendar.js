const ENTER_INSTRUCTION_DIV = '<div class="row enter-instruction d-none"><div class="col"><span>Enter Hours</span></div></div>'

function init() {
    document.addEventListener('DOMContentLoaded', () => {
        const today = new Date()
        const year = today.getFullYear()
        const month = today.getMonth()

        assignMonthSelect(year, month)
        renderCalendar(year, month)
        addClickableToPrevBtn()
        addClickableToNextBtn()
        addClickableToCalendarDays()
        addClickableToWeekTotals()
        addHoverableToCells()
    })
}

function refreshCalendar(year, month) {
    // really dont need a monthname
    assignMonthSelect(year, month)
    renderCalendar(year, month)
    addClickableToCalendarDays()
    addClickableToWeekTotals()
    addHoverableToCells()
}

function getCalendarHeader() {
    return `
            <div class="header row text-center bg-light" style="height:2em">
                <div class="col border">SUN</div>
                <div class="col border">MON</div>
                <div class="col border">TUE</div>
                <div class="col border">WED</div>
                <div class="col border">THU</div>
                <div class="col border">FRI</div>
                <div class="col border">SAT</div>
                <div class="col-2 border">WEEKLY TOTALS</div>
            </div>
            `
}

function assignMonthSelect(year, month) {
    let display = document.getElementById('month-display')
    display.innerHTML = `${month+1} ${year}`

    display.dataset.month = month
    display.dataset.year = year
}

function getCalendarGrid(year, month) {
    const firstDayOfMonth = new Date(year, month, 1)
    const lastDayOfMonth = new Date(year, month + 1, 0)

    const startDate = new Date(firstDayOfMonth)
    startDate.setDate(startDate.getDate() - firstDayOfMonth.getDay())

    const endDate = new Date(lastDayOfMonth)
    endDate.setDate(endDate.getDate() + (6 - lastDayOfMonth.getDay()))

    const days = []
    const current = new Date(startDate)
    const todayStr = new Date().toDateString()

    while (current <= endDate) {
        days.push({
            date: new Date(current),
            dayNumber: current.getDate(),
            isCurrentMonth: current.getMonth() === month,
            isToday: current.toDateString() === todayStr,
            isoString: `${current.getFullYear()}-${String(current.getMonth() + 1).padStart(2, '0')}-${String(current.getDate()).padStart(2, '0')}`
        });
        current.setDate(current.getDate() + 1);
    }

    return days;
}

function getDivCellHTML(day) {
    return `<div 
                class="col border day-cell ${day.isCurrentMonth ? '' : 'other-month'} ${day.isToday ? 'isToday' : ''}"
                data-date="${day.isoString}"
            >
                <div class="row">
                    ${day.isToday ? '<div class="col text-start today-badge">Today</div>' : ''}
                    <div class="col text-end">${day.dayNumber}</div>
                </div>
                ${ENTER_INSTRUCTION_DIV}
                <div id="mypopover" popover>${day.isoString}</div>
            </div>
    `
}

function renderCalendar(year, month) {
    const calendarEl = document.getElementById('calendar-body')
    const days = getCalendarGrid(year, month)

    const weeks = []
    for (let i = 0; i < days.length; i += 7) {
        weeks.push(days.slice(i, i + 7))
    }
    calendarEl.insertAdjacentHTML('beforeend',
        getCalendarHeader()
        +
        weeks.map(week => `
            <div class="row">
                ${week.map(day => `
                    ${getDivCellHTML(day)}
                `).join('')}
                <div class="col-2 calendar-week-total border">
                    ${ENTER_INSTRUCTION_DIV} 
                    <div id="mypopover" popover>${week}</div>
                </div>
            </div>
        `).join('')
    )
}