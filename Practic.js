const numbers = {
  '0': [
    '*****', 
    '*   *', 
    '*   *', 
    '*   *',
    '*****'  
  ],
  '1': [
    '    *', 
    '    *', 
    '    *', 
    '    *', 
    '    *'
  ],
  '2': [
    '*****', 
    '    *', 
    '*****', 
    '*    ', 
    '*****'
  ],
  '3': [
    '*****', 
    '    *', 
    '*****', 
    '    *', 
    '*****'
  ],
  '4': [
    '*   *', 
    '*   *', 
    '*****', 
    '    *', 
    '    *'
  ],
  '5': [
    '*****', 
    '*    ', 
    '*****', 
    '    *', 
    '*****'
  ],
  '6': [
    '*****', 
    '*    ', 
    '*****', 
    '*   *', 
    '*****'
  ],
  '7': [
    '***** ', 
    '    *', 
    '    *', 
    '    *', 
    '    *'
  ],
  '8': [
    '*****', 
    '*   *', 
    '*****', 
    '*   *', 
    '*****'
  ],
  '9': [
    '*****', 
    '*   *', 
    '*****', 
    '    *', 
    '*****'
  ]
};

function getUserDate () {
    const day = 1 //parseInt(prompt("Введите день вашего рождения (от 1 до 31)"), 10);
    const month = 11 //parseInt(prompt("Теперь введите месяц рождения(от 1 до 12)"), 10);
    const year = 2000 //parseInt(prompt("И наконец год вашего рождения"), 10);
    
    if (isNaN(day) || isNaN(month) || isNaN(year)) {
        console.error("ВВедите корректное значение");
        return null;
    }

    return {day, month, year};
};

function getWeekdayName(date) {
    const days = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
    return days[date.getDay()];
};

function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
};

function calculateAge(birthDate) {
   const today = new Date();
   let age = today.getFullYear() - birthDate.getFullYear();
   const monthDiff = today.getMonth() - birthDate.getMonth();
   if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
   }
   return age;
}


function printStarDate(day, month, year) {
   const dayStr = String(day).padStart(2, '0');
   const monthStr = String(month).padStart(2, '0');
   const yearStr = String(year);
   const dateString = `${dayStr}.${monthStr}.${yearStr}`;
   const outputLines = [];

   for (let line = 0; line < numbers['0'].length; line++) {
      let outputLine = '';
      for (let char of dateString) {
         if (char === '.') {
            outputLine += '. ';
         } else {
            outputLine += numbers[char][line] + ' ';
         }
      }
      outputLines.push(outputLine);
   }

   console.log("\nВаша дата рождения в стиле табло:");
   outputLines.forEach(line => console.log(line));
}


const userDate = getUserDate();
if (!userDate) process.exit();

const { day, month, year } = userDate;
const birthDate = new Date(year, month - 1, day);

if (isNaN(birthDate.getTime())) {
   console.error("Ошибка: введённая дата не существует.");
} else {
   console.log(`День недели: ${getWeekdayName(birthDate)}`);
   console.log(`Год ${year} был ${isLeapYear(year) ? "високосным" : "невисокосным"}`);
   console.log(`Вам сейчас ${calculateAge(birthDate)} лет`);
   
   printStarDate(day, month, year);
}



