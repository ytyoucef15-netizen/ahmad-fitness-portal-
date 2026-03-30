// حاسبة السعرات البسيطة
let totalCals = 0;
function addCalories() {
    let mealInput = document.getElementById('meal-cal');
    if(mealInput.value > 0) {
        totalCals += parseInt(mealInput.value);
        document.getElementById('total-val').innerText = totalCals;
        mealInput.value = ''; // تفريغ الخانة بعد الإضافة
    }
}

// مصفوفة العبارات التحفيزية بالإنجليزية
const quotes = [
    "DIFFICULT DOESN'T MEAN IMPOSSIBLE.",
    "TRAIN LIKE A BEAST, LOOK LIKE A KING.",
    "YOUR ONLY LIMIT IS YOU.",
    "NO EXCUSES, ONLY RESULTS."
];

// تغيير العبارة التحفيزية عشوائياً عند كل دخول
window.onload = function() {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    document.getElementById('quote').innerText = `"${randomQuote}"`;
};