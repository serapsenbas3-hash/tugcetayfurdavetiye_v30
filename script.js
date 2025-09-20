
/* Countdown to 2025-10-04 19:00 local time */
function startCountdown(id, target) {
  const el = document.getElementById(id);
  function tick(){
    const now = new Date();
    const diff = target - now;
    if(diff <= 0){ el.innerHTML = "<div>0 gün 0 saat 0 dakika</div>"; clearInterval(timer); return;}
    const days = Math.floor(diff/ (1000*60*60*24));
    const hours = Math.floor((diff % (1000*60*60*24)) / (1000*60*60));
    const mins = Math.floor((diff % (1000*60*60)) / (1000*60));
    el.innerHTML = '<div class="item"><div class="num">'+days+'</div><div>gün</div></div>' +
                   '<div class="item"><div class="num">'+hours+'</div><div>saat</div></div>' +
                   '<div class="item"><div class="num">'+mins+'</div><div>dakika</div></div>';
  }
  tick();
  const timer = setInterval(tick, 60000);
}

document.addEventListener('DOMContentLoaded', function(){
  // target date in local timezone: 2025-10-04 19:00
  const target = new Date(2025, 9, 4, 19, 0, 0); // month index 9 = October
  startCountdown('countdown', target);
});
