function addClickableToPrevBtn() {
    let prevBtn = document.getElementById('prev-month-btn')

    if (prevBtn) {
        prevBtn.addEventListener('click', handlePrevBtnClick)
    }
    else{
        console.warn('Prev button not found on page.')
    }
}

function addClickableToNextBtn() {
    let nextBtn = document.getElementById('next-month-btn')

    if (nextBtn) {
        nextBtn.addEventListener('click', handleNextBtnClick)
    }
    else {
        console.warn('Next button not found on page.')
    }
}

function addClickableToCalendarDays() {
    let activeCalendarDays = document.querySelectorAll('.day-cell')

    activeCalendarDays.forEach(el => {
        el.addEventListener('click', handleCalendarDayClick)
    })
}

function addClickableToWeekTotals() {
    let weekTotals = document.querySelectorAll('.calendar-week-total')

    weekTotals.forEach(el => {
        el.addEventListener('click', handleWeekTotalsClick)
    })
}

function addHoverableToCells() {
    let cells = document.querySelectorAll('.day-cell, .calendar-week-total')

    cells.forEach(el => {
        el.addEventListener('mouseenter', handleCellMouseEnter)
        el.addEventListener('mouseleave', handleCellMouseLeave)
    })
}

