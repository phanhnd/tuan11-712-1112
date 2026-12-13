document.addEventListener('DOMContentLoaded', () => {
    //Lay cac phan tu DOM
    const minRange = document.getElementById('min-range');
    const maxRange = document.getElementById('max-range');
    const minPriceDisplay = document.getElementById('min-price');
    const maxPriceDisplay = document.getElementById('max-price');
    const applyBtn = document.querySelector('.apply-btn');

    function formatMoney(value) {
        return Number(value).toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    }

    //ham cap nhat giao dien khi keo
    function updateSlider() {
        let minVal = parseInt(minRange.value);
        let maxVal = parseInt(maxRange.value);

        //Logic: khong cho phep Min vuot qua Max
        if(minVal > maxVal) {
            //Neu keo Min vuot Max, day Min ve lai sat Max
            minRange.value = maxVal; 
            minVal = maxVal; 
        }

        //Tuong tu cho max 
        if(maxVal < minVal) {
            maxRange.value = minVal; 
            maxVal = minVal; 
        }

        //Cap nhat text hien thi 
        minPriceDisplay.textContent = formatMoney(minVal);
        maxPriceDisplay.textContent = formatMoney(maxVal);
    }

    minRange.addEventListener('input', updateSlider);
    maxRange.addEventListener('input', updateSlider);

    //Khoi tao gia tri ban dau 
    updateSlider();

    //Xu ly nut Apply
    applyBtn.addEventListener('click', () => {
        const min = minRange.value; 
        const max = maxRange.value; 
        alert(`Dang loc san pham tu $${formatMoney(min)} den $${formatMoney(max)}`);
    })
})