function handlePrevBtnClick(event) {
    let monthSelect = document.getElementById('month-display')

    let curYear = monthSelect.dataset.year
    let curMonth = monthSelect.dataset.month

    curMonth--
    if (curMonth < 0) {
        curMonth = 11
        curYear--
    }

    //TODO: fix naming here
    refreshCalendar(curYear, curMonth)
}

function handleNextBtnClick(event) {

}

function handleCellMouseEnter(event) {
    // multiple cases here...
    // 1. regular cell, hours
    // 2. regular cell, no hours
    // 3. week-total cell

    let cell = event.currentTarget
    if (cell.classList.contains('has-hours')) {

    }
    else {
        let enterHoursEl = cell.querySelector('.enter-instruction')
        enterHoursEl.classList.remove('d-none')
        cell.querySelector('#mypopover').showPopover()
    }
}

function handleCellMouseLeave(event) {
    let cell = event.currentTarget
    if (cell.classList.contains('has-hours')) {

    }
    else {
        let enterHoursEl = cell.querySelector('.enter-instruction')
        enterHoursEl.classList.add('d-none')
        cell.querySelector('#mypopover').hidePopover()
    }
}

function handleCalendarDayClick(event) {
    // this is gonna display a modal
    alert('This will eventually display a [Day Hours] modal')
}

function handleWeekTotalsClick(event) {
    // this is gonna display a modal
    alert('This will eventually display a [Week Totals] modal')
}