
//on sar haruulan 
var nav = document.querySelector('nav');
if (nav) {
    var tsag = new Date();
    var ognoo = 'Өнөөдөр: ' + tsag.getFullYear() + ' оны ' + (tsag.getMonth() + 1) + ' сарын ' + tsag.getDate();
    var zuraas = document.querySelector('nav ~ hr') || nav;
    zuraas.insertAdjacentHTML('afterend', '<div class="ognoo">' + ognoo + '</div>');
}
//zurag deeshlen garj irhed
document.querySelectorAll('.card, .box, .delgerengui, .davuu, .d1, .zurguud img').forEach(function (element, i) {
    element.animate(
        [{ opacity: 0, transform: 'translateY(40px)' }, { opacity: 1, transform: 'none' }],
        { duration: 700, delay: i * 100, fill: 'backwards' }
    );
});

// oeson huudsig todorhoilon 
var odoo = decodeURIComponent(location.pathname.split('/').pop());
document.querySelectorAll('nav ul a').forEach(function (a) {
    if (a.getAttribute('href') == odoo) a.classList.add('idevhtei');
});
