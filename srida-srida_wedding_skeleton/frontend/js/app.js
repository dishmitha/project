const API = '/api'; // if backend serves frontend, otherwise replace with full backend URL

async function fetchEvents(){
  const wrap = document.getElementById('eventsList');
  try{
    const res = await fetch(API + '/events');
    const data = await res.json();
    if(!Array.isArray(data)) { wrap.innerText = 'No events'; return; }
    wrap.innerHTML = data.map(ev => `<div class="event"><strong>${ev.title}</strong> — ${ev.date?new Date(ev.date).toLocaleDateString():'TBA'}<br/><small>${ev.venue||''}</small></div>`).join('');
  }catch(e){
    wrap.innerText = 'Failed to load events';
    console.error(e);
  }
}

document.getElementById('eventForm').addEventListener('submit', async (e)=>{
  e.preventDefault();
  const f = e.target;
  const body = { title: f.title.value, date: f.date.value || null, venue: f.venue.value, description: f.description.value };
  const msg = document.getElementById('createMsg');
  try{
    const res = await fetch(API + '/events', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body) });
    if(!res.ok) { const err = await res.json(); msg.innerText = 'Error: ' + (err.error||res.statusText); return; }
    msg.innerText = 'Event created';
    f.reset();
    fetchEvents();
  }catch(err){
    msg.innerText = 'Failed to create event';
  }
});

// init
fetchEvents();
