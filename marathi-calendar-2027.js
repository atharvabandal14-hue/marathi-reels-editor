'use strict';

const YEAR = 2027;
const MONTHS = ['जानेवारी','फेब्रुवारी','मार्च','एप्रिल','मे','जून','जुलै','ऑगस्ट','सप्टेंबर','ऑक्टोबर','नोव्हेंबर','डिसेंबर'];
const WEEKDAYS = ['रवि','सोम','मंगळ','बुध','गुरु','शुक्र','शनि'];
const TYPE_LABELS = {festival:'सण / उत्सव',ekadashi:'एकादशी',purnima:'पौर्णिमा',amavasya:'अमावस्या',sankashti:'संकष्टी'};

// Pune/Maharashtra reference dates. Verify local observance and vrat tradition before religious use.
const EVENTS = [
 ['2027-01-03','सफला एकादशी','ekadashi','मार्गशीर्ष कृष्ण एकादशी'],
 ['2027-01-15','मकर संक्रांत','festival','सूर्याचा मकर राशीत प्रवेश'],
 ['2027-01-18','पौष पुत्रदा एकादशी','ekadashi','पौष शुक्ल एकादशी'],
 ['2027-01-22','शाकंभरी पौर्णिमा','purnima','पौष शुक्ल पौर्णिमा'],
 ['2027-01-25','लंबोदर संकष्टी चतुर्थी','sankashti','पौष कृष्ण चतुर्थी'],
 ['2027-02-02','षट्तिला एकादशी','ekadashi','पौष कृष्ण एकादशी'],
 ['2027-02-06','माघ अमावस्या','amavasya','माघ कृष्ण अमावस्या'],
 ['2027-02-10','गणेश जयंती','festival','माघ शुक्ल चतुर्थी'],
 ['2027-02-11','वसंत पंचमी','festival','माघ शुक्ल पंचमी'],
 ['2027-02-13','रथ सप्तमी','festival','माघ शुक्ल सप्तमी'],
 ['2027-02-17','जया एकादशी','ekadashi','माघ शुक्ल एकादशी'],
 ['2027-02-20','माघ पौर्णिमा','purnima','माघ शुक्ल पौर्णिमा'],
 ['2027-02-24','द्विजप्रिय संकष्टी','sankashti','माघ कृष्ण चतुर्थी'],
 ['2027-03-03','विजया एकादशी','ekadashi','फाल्गुन कृष्ण एकादशी'],
 ['2027-03-06','महाशिवरात्री','festival','फाल्गुन कृष्ण चतुर्दशी'],
 ['2027-03-08','सोमवती अमावस्या','amavasya','फाल्गुन अमावस्या'],
 ['2027-03-18','आमलकी एकादशी','ekadashi','फाल्गुन शुक्ल एकादशी'],
 ['2027-03-21','होळी / होलिका दहन','festival','फाल्गुन पौर्णिमा'],
 ['2027-03-22','धुळवड','festival','फाल्गुन कृष्ण प्रतिपदा'],
 ['2027-03-22','फाल्गुन पौर्णिमा','purnima','पौर्णिमा संदर्भ दिनांक'],
 ['2027-03-25','भालचंद्र संकष्टी','sankashti','फाल्गुन कृष्ण चतुर्थी'],
 ['2027-03-27','रंगपंचमी','festival','फाल्गुन कृष्ण पंचमी'],
 ['2027-04-02','पापमोचनी एकादशी','ekadashi','फाल्गुन कृष्ण एकादशी'],
 ['2027-04-07','गुढीपाडवा','festival','चैत्र शुक्ल प्रतिपदा; शके १९४९ प्रारंभ'],
 ['2027-04-07','चैत्र नवरात्रारंभ','festival','चैत्र शुक्ल प्रतिपदा'],
 ['2027-04-09','चैत्रगौर / गौरी तृतीया','festival','चैत्र शुक्ल तृतीया'],
 ['2027-04-14','मेष संक्रांत','festival','सूर्याचा मेष राशीत प्रवेश'],
 ['2027-04-14','डॉ. बाबासाहेब आंबेडकर जयंती','festival','राष्ट्रीय स्मृतिदिन'],
 ['2027-04-15','श्रीराम नवमी','festival','चैत्र शुक्ल नवमी'],
 ['2027-04-17','कामदा एकादशी','ekadashi','चैत्र शुक्ल एकादशी'],
 ['2027-04-20','हनुमान जयंती','festival','चैत्र पौर्णिमा'],
 ['2027-04-20','चैत्र पौर्णिमा','purnima','चैत्र शुक्ल पौर्णिमा'],
 ['2027-04-24','विकट संकष्टी','sankashti','चैत्र कृष्ण चतुर्थी'],
 ['2027-05-01','महाराष्ट्र दिन','festival','महाराष्ट्र स्थापना दिन'],
 ['2027-05-02','वरुथिनी एकादशी','ekadashi','चैत्र कृष्ण एकादशी'],
 ['2027-05-06','वैशाख अमावस्या','amavasya','वैशाख कृष्ण अमावस्या'],
 ['2027-05-08','परशुराम जयंती','festival','वैशाख शुक्ल तृतीया'],
 ['2027-05-09','अक्षय्य तृतीया','festival','वैशाख शुक्ल तृतीया'],
 ['2027-05-16','मोहिनी एकादशी','ekadashi','वैशाख शुक्ल एकादशी'],
 ['2027-05-18','नृसिंह जयंती','festival','वैशाख शुक्ल चतुर्दशी'],
 ['2027-05-20','बुद्ध पौर्णिमा','purnima','वैशाख शुक्ल पौर्णिमा'],
 ['2027-05-23','एकदंत संकष्टी','sankashti','वैशाख कृष्ण चतुर्थी'],
 ['2027-06-01','अपरा एकादशी','ekadashi','वैशाख कृष्ण एकादशी'],
 ['2027-06-04','शनी जयंती / ज्येष्ठ अमावस्या','amavasya','ज्येष्ठ कृष्ण अमावस्या'],
 ['2027-06-13','गंगा दशहरा','festival','ज्येष्ठ शुक्ल दशमी'],
 ['2027-06-14','निर्जला एकादशी','ekadashi','ज्येष्ठ शुक्ल एकादशी'],
 ['2027-06-18','वटपौर्णिमा','purnima','ज्येष्ठ शुक्ल पौर्णिमा'],
 ['2027-06-22','कृष्णपिंगळा संकष्टी','sankashti','ज्येष्ठ कृष्ण चतुर्थी'],
 ['2027-06-30','योगिनी एकादशी','ekadashi','ज्येष्ठ कृष्ण एकादशी'],
 ['2027-07-04','आषाढ अमावस्या','amavasya','आषाढ कृष्ण अमावस्या'],
 ['2027-07-14','देवशयनी / आषाढी एकादशी','ekadashi','आषाढ शुक्ल एकादशी'],
 ['2027-07-18','गुरुपौर्णिमा','purnima','आषाढ शुक्ल पौर्णिमा'],
 ['2027-07-22','गजानन संकष्टी','sankashti','आषाढ कृष्ण चतुर्थी'],
 ['2027-07-29','कामिका एकादशी','ekadashi','आषाढ कृष्ण एकादशी'],
 ['2027-08-02','सोमवती अमावस्या','amavasya','श्रावण अमावस्या'],
 ['2027-08-06','नागपंचमी','festival','श्रावण शुक्ल पंचमी'],
 ['2027-08-12','श्रावण पुत्रदा एकादशी','ekadashi','श्रावण शुक्ल एकादशी'],
 ['2027-08-13','वरलक्ष्मी व्रत','festival','श्रावणातील शुक्रवार'],
 ['2027-08-17','नारळी पौर्णिमा','purnima','श्रावण शुक्ल पौर्णिमा'],
 ['2027-08-17','रक्षाबंधन','festival','श्रावण पौर्णिमा'],
 ['2027-08-20','हेरंब संकष्टी','sankashti','श्रावण कृष्ण चतुर्थी'],
 ['2027-08-25','श्रीकृष्ण जन्माष्टमी','festival','श्रावण कृष्ण अष्टमी'],
 ['2027-08-26','दहीहंडी / गोपाळकाला','festival','जन्माष्टमी उत्सव'],
 ['2027-08-28','अजा एकादशी','ekadashi','श्रावण कृष्ण एकादशी'],
 ['2027-08-31','बैलपोळा / पिठोरी अमावस्या','festival','श्रावण अमावस्या'],
 ['2027-08-31','भाद्रपदपूर्व अमावस्या','amavasya','अमावस्या संदर्भ दिनांक'],
 ['2027-09-03','हरतालिका तृतीया','festival','भाद्रपद शुक्ल तृतीया'],
 ['2027-09-04','श्री गणेश चतुर्थी','festival','भाद्रपद शुक्ल चतुर्थी'],
 ['2027-09-04','ऋषी पंचमी','festival','भाद्रपद शुक्ल पंचमी'],
 ['2027-09-08','गौरी पूजन','festival','भाद्रपद शुक्ल अष्टमी'],
 ['2027-09-11','पार्श्व एकादशी','ekadashi','भाद्रपद शुक्ल एकादशी'],
 ['2027-09-14','अनंत चतुर्दशी / गणेश विसर्जन','festival','गणेशोत्सव समारोप'],
 ['2027-09-15','भाद्रपद पौर्णिमा','purnima','भाद्रपद शुक्ल पौर्णिमा'],
 ['2027-09-16','पितृपक्षारंभ','festival','भाद्रपद कृष्ण प्रतिपदा'],
 ['2027-09-19','विघ्नराज संकष्टी','sankashti','आश्विन कृष्ण चतुर्थी'],
 ['2027-09-26','इंदिरा एकादशी','ekadashi','आश्विन कृष्ण एकादशी'],
 ['2027-09-29','आश्विन अमावस्या','amavasya','आश्विन कृष्ण अमावस्या'],
 ['2027-09-30','शारदीय नवरात्रारंभ','festival','आश्विन शुक्ल प्रतिपदा'],
 ['2027-10-09','दसरा / विजयादशमी','festival','आश्विन शुक्ल दशमी'],
 ['2027-10-11','पापांकुशा एकादशी','ekadashi','आश्विन शुक्ल एकादशी'],
 ['2027-10-14','कोजागिरी पौर्णिमा','purnima','आश्विन पौर्णिमा'],
 ['2027-10-25','रमा एकादशी','ekadashi','कार्तिक कृष्ण एकादशी'],
 ['2027-10-26','वसुबारस','festival','दीपावली प्रारंभ'],
 ['2027-10-28','नरक चतुर्दशी','festival','दीपावली उत्सव'],
 ['2027-10-29','लक्ष्मीपूजन / दिवाळी','festival','अमावस्या; लक्ष्मीपूजन'],
 ['2027-10-29','कार्तिक अमावस्या','amavasya','कार्तिक कृष्ण अमावस्या'],
 ['2027-10-30','दिवाळी पाडवा / बलिप्रतिपदा','festival','कार्तिक शुक्ल प्रतिपदा'],
 ['2027-10-31','भाऊबीज','festival','कार्तिक शुक्ल द्वितीया'],
 ['2027-11-10','देवउठनी / प्रबोधिनी एकादशी','ekadashi','कार्तिक शुक्ल एकादशी'],
 ['2027-11-11','तुळशी विवाह','festival','कार्तिक शुक्ल द्वादशीपर्यंत प्रचलित'],
 ['2027-11-14','कार्तिक पौर्णिमा / त्रिपुरारी पौर्णिमा','purnima','कार्तिक शुक्ल पौर्णिमा'],
 ['2027-11-24','उत्पन्ना एकादशी','ekadashi','मार्गशीर्ष कृष्ण एकादशी'],
 ['2027-11-28','मार्गशीर्ष अमावस्या','amavasya','मार्गशीर्ष कृष्ण अमावस्या'],
 ['2027-12-06','महापरिनिर्वाण दिन','festival','डॉ. बाबासाहेब आंबेडकर स्मृतिदिन'],
 ['2027-12-09','मोक्षदा एकादशी','ekadashi','मार्गशीर्ष शुक्ल एकादशी'],
 ['2027-12-13','दत्त जयंती','festival','मार्गशीर्ष पौर्णिमा'],
 ['2027-12-13','मार्गशीर्ष पौर्णिमा','purnima','मार्गशीर्ष शुक्ल पौर्णिमा'],
 ['2027-12-23','सफला एकादशी','ekadashi','पौष कृष्ण एकादशी'],
 ['2027-12-27','पौष अमावस्या','amavasya','पौष कृष्ण अमावस्या']
].map(([date,name,type,detail])=>({date,name,type,detail}));

let currentMonth = 0;
let selectedDate = null;
const $ = id => document.getElementById(id);
const monthSelect = $('monthSelect');
const filterSelect = $('filterSelect');
const searchInput = $('searchInput');

MONTHS.forEach((month,index)=>{
  const option=document.createElement('option');
  option.value=String(index); option.textContent=month; monthSelect.append(option);
});

function dateKey(y,m,d){return `${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;}
function eventsForMonth(month){
  return EVENTS.filter(event=>Number(event.date.slice(5,7))===month+1);
}
function filteredEvents(){
  const query=searchInput.value.trim().toLocaleLowerCase('mr');
  const type=filterSelect.value;
  return eventsForMonth(currentMonth).filter(event=>{
    const matchesType=type==='all'||event.type===type;
    const matchesQuery=!query||(event.name+' '+event.detail).toLocaleLowerCase('mr').includes(query);
    return matchesType&&matchesQuery;
  }).sort((a,b)=>a.date.localeCompare(b.date));
}
function renderCalendar(){
  const firstDay=new Date(YEAR,currentMonth,1).getDay();
  const daysInMonth=new Date(YEAR,currentMonth+1,0).getDate();
  const grid=$('calendarGrid');
  grid.replaceChildren();
  for(let i=0;i<firstDay;i++){
    const blank=document.createElement('div');blank.className='day-cell empty';blank.setAttribute('aria-hidden','true');grid.append(blank);
  }
  for(let day=1;day<=daysInMonth;day++){
    const key=dateKey(YEAR,currentMonth,day);
    const dayEvents=EVENTS.filter(event=>event.date===key);
    const cell=document.createElement('button');
    cell.type='button';cell.className='day-cell'+(dayEvents.length?' has-event':'')+(selectedDate===key?' selected':'');
    cell.setAttribute('aria-label',`${day} ${MONTHS[currentMonth]} 2027${dayEvents.length?', '+dayEvents.map(e=>e.name).join(', '):''}`);
    const number=document.createElement('span');number.className='day-number';number.textContent=String(day);cell.append(number);
    if(dayEvents.length){
      const label=document.createElement('span');label.className='day-label';
      label.textContent=dayEvents.length>1?`${dayEvents[0].name} +${dayEvents.length-1}`:dayEvents[0].name;
      cell.append(label);
    }
    cell.addEventListener('click',()=>{selectedDate=key;renderCalendar();renderEvents();});
    grid.append(cell);
  }
  $('monthHeading').textContent=`${MONTHS[currentMonth]} २०२७`;
  $('eventsHeading').textContent=`${MONTHS[currentMonth]} २०२७ मधील सण आणि व्रत`;
  monthSelect.value=String(currentMonth);
}
function renderEvents(){
  const list=$('eventList');list.replaceChildren();
  const events=filteredEvents().filter(event=>!selectedDate||event.date===selectedDate);
  $('emptyMessage').hidden=events.length!==0;
  events.forEach(event=>{
    const date=new Date(`${event.date}T12:00:00`);
    const item=document.createElement('article');item.className='event-item';
    const dateBox=document.createElement('div');dateBox.className='event-date';
    const day=document.createElement('strong');day.textContent=String(date.getDate());
    const weekday=document.createElement('span');weekday.textContent=WEEKDAYS[date.getDay()];
    dateBox.append(day,weekday);
    const copy=document.createElement('div');copy.className='event-copy';
    const name=document.createElement('strong');name.textContent=event.name;
    const detail=document.createElement('small');detail.textContent=event.detail;
    copy.append(name,detail);
    const tag=document.createElement('span');tag.className='event-tag';tag.textContent=TYPE_LABELS[event.type]||'कार्यक्रम';
    item.append(dateBox,copy,tag);list.append(item);
  });
}
function changeMonth(next){
  currentMonth=Math.max(0,Math.min(11,next));selectedDate=null;renderCalendar();renderEvents();
}
$('prevMonth').addEventListener('click',()=>changeMonth(currentMonth-1));
$('nextMonth').addEventListener('click',()=>changeMonth(currentMonth+1));
monthSelect.addEventListener('change',()=>changeMonth(Number(monthSelect.value)));
filterSelect.addEventListener('change',()=>{selectedDate=null;renderCalendar();renderEvents();});
searchInput.addEventListener('input',()=>{selectedDate=null;renderCalendar();renderEvents();});
$('topBtn').addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
async function sharePage(){
  const shareData={title:document.title,text:'मराठी सण उत्सव दिनदर्शिका २०२७ पाहा.',url:window.location.href};
  try{
    if(navigator.share) await navigator.share(shareData);
    else if(navigator.clipboard){await navigator.clipboard.writeText(shareData.url);alert('वेबसाइटची लिंक कॉपी झाली.');}
    else window.open('https://wa.me/?text='+encodeURIComponent(shareData.text+' '+shareData.url),'_blank','noopener');
  }catch(error){if(error.name!=='AbortError') alert('शेअर करता आले नाही. कृपया लिंक कॉपी करा.');}
}
$('sharePageBtn').addEventListener('click',sharePage);
$('whatsappBtn').addEventListener('click',()=>{
  const text='मराठी सण उत्सव दिनदर्शिका २०२७ पाहा: '+window.location.href;
  window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank','noopener');
});
renderCalendar();renderEvents();
