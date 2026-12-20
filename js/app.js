const form = document.querySelector('form');
const numberCheck = "0123456789";
let check = true;
form.addEventListener('submit', function(event) {
    event.preventDefault();
    const number = document.querySelector('#number').value.trim();
    const digits = number.length;
    for (let i = 0; i < number.length; i++) {
        if(!numberCheck.includes(number[i])) {
            check = false;
            break;
        }
    }
    if (number === '') {
        showError('Please enter your number.');
    }
    else if (check === false) {
        showError('Please only enter numbers.');
    }
    else if (!(digits === 10)) {
        showError('Please enter 10 digits.');
    } else {
        showSuccess('Thank you! We have received your order.');
    }
});
function showError(text) {
    const msg = document.getElementById('form-message');
    msg.textContent = text;
    msg.className = 'error';
}
function showSuccess(text) {
    const msg = document.getElementById('form-message');
    msg.textContent = text;
    msg.className = 'success';
}
async function loadUsers(){
    const chefs = document.getElementById('btn')
    chefs.textContent = "Loading...";
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) throw new Error("Request failed");
        const chefs = await response.json();
        render(chefs);
    } catch (err) {
        chefs.textContent = "We're having trouble loading our chef roster right now. Please check back soon!";
    }
}