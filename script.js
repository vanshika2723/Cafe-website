// Order total calculator
function updateTotal() {
    const espresso = 3.50 * (parseInt(document.getElementById('espresso-qty')?.value) || 0);
    const croissant = 4.00 * (parseInt(document.getElementById('croissant-qty')?.value) || 0);
    const latte = 4.50 * (parseInt(document.getElementById('latte-qty')?.value) || 0);
    const muffin = 3.00 * (parseInt(document.getElementById('muffin-qty')?.value) || 0);
    const total = espresso + croissant + latte + muffin;
    document.getElementById('total').textContent = total.toFixed(2);
}

// Attach to quantity inputs if on order page
document.addEventListener('DOMContentLoaded', function() {
    const qtyInputs = document.querySelectorAll('#order-form input[type="number"]');
    qtyInputs.forEach(input => input.addEventListener('input', updateTotal));
    updateTotal(); // Initial calc
});

// Form submission (logs to console; integrate with backend for real orders/reservations)
document.getElementById('order-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Order placed! We\'ll email you a confirmation.');
    console.log('Order data:', new FormData(e.target));
});
document.getElementById('reservation-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Reservation submitted! We\'ll contact you soon.');
    console.log('Form data:', new FormData(e.target));
});