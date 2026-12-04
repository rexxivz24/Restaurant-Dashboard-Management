import React, { useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  LayoutDashboard, UtensilsCrossed, CalendarDays, ClipboardList, Users, Settings,
  Search, ShoppingBag, ArrowRight, Plus, Minus, Clock3, Check, ChefHat, Bell,
  Armchair, Receipt, TrendingUp, MoreHorizontal, ChevronRight, Menu, X,
  Coffee, Flame, Leaf, Star, CircleDollarSign, LogOut, Package, BarChart3,
  CheckCircle2, CircleAlert, QrCode, Send, Filter, Eye, Pencil, Trash2
} from 'lucide-react'
import './style.css'
import { supabase } from './supabase.js'

const initialMenu = [
  { id: 1, name: 'Truffle Mushroom Bruschetta', category: 'Starters', price: 249, desc: 'Toasted sourdough, wild mushrooms, truffle oil', tag: 'Bestseller', veg: true, image: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=900' },
  { id: 2, name: 'Crispy Lotus Stem', category: 'Starters', price: 219, desc: 'Honey chilli glaze, toasted sesame', tag: 'Chef’s pick', veg: true, image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=900' },
  { id: 3, name: 'Classic Margherita Pizza', category: 'Mains', price: 349, desc: 'San Marzano tomato, mozzarella, fresh basil', tag: '', veg: true, image: 'https://images.unsplash.com/photo-1579751626657-72bc17010498?w=900' },
  { id: 4, name: 'Paneer Tikka Bowl', category: 'Mains', price: 329, desc: 'Charred paneer, herbed rice, mint yoghurt', tag: 'Popular', veg: true, image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=900' },
  { id: 5, name: 'Creamy Tuscan Pasta', category: 'Mains', price: 379, desc: 'Penne, sun-dried tomato, parmesan', tag: '', veg: true, image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=900' },
  { id: 6, name: 'Grilled Herb Chicken', category: 'Mains', price: 429, desc: 'Herb butter, seasonal vegetables', tag: '', veg: false, image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=900' },
  { id: 7, name: 'Molten Chocolate Cake', category: 'Desserts', price: 229, desc: 'Warm chocolate centre, vanilla gelato', tag: 'Bestseller', veg: true, image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=900' },
  { id: 8, name: 'Classic Tiramisu', category: 'Desserts', price: 249, desc: 'Espresso-soaked sponge, mascarpone', tag: '', veg: true, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=900' },
  { id: 9, name: 'Iced Spanish Latte', category: 'Drinks', price: 179, desc: 'Double espresso, milk, condensed milk', tag: 'Popular', veg: true, image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=900' },
  { id: 10, name: 'Citrus Cooler', category: 'Drinks', price: 149, desc: 'Fresh orange, lime, sparkling water', tag: '', veg: true, image: 'https://images.unsplash.com/photo-1513558161293-cfaf765edfd4?w=900' },
  { id: 11, name: 'Masala Fries', category: 'Sides', price: 159, desc: 'Crispy fries, house spice blend', tag: '', veg: true, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=900' },
  { id: 12, name: 'Garlic Bread', category: 'Sides', price: 139, desc: 'Toasted baguette, garlic herb butter', tag: '', veg: true, image: 'https://images.unsplash.com/photo-1619531040576-f9416740661e?w=900' },
]
const initialOrders = [
  { id: 'AUR-1042', table: 4, items: [{name:'Classic Margherita Pizza',qty:1},{name:'Iced Spanish Latte',qty:2}], note:'One latte with oat milk', status:'New', time:'2 min ago', total:707 },
  { id: 'AUR-1041', table: 2, items: [{name:'Paneer Tikka Bowl',qty:2},{name:'Citrus Cooler',qty:1}], note:'Less spicy', status:'Preparing', time:'7 min ago', total:807 },
  { id: 'AUR-1040', table: 7, items: [{name:'Truffle Mushroom Bruschetta',qty:1},{name:'Creamy Tuscan Pasta',qty:1}], note:'', status:'Ready', time:'12 min ago', total:628 },
]
const categories = ['All', 'Starters', 'Mains', 'Desserts', 'Drinks', 'Sides']
const money = n => '₹' + Number(n).toLocaleString('en-IN')

function Brand({light=false}) { return <div className={`brand ${light?'brand-light':''}`}><span className="brand-mark">A</span><span>AUREL</span></div> }
function Pill({children, tone='neutral'}) { return <span className={`pill ${tone}`}>{children}</span> }
function Button({children, variant='primary', onClick, icon:Icon, small=false}) { return <button className={`btn ${variant} ${small?'small':''}`} onClick={onClick}>{Icon&&<Icon size={16}/>} {children}</button> }
function SectionTitle({eyebrow,title,sub,action}) { return <div className="section-title"><div>{eyebrow&&<div className="eyebrow">{eyebrow}</div>}<h2>{title}</h2>{sub&&<p>{sub}</p>}</div>{action}</div> }

function Customer({menu, setMenu, cart, setCart, table, setTable, orders, setOrders, onPlaceOrder, onSaveReservation}) {
  const [category,setCategory]=useState('All'), [search,setSearch]=useState(''), [tab,setTab]=useState('Menu'), [notice,setNotice]=useState('')
  const filtered=useMemo(()=>menu.filter(m=>(category==='All'||m.category===category)&&`${m.name} ${m.desc}`.toLowerCase().includes(search.toLowerCase())),[menu,category,search])
  const add=(item)=>{setCart(prev=>({...prev,[item.id]:(prev[item.id]||0)+1}));setNotice(`${item.name} added to your bag`);setTimeout(()=>setNotice(''),1800)}
  const count=Object.values(cart).reduce((a,b)=>a+b,0)
  const total=menu.reduce((sum,m)=>sum+m.price*(cart[m.id]||0),0)
  const [placingOrder,setPlacingOrder]=useState(false)
  const placeOrder=async()=>{if(!count||placingOrder)return;setPlacingOrder(true);try{const items=menu.filter(m=>cart[m.id]).map(m=>({name:m.name,qty:cart[m.id],price:m.price}));const order={table:Number(table)||4,items,note:'',status:'New',time:'Just now',total:Math.round(total*1.05)};await onPlaceOrder(order);setCart({});setTab('Track');setNotice('Your order has been saved and sent to the kitchen!')}catch(error){setNotice(`Could not place order: ${error.message||'Please try again.'}`)}finally{setPlacingOrder(false)}}
  return <div className="customer-shell">
    <header className="customer-nav"><Brand/><nav><button className={tab==='Menu'?'active':''} onClick={()=>setTab('Menu')}>Menu</button><button onClick={()=>setTab('Reserve')}>Reservations</button><button onClick={()=>setTab('Track')}>Track order</button></nav><div className="nav-right"><span className="table-chip"><Armchair size={15}/> Table <select value={table} onChange={e=>setTable(e.target.value)}>{[1,2,3,4,5,6,7,8].map(n=><option key={n}>{n}</option>)}</select></span><button className="bag-btn" onClick={()=>setTab('Bag')}><ShoppingBag size={18}/><span>{count}</span></button></div></header>
    {tab==='Menu'&&<><section className="customer-hero"><div className="hero-copy"><div className="eyebrow light">GOOD FOOD. GOOD COMPANY.</div><h1>A little more<br/><em>delight</em> in every day.</h1><p>Thoughtfully made plates, familiar favourites and something new to love.</p><Button onClick={()=>document.getElementById('menu-list')?.scrollIntoView({behavior:'smooth'})} icon={ArrowRight}>Explore the menu</Button><div className="hero-meta"><span><Leaf size={15}/> Fresh ingredients</span><span><Flame size={15}/> Made to order</span></div></div><div className="hero-image"><img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1500" /><div className="hero-image-note"><span>THE AUREL EXPERIENCE</span><strong>Made for sharing.</strong></div></div></section>
      <section className="menu-section" id="menu-list"><div className="menu-intro"><SectionTitle eyebrow="FROM OUR KITCHEN" title="A menu worth slowing down for" sub="A thoughtful selection of favourites, prepared fresh and served with care."/></div><div className="menu-tools"><div className="category-tabs">{categories.map(c=><button key={c} className={category===c?'selected':''} onClick={()=>setCategory(c)}>{c}</button>)}</div><label className="searchbox"><Search size={16}/><input placeholder="Find something delicious..." value={search} onChange={e=>setSearch(e.target.value)}/></label></div><div className="food-grid">{filtered.map(item=><article className="food-card" key={item.id}><div className="food-photo"><img src={item.image} alt={item.name}/>{item.tag&&<span className="food-tag">{item.tag}</span>}<span className={`veg-dot ${item.veg?'':'nonveg'}`}></span></div><div className="food-info"><div className="food-category">{item.category}</div><h3>{item.name}</h3><p>{item.desc}</p><div className="food-bottom"><strong>{money(item.price)}</strong><button className="add-btn" onClick={()=>add(item)}><Plus size={16}/> Add</button></div></div></article>)}</div></section>
      <section className="reservation-banner"><div><div className="eyebrow light">YOUR TABLE IS WAITING</div><h2>Make room for<br/><em>something lovely.</em></h2><p>Planning a meal with your favourite people? We'll save you a seat.</p><Button variant="cream" onClick={()=>setTab('Reserve')}>Reserve a table <ArrowRight size={16}/></Button></div><img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200"/></section></>}
    {tab==='Bag'&&<section className="simple-page"><SectionTitle eyebrow="YOUR SELECTION" title="Your bag" sub={`Ordering for Table ${table}`}/>{count===0?<div className="empty-state"><ShoppingBag size={34}/><h3>Your bag is waiting</h3><p>Add something from our menu to get started.</p><Button onClick={()=>setTab('Menu')}>Browse menu</Button></div>:<div className="bag-layout"><div className="bag-items">{menu.filter(m=>cart[m.id]).map(m=><div className="bag-row" key={m.id}><img src={m.image}/><div className="grow"><b>{m.name}</b><small>{money(m.price)}</small></div><div className="qty"><button onClick={()=>setCart({...cart,[m.id]:Math.max(0,cart[m.id]-1)})}><Minus size={14}/></button>{cart[m.id]}<button onClick={()=>add(m)}><Plus size={14}/></button></div></div>)}</div><aside className="summary-card"><h3>Order summary</h3><div className="summary-line"><span>Subtotal</span><b>{money(total)}</b></div><div className="summary-line"><span>Taxes & charges (5%)</span><b>{money(Math.round(total*.05))}</b></div><div className="summary-line total"><span>Total</span><b>{money(Math.round(total*1.05))}</b></div><Button onClick={placeOrder}>{placingOrder?'Sending…':'Place order'} <ArrowRight size={16}/></Button><small>Payment is made at the counter.</small></aside></div>}</section>}
    {tab==='Track'&&<section className="simple-page"><SectionTitle eyebrow="ORDER UPDATES" title="Your orders" sub="Follow your food from our kitchen to your table."/><div className="order-list">{orders.filter(o=>o.table===Number(table)).map(o=><div className="order-track-card" key={o.id}><div className="row-between"><div><small>{o.id} · TABLE {o.table}</small><h3>{o.items.map(i=>`${i.qty} × ${i.name}`).join(', ')}</h3></div><Pill tone={o.status==='Ready'?'green':o.status==='Preparing'?'amber':'blue'}>{o.status}</Pill></div><div className="progress-steps">{['New','Accepted','Preparing','Ready','Served'].map((s,i)=><div className={`progress-step ${['New','Accepted','Preparing','Ready','Served'].indexOf(o.status)>=i?'done':''}`} key={s}><span>{i+1}</span><small>{s}</small></div>)}</div><div className="row-between"><small><Clock3 size={13}/> {o.time}</small><b>{money(o.total)}</b></div></div>)}{!orders.some(o=>o.table===Number(table))&&<div className="empty-state"><ClipboardList size={34}/><h3>No active orders</h3><p>Your orders will appear here once placed.</p><Button onClick={()=>setTab('Menu')}>Explore menu</Button></div>}</div></section>}
    {tab==='Reserve'&&<section className="simple-page reserve-page"><div className="reserve-copy"><div className="eyebrow">A SEAT AT AUREL</div><h1>Make it a<br/><em>date to remember.</em></h1><p>Tell us when you're coming. We'll take care of the rest.</p><img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1000"/></div><ReservationForm table={table} onSave={onSaveReservation}/></section>}
    {notice&&<div className="toast"><CheckCircle2 size={17}/>{notice}</div>}
    <footer className="customer-footer"><Brand/><span>Good food, good company, always.</span><span>© 2026 AUREL</span></footer>
  </div>
}

function ReservationForm({table,onSave}){const today=new Date().toLocaleDateString('en-CA'),[date,setDate]=useState(today),[time,setTime]=useState('19:00'),[guests,setGuests]=useState('2'),[name,setName]=useState(''),[phone,setPhone]=useState(''),[saving,setSaving]=useState(false),[message,setMessage]=useState('');const submit=async e=>{e.preventDefault();if(saving)return;setSaving(true);setMessage('');try{await onSave({customer_name:name.trim(),phone:phone.trim(),reservation_date:date,reservation_time:time,table_number:Number(table),guests:Number(guests),status:'Confirmed'});setMessage(`Reservation confirmed for Table ${table} on ${date} at ${time}.`)}catch(error){setMessage(`Could not save reservation: ${error.message||'Please try again.'}`)}finally{setSaving(false)}};return <form className="reservation-form" onSubmit={submit}><div className="eyebrow">RESERVATION DETAILS</div><h2>Save your seat</h2><label>Your name<input required value={name} onChange={e=>setName(e.target.value)} placeholder="Enter your name"/></label><label>Phone number<input required type="tel" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+91 98765 43210"/></label><div className="form-two"><label>Date<input required type="date" min={today} value={date} onChange={e=>setDate(e.target.value)}/></label><label>Time<select value={time} onChange={e=>setTime(e.target.value)}>{['12:00','13:00','18:00','19:00','20:00','21:00'].map(t=><option key={t}>{t}</option>)}</select></label></div><label>Number of guests<select value={guests} onChange={e=>setGuests(e.target.value)}>{[1,2,3,4,5,6,7,8].map(n=><option key={n}>{n}</option>)}</select></label><Button>{saving?'Saving reservation…':'Confirm reservation'} <ArrowRight size={16}/></Button>{message&&<div className="success-note"><CheckCircle2 size={17}/> {message}</div>}<small>Reservation will be assigned to your selected Table {table}.</small></form>}

function DashboardShell({role,setRole,children}){const [collapsed,setCollapsed]=useState(false);const navs={Kitchen:[['Overview',LayoutDashboard],['Live orders',ClipboardList],['Order history',Clock3]],Waiter:[['Floor plan',Armchair],['Requests',Bell],['Billing',Receipt]],Admin:[['Overview',LayoutDashboard],['Menu management',UtensilsCrossed],['Orders',ClipboardList],['Reservations',CalendarDays],['Staff',Users],['Analytics',BarChart3]]};const [active,setActive]=useState(navs[role][0][0]);return <div className="dashboard"><aside className={`sidebar ${collapsed?'collapsed':''}`}><div className="side-brand"><Brand light/></div><div className="side-label">WORKSPACE</div>{navs[role].map(([n,I])=><button key={n} className={`side-link ${active===n?'current':''}`} onClick={()=>setActive(n)}><I size={18}/><span>{n}</span></button>)}<div className="side-bottom"><button className="side-link" onClick={()=>setRole('Customer')}><LogOut size={18}/><span>Exit dashboard</span></button><div className="user-mini"><div className="avatar">{role[0]}</div><div><b>{role==='Kitchen'?'Chef Alex':role==='Waiter'?'Jordan Lee':'AUREL Admin'}</b><small>{role} access</small></div></div></div></aside><main className="dash-main"><header className="dash-top"><button className="icon-button" onClick={()=>setCollapsed(!collapsed)}><Menu size={19}/></button><div className="crumb">AUREL <ChevronRight size={14}/> {role} <ChevronRight size={14}/> <b>{active}</b></div><div className="dash-top-right"><span className="live-indicator"><i/> System online</span><button className="icon-button"><Bell size={18}/></button><div className="avatar small-avatar">{role[0]}</div></div></header>{children(active,setActive)}</main></div>}

function Kitchen({orders,onUpdateStatus}){const [filter,setFilter]=useState('All');const update=(id,status)=>onUpdateStatus(id,status);const visible=orders.filter(o=>filter==='All'||o.status===filter);return <div className="dash-content"><SectionTitle eyebrow="KITCHEN DISPLAY SYSTEM" title="Good afternoon, Chef." sub="Here's what's happening in your kitchen right now." action={<Pill tone="green"><i className="pulse"/> Live updates enabled</Pill>}/><div className="stat-grid three"><Stat label="Active orders" value={orders.filter(o=>o.status!=='Served').length} icon={ClipboardList} trend="Across all tables"/><Stat label="Preparing" value={orders.filter(o=>o.status==='Preparing').length} icon={Flame} trend="In progress"/><Stat label="Ready to serve" value={orders.filter(o=>o.status==='Ready').length} icon={CheckCircle2} trend="Waiting for waiter"/></div><div className="filter-row"><div className="filter-tabs">{['All','New','Accepted','Preparing','Ready','Served'].map(f=><button className={filter===f?'on':''} onClick={()=>setFilter(f)} key={f}>{f}</button>)}</div><span className="muted small-text">{visible.length} orders</span></div><div className="kitchen-grid">{visible.map(o=><KitchenCard key={o.id} order={o} update={update}/>)}</div>{!visible.length&&<div className="empty-state"><ChefHat/><h3>Nothing on the pass</h3><p>New orders will appear here.</p></div>}</div>}
function KitchenCard({order,update}){const steps=['New','Accepted','Preparing','Ready','Served'],idx=steps.indexOf(order.status);return <article className={`kitchen-card ${order.status==='New'?'new-order':''}`}><div className="kc-top"><div><small>{order.id}</small><h3>Table {String(order.table).padStart(2,'0')}</h3></div><Pill tone={order.status==='New'?'amber':order.status==='Ready'?'green':'blue'}>{order.status}</Pill></div><div className="kc-items">{order.items.map((i,n)=><div key={n}><b>{i.qty} ×</b> {i.name}</div>)}</div>{order.note&&<div className="chef-note"><span>NOTE FOR KITCHEN</span>{order.note}</div>}<div className="kc-foot"><span><Clock3 size={14}/> {order.time}</span><b>{money(order.total)}</b></div><div className="kc-actions">{idx<4&&<Button small onClick={()=>update(order.id,steps[idx+1])}>{idx===0?'Accept order':idx===1?'Start preparing':idx===2?'Mark ready':'Mark served'} <ArrowRight size={14}/></Button>}{idx===4&&<Pill tone="green"><Check size={14}/> Completed</Pill>}</div></article>}
function Stat({label,value,icon:Icon,trend}){return <div className="stat-card"><div className="stat-icon"><Icon size={19}/></div><span>{label}</span><strong>{value}</strong><small>{trend}</small></div>}

function Waiter({orders,onPlaceOrder,reservations=[],onCancelReservation}){
  const [selected,setSelected]=useState(4);
  const [request,setRequest]=useState('');
  const [showOrder,setShowOrder]=useState(false);
  const activeOrders=orders.filter(o=>o.status!=='Served');
  const reservedRows=reservations.filter(r=>{
    const status=String(r.status||'confirmed').toLowerCase();
    const date=r.reservation_date||r.date;
    return !['cancelled','canceled','rejected','completed'].includes(status) && (!date || date>=new Date().toISOString().slice(0,10));
  });
  const tables=Array.from({length:12},(_,i)=>{
    const id=i+1;
    const tableOrders=activeOrders.filter(o=>Number(o.table)===id);
    const tableReservations=reservedRows.filter(r=>Number(r.table_number??r.table_no??r.table)===id);
    const status=tableOrders.length?'Occupied':tableReservations.length?'Reserved':'Available';
    return {id,status,guests:Number(tableReservations[0]?.guests??tableReservations[0]?.guest_count??0)|| (tableOrders.length?2:0)};
  });
  const active=orders.filter(o=>Number(o.table)===selected&&o.status!=='Served');
  const currentTable=tables[selected-1];
  const selectedReservation=reservedRows.find(r=>Number(r.table_number??r.table_no??r.table)===selected);
  const [cancelling,setCancelling]=useState(false);
  const cancelSelectedReservation=async()=>{if(!selectedReservation?.id||cancelling)return;setCancelling(true);try{await onCancelReservation(selectedReservation.id);setRequest('Reservation cancelled for Table '+selected+'.')}catch(error){setRequest('Could not cancel reservation: '+(error.message||'Please try again.'))}finally{setCancelling(false)}};
  return <div className="dash-content"><SectionTitle eyebrow="FLOOR MANAGEMENT" title="Restaurant floor" sub="A live view of your tables and guest activity." action={<Button icon={Plus} onClick={()=>setShowOrder(true)}>New order</Button>}/><div className="stat-grid three"><Stat label="Available tables" value={tables.filter(t=>t.status==='Available').length} icon={Armchair} trend="Ready for guests"/><Stat label="Occupied" value={tables.filter(t=>t.status==='Occupied').length} icon={Users} trend="Currently dining"/><Stat label="Reservations" value={tables.filter(t=>t.status==='Reserved').length} icon={CalendarDays} trend="Tables reserved"/></div><div className="floor-layout"><div className="floor-card"><div className="floor-head"><div><h3>Dining area</h3><p>Select a table to view details</p></div><div className="legend"><span><i className="green-dot"/> Available</span><span><i className="amber-dot"/> Occupied</span><span><i className="blue-dot"/> Reserved</span></div></div><div className="floor-grid">{tables.map(t=><button key={t.id} className={`floor-table ${t.status.toLowerCase()} ${selected===t.id?'chosen':''}`} onClick={()=>setSelected(t.id)}><Armchair size={23}/><b>T{String(t.id).padStart(2,'0')}</b><small>{t.status}</small></button>)}</div><div className="floor-feature"><span>ENTRANCE</span><span>HOST STATION</span><span>· · · · · · · · · · · · · · · ·</span></div></div><aside className="table-detail"><div className="eyebrow">TABLE DETAILS</div><div className="table-number">T{String(selected).padStart(2,'0')}</div><Pill tone={currentTable.status==='Occupied'?'amber':currentTable.status==='Reserved'?'blue':'green'}>{currentTable.status}</Pill><div className="detail-line"><span>Guests</span><b>{currentTable.guests||'—'}</b></div><div className="detail-line"><span>Active orders</span><b>{active.length}</b></div><div className="detail-line"><span>Current total</span><b>{money(active.reduce((s,o)=>s+o.total,0))}</b></div><h4>Active orders</h4>{active.length?active.map(o=><div className="mini-order" key={o.id}><b>{o.id}</b><span>{o.items.map(i=>`${i.qty}× ${i.name}`).join(', ')}</span><Pill tone="blue">{o.status}</Pill></div>):<p className="muted small-text">No active orders for this table.</p>}<div className="detail-actions"><Button block small onClick={()=>setShowOrder(true)}>Add order</Button><Button block small variant="outline" onClick={()=>setRequest('Bill requested for Table '+selected)}>Request bill</Button>{currentTable.status==='Reserved'&&selectedReservation&&<Button block small variant="outline" onClick={cancelSelectedReservation}>{cancelling?'Cancelling…':'Cancel reservation'}</Button>}</div>{request&&<div className="success-note">{request}</div>}</aside></div>{showOrder&&<ManualOrder menu={window.__aurelMenu||[]} table={selected} onClose={()=>setShowOrder(false)} onSubmit={async o=>{try{await onPlaceOrder(o);setShowOrder(false)}catch(error){setRequest('Could not send order: '+(error.message||'Please try again.'))}}}/>}</div>
}
function ManualOrder({menu,table,onClose,onSubmit}){const [picked,setPicked]=useState({});return <div className="modal-backdrop"><div className="modal"><button className="modal-close" onClick={onClose}><X/></button><div className="eyebrow">WAITER ORDER</div><h2>New order · Table {table}</h2><p className="muted">Add items on behalf of your guests.</p><div className="manual-list">{menu.slice(0,8).map(m=><div className="manual-item" key={m.id}><div><b>{m.name}</b><small>{money(m.price)}</small></div><div className="qty"><button onClick={()=>setPicked({...picked,[m.id]:Math.max(0,(picked[m.id]||0)-1)})}><Minus size={13}/></button>{picked[m.id]||0}<button onClick={()=>setPicked({...picked,[m.id]:(picked[m.id]||0)+1})}><Plus size={13}/></button></div></div>)}</div><Button block onClick={()=>{const items=menu.filter(m=>picked[m.id]).map(m=>({name:m.name,qty:picked[m.id],price:Number(m.price)}));if(items.length)onSubmit({id:'',table,items,note:'Waiter placed order',status:'New',time:'Just now',total:Math.round(items.reduce((sum,item)=>sum+item.price*item.qty,0)*1.05)})}}>Send to kitchen</Button></div></div>}

function Admin({menu,setMenu,orders,onAddMenuItem}){const [editing,setEditing]=useState(false),[newName,setNewName]=useState(''),[newPrice,setNewPrice]=useState(''),[savingMenu,setSavingMenu]=useState(false),[menuMessage,setMenuMessage]=useState('');return <div className="dash-content"><SectionTitle eyebrow="RESTAURANT OVERVIEW" title="AUREL at a glance" sub="A snapshot of your restaurant's performance today." action={<span className="date-chip"><CalendarDays size={15}/> December 2026</span>}/><div className="stat-grid four"><Stat label="Today's revenue" value={money(18450)} icon={CircleDollarSign} trend="+12.8% vs yesterday"/><Stat label="Total orders" value="48" icon={ClipboardList} trend="+8 orders today"/><Stat label="Reservations" value="12" icon={CalendarDays} trend="4 upcoming"/><Stat label="Active tables" value="07 / 12" icon={Armchair} trend="58% occupancy"/></div><div className="admin-grid"><div className="panel chart-panel"><div className="panel-head"><div><h3>Revenue overview</h3><p>Weekly performance</p></div><Pill tone="green"><TrendingUp size={13}/> +12.8%</Pill></div><div className="chart"><div className="chart-y"><span>₹20k</span><span>₹15k</span><span>₹10k</span><span>₹5k</span><span>₹0</span></div><div className="chart-area"><div className="chart-lines"><i/><i/><i/><i/><i/></div><div className="bars">{[42,65,53,80,62,92,73].map((v,i)=><div className="bar-wrap" key={i}><div className="bar" style={{height:v+'%'}}/><small>{['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][i]}</small></div>)}</div></div></div></div><div className="panel popular-panel"><div className="panel-head"><div><h3>Popular dishes</h3><p>Most ordered this week</p></div><MoreHorizontal size={19}/></div>{[['Classic Margherita',86],['Creamy Tuscan Pasta',72],['Paneer Tikka Bowl',58],['Iced Spanish Latte',49]].map(([n,v],i)=><div className="popular-row" key={n}><span className="rank">0{i+1}</span><div className="grow"><b>{n}</b><div className="progress-bar"><i style={{width:v+'%'}}/></div></div><small>{v} orders</small></div>)}</div></div><div className="panel menu-panel"><div className="panel-head"><div><h3>Menu management</h3><p>Manage your restaurant's dishes and pricing.</p></div><Button small onClick={()=>setEditing(!editing)} icon={Plus}>Add item</Button></div>{editing&&<form className="add-menu-form" onSubmit={async e=>{e.preventDefault();setSavingMenu(true);setMenuMessage('');try{await onAddMenuItem({name:newName.trim(),category:'Mains',price:Number(newPrice),desc:'New menu item'});setNewName('');setNewPrice('');setEditing(false);setMenuMessage('Menu item saved to the database.')}catch(error){setMenuMessage('Could not save item: '+(error.message||'Please try again.'))}finally{setSavingMenu(false)}}}><input required placeholder="Dish name" value={newName} onChange={e=>setNewName(e.target.value)}/><input required min="1" type="number" placeholder="Price (₹)" value={newPrice} onChange={e=>setNewPrice(e.target.value)}/><Button small>{savingMenu?'Saving…':'Add to menu'}</Button></form>}{menuMessage&&<p className="muted small-text">{menuMessage}</p>}}<div className="table-wrap"><table><thead><tr><th>ITEM</th><th>CATEGORY</th><th>PRICE</th><th>STATUS</th><th></th></tr></thead><tbody>{menu.slice(0,7).map(m=><tr key={m.id}><td><b>{m.name}</b></td><td>{m.category}</td><td>{money(m.price)}</td><td><Pill tone="green">Available</Pill></td><td><button className="icon-button"><MoreHorizontal size={17}/></button></td></tr>)}</tbody></table></div></div></div>}

async function fetchDatabaseOrders(){
  const {data:rows,error}=await supabase.from('orders').select('id,table_number,total_amount,status,created_at').order('created_at',{ascending:false})
  if(error) throw error
  if(!rows?.length) return []
  const ids=rows.map(row=>row.id)
  const {data:itemRows,error:itemError}=await supabase.from('order_items').select('order_id,item_name,quantity,price').in('order_id',ids)
  if(itemError) throw itemError
  return rows.map(row=>({
    id:`AUR-${String(row.id).slice(0,8)}`,
    dbId:row.id,
    table:Number(row.table_number),
    items:(itemRows||[]).filter(item=>item.order_id===row.id).map(item=>({name:item.item_name,qty:Number(item.quantity),price:Number(item.price)})),
    note:'',
    status:row.status||'New',
    time:row.created_at?new Date(row.created_at).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}):'Just now',
    total:Number(row.total_amount)||0
  }))
}

function App(){
  const [role,setRole]=useState('Customer'),[menu,setMenu]=useState(initialMenu),[cart,setCart]=useState({}),[table,setTable]=useState('4'),[orders,setOrders]=useState([]),[reservations,setReservations]=useState([])
  const [menuLoading,setMenuLoading]=useState(true),[menuError,setMenuError]=useState(''),[ordersError,setOrdersError]=useState('')

  useEffect(()=>{let alive=true;(async()=>{const {data,error}=await supabase.from('menu_items').select('*').eq('available',true).order('created_at',{ascending:true});if(!alive)return;if(error){setMenuError(error.message);setMenuLoading(false);return;}const fallbackImages={Pizza:'https://images.unsplash.com/photo-1579751626657-72bc17010498?w=900',Starters:'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=900',Mains:'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=900','Main Course':'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=900',Desserts:'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=900',Drinks:'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=900',Beverages:'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=900',Sides:'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=900'};const categoryMap={Pizza:'Mains','Main Course':'Mains',Beverages:'Drinks'};setMenu((data||[]).map(item=>({id:item.id,name:item.name,category:categoryMap[item.category]||item.category,price:Number(item.price),desc:item.description||'',tag:'',veg:true,image:item.image_url||fallbackImages[item.category]||fallbackImages.Mains})));setMenuLoading(false);})();return()=>{alive=false}},[])

  const refreshOrders=async()=>{try{const data=await fetchDatabaseOrders();setOrders(data);setOrdersError('')}catch(error){setOrdersError(error.message||'Could not load orders')}}
  const refreshReservations=async()=>{const {data,error}=await supabase.from('reservations').select('*');if(!error)setReservations(data||[])}
  useEffect(()=>{
    refreshOrders()
    refreshReservations()
    const channel=supabase.channel('aurel-orders-live')
      .on('postgres_changes',{event:'*',schema:'public',table:'orders'},()=>refreshOrders())
      .on('postgres_changes',{event:'*',schema:'public',table:'order_items'},()=>refreshOrders())
      .on('postgres_changes',{event:'*',schema:'public',table:'reservations'},()=>refreshReservations())
      .subscribe()
    return()=>{supabase.removeChannel(channel)}
  },[])

  const addMenuItem=async(item)=>{
    const {data,error}=await supabase.from('menu_items').insert({
      name:item.name,category:item.category,price:item.price,
      description:item.desc,available:true
    }).select().single()
    if(error) throw error
    const fallbackImage='https://images.unsplash.com/photo-1512058564366-18510be2db19?w=900'
    setMenu(prev=>[...prev,{id:data.id,name:data.name,category:data.category,price:Number(data.price),desc:data.description||'',tag:'',veg:true,image:data.image_url||fallbackImage}])
  }

  const saveReservation=async(reservation)=>{
    const {error}=await supabase.from('reservations').insert(reservation)
    if(error) throw error
    await refreshReservations()
  }

  const cancelReservation=async(id)=>{
    const {error}=await supabase.from('reservations').update({status:'Cancelled'}).eq('id',id)
    if(error) throw error
    await refreshReservations()
  }

  const saveOrder=async(order)=>{
    const {data:row,error}=await supabase.from('orders').insert({table_number:order.table,total_amount:order.total,status:'New'}).select('id').single()
    if(error) throw error
    const itemRows=order.items.map(item=>({order_id:row.id,item_name:item.name,quantity:item.qty,price:item.price}))
    const {error:itemError}=await supabase.from('order_items').insert(itemRows)
    if(itemError){await supabase.from('orders').delete().eq('id',row.id);throw itemError}
    await refreshOrders()
  }

  const updateOrderStatus=async(displayId,status)=>{
    const target=orders.find(order=>order.id===displayId)
    if(!target?.dbId)return
    const {error}=await supabase.from('orders').update({status}).eq('id',target.dbId)
    if(error){setOrdersError(error.message);return}
    setOrders(prev=>prev.map(order=>order.dbId===target.dbId?{...order,status}:order))
  }

  window.__aurelMenu=menu
  return <div className="app">
    {role==='Customer'&&menuLoading&&<div className="toast">Loading menu from AUREL database…</div>}
    {role==='Customer'&&menuError&&<div className="toast">Could not load live menu: {menuError}</div>}
    {ordersError&&<div className="toast">Order database: {ordersError}</div>}
    <div className="role-switch"><span>PREVIEW AS</span>{['Customer','Kitchen','Waiter','Admin'].map(r=><button key={r} className={role===r?'active':''} onClick={()=>setRole(r)}>{r}</button>)}</div>
    {role==='Customer'?<Customer menu={menu} setMenu={setMenu} cart={cart} setCart={setCart} table={table} setTable={setTable} orders={orders} setOrders={setOrders} onPlaceOrder={saveOrder} onSaveReservation={saveReservation}/>:<DashboardShell role={role} setRole={setRole}>{(active,setActive)=>role==='Kitchen'?<Kitchen orders={orders} onUpdateStatus={updateOrderStatus}/>:role==='Waiter'?<Waiter orders={orders} onPlaceOrder={saveOrder} reservations={reservations} onCancelReservation={cancelReservation}/>:<Admin menu={menu} setMenu={setMenu} orders={orders} onAddMenuItem={addMenuItem}/>}</DashboardShell>}
  </div>
}
createRoot(document.getElementById('root')).render(<App/>)
