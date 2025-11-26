import React, {useState, useEffect} from 'react';

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([ {from: 'bot', text: 'Hi! I am Cyan Bot. How can I help with your device?'} ]);
  const [input, setInput] = useState('');

  async function sendMessage() {
    if (!input.trim()) return;
    const userMsg = {from: 'user', text: input};
    setMessages(m=>[...m, userMsg]);
    setInput('');
    try {
      const resp = await fetch('/api/chat', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({message: userMsg.text})
      });
      const data = await resp.json();
      const botText = data.reply || 'Sorry, no reply.';
      setMessages(m=>[...m, {from:'bot', text: botText}]);
    } catch (e) {
      setMessages(m=>[...m, {from:'bot', text: 'Error contacting chat service.'}]);
    }
  }

  return (
    <div style={{position:'fixed', right:16, bottom:16, zIndex:999}}>
      {open ? (
        <div style={{width:320, height:420, boxShadow:'0 6px 24px rgba(0,0,0,0.2)', borderRadius:12, background:'#fff', display:'flex', flexDirection:'column'}}>
          <div style={{padding:12, borderBottom:'1px solid #eee', fontWeight:600}}>Cyan Bot</div>
          <div style={{flex:1, padding:12, overflowY:'auto'}}>
            {messages.map((m,i)=>(<div key={i} style={{marginBottom:8, textAlign: m.from==='user' ? 'right' : 'left'}}><div style={{display:'inline-block', padding:8, borderRadius:8, background: m.from==='user' ? '#dcf8c6' : '#f1f1f1'}}>{m.text}</div></div>))}
          </div>
          <div style={{padding:8, borderTop:'1px solid #eee', display:'flex', gap:8}}>
            <input value={input} onChange={e=>setInput(e.target.value)} style={{flex:1, padding:8}} placeholder="Type your question..." />
            <button onClick={sendMessage} style={{padding:'8px 12px'}}>Send</button>
          </div>
        </div>
      ) : (
        <button onClick={()=>setOpen(true)} style={{padding:12, borderRadius:999, background:'#00bcd4', color:'#fff', boxShadow:'0 4px 12px rgba(0,0,0,0.2)'}}>Chat</button>
      )}
    </div>
  );
}

export default function App(){
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookings, setBookings] = useState([]);

  useEffect(()=>{
    const b = JSON.parse(localStorage.getItem('cyan_bookings') || '[]');
    setBookings(b);
  },[]);

  function saveBooking(booking){
    const b = JSON.parse(localStorage.getItem('cyan_bookings') || '[]');
    b.push(booking);
    localStorage.setItem('cyan_bookings', JSON.stringify(b));
    setBookings(b);
    alert('Booking saved locally. On production this will post to the server.');
    setBookingOpen(false);
  }

  return (
    <div style={{fontFamily:'Inter, sans-serif', padding:24}}>
      <header style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <div style={{display:'flex', gap:12, alignItems:'center'}}>
          <div style={{width:48,height:48, borderRadius:8, background:'linear-gradient(135deg,#06b6d4,#3b82f6)', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700}}>CM</div>
          <div>
            <div style={{fontWeight:700}}>Cyan Mobiles</div>
            <div style={{fontSize:12, color:'#666'}}>Doorstep mobile services — Chennai</div>
          </div>
        </div>
        <div style={{display:'flex', gap:12, alignItems:'center'}}>
          <a href="/admin" style={{padding:'8px 12px', border:'1px solid #ddd', borderRadius:8}}>Admin</a>
          <a href="#" style={{padding:'8px 12px', background:'#06b6d4', color:'#fff', borderRadius:8}}>Call: +91 44 1234 5678</a>
        </div>
      </header>

      <main style={{marginTop:24}}>
        <section style={{background:'linear-gradient(90deg,#06b6d4 0,#3b82f6 100%)', color:'#fff', padding:24, borderRadius:12}}>
          <h1 style={{fontSize:28, margin:0}}>Doorstep mobile repair & accessories — Chennai</h1>
          <p>Book pickups, get repairs with warranty, and order accessories.</p>
          <div style={{marginTop:12}}>
            <button onClick={()=>setBookingOpen(true)} style={{padding:'10px 14px', borderRadius:8, background:'#fff', color:'#06b6d4'}}>Book a Pickup</button>
          </div>
        </section>

        <section style={{marginTop:20}}>
          <h2>Recent bookings (local demo)</h2>
          <ul>
            {bookings.map((b,i)=>(<li key={i}>{b.name} — {b.service} — {b.date} {b.time}</li>))}
          </ul>
        </section>
      </main>

      {bookingOpen && (
        <div style={{position:'fixed', left:0, right:0, top:0, bottom:0, background:'rgba(0,0,0,0.4)', display:'flex', alignItems:'center', justifyContent:'center'}}>
          <div style={{background:'#fff', padding:20, borderRadius:12, width:420}}>
            <h3>Book pickup</h3>
            <BookingForm onCancel={()=>setBookingOpen(false)} onSave={saveBooking} />
          </div>
        </div>
      )}

      <footer style={{marginTop:40, color:'#666'}}>
        © {new Date().getFullYear()} Cyan Mobiles — Chennai
      </footer>

      <Chatbot />
    </div>
  )
}

function BookingForm({onCancel,onSave}){
  const [form,setForm] = React.useState({name:'', phone:'', address:'', date:'', time:''});
  return (
    <div style={{display:'grid', gap:8}}>
      <input placeholder="Full name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
      <input placeholder="Phone" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} />
      <input placeholder="Address" value={form.address} onChange={e=>setForm({...form,address:e.target.value})} />
      <div style={{display:'flex', gap:8}}>
        <input type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})} />
        <input type="time" value={form.time} onChange={e=>setForm({...form,time:e.target.value})} />
      </div>
      <div style={{display:'flex', gap:8, justifyContent:'flex-end'}}>
        <button onClick={onCancel}>Cancel</button>
        <button onClick={()=>onSave({...form,service:'General Check'})} style={{background:'#06b6d4', color:'#fff', padding:'8px 12px'}}>Confirm</button>
      </div>
    </div>
  )
}
