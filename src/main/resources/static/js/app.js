const API='/api/v1/hostel-students', $=id=>document.getElementById(id);let data=[];
const cash=n=>'₹'+Number(n||0).toFixed(2);
async function call(path='',opts={}){let r=await fetch(API+path,{headers:{'Content-Type':'application/json'},...opts});if(!r.ok){let x={};try{x=await r.json()}catch(e){}throw Error(x.message||x.error||'Request failed')}return r.status===204?null:r.json()}
function page(id){document.querySelectorAll('.page').forEach(x=>x.classList.toggle('active',x.id===id));document.querySelectorAll('aside button').forEach(x=>x.classList.toggle('active',x.dataset.page===id));$('heading').textContent=({dashboard:'Dashboard Overview',rooms:'Room Occupants',fees:'Add Fees',pending:'Pending Fees',students:'Student Details',update:'Update Student',delete:'Delete Student',reports:'Reports'})[id]||id;}
document.querySelectorAll('[data-page]').forEach(b=>b.onclick=()=>page(b.dataset.page));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function empty(n){return `<tr><td colspan="${n}" class="text-center text-muted">No records found</td></tr>`}
function render(){ $('count').textContent=data.length;$('roomsCount').textContent=new Set(data.map(x=>x.roomNumber)).size;let sum=data.reduce((a,x)=>a+Number(x.pendingFees),0);$('pendingCount').textContent=cash(sum);$('pendingSum').textContent='Total pending: '+cash(sum);
$('roomRows').innerHTML=data.length?data.map(x=>`<tr><td>${x.studentId}</td><td>${esc(x.studentName)}</td><td>${esc(x.roomNumber)}</td><td>${x.admissionDate}</td></tr>`).join(''):empty(4);
let p=data.filter(x=>Number(x.pendingFees)>0);$('pendingRows').innerHTML=p.length?p.map(x=>`<tr><td>${x.studentId}</td><td>${esc(x.studentName)}</td><td>${esc(x.roomNumber)}</td><td>${cash(x.totalFees)}</td><td>${cash(x.feesPaid)}</td><td>${cash(x.pendingFees)}</td></tr>`).join(''):empty(6);
$('studentRows').innerHTML=data.length?data.map(x=>`<tr><td>${x.studentId}</td><td>${esc(x.studentName)}</td><td>${esc(x.roomNumber)}</td><td>${x.admissionDate}</td><td>${cash(x.totalFees)}</td><td>${cash(x.feesPaid)}</td><td>${cash(x.pendingFees)}</td><td><button class="action edit" onclick="edit(${x.studentId})">Edit</button><button class="action del" onclick="removeStudent(${x.studentId})">Delete</button></td></tr>`).join(''):empty(8)}
async function load(){try{data=await call();render()}catch(e){alert('Could not load data. Check MySQL and run the Spring Boot application. '+e.message)}}load();
$('searchRoom').onclick=()=>{let q=$('roomSearch').value.trim().toLowerCase(),a=data.filter(x=>x.roomNumber.toLowerCase()===q);$('roomRows').innerHTML=a.length?a.map(x=>`<tr><td>${x.studentId}</td><td>${esc(x.studentName)}</td><td>${esc(x.roomNumber)}</td><td>${x.admissionDate}</td></tr>`).join(''):empty(4)};
$('allRooms').onclick=()=>{$('roomSearch').value='';render()};
$('studentSearch').oninput=e=>{let q=e.target.value.toLowerCase(),a=data.filter(x=>x.studentName.toLowerCase().includes(q));$('studentRows').innerHTML=a.length?a.map(x=>`<tr><td>${x.studentId}</td><td>${esc(x.studentName)}</td><td>${esc(x.roomNumber)}</td><td>${x.admissionDate}</td><td>${cash(x.totalFees)}</td><td>${cash(x.feesPaid)}</td><td>${cash(x.pendingFees)}</td><td><button class="action edit" onclick="edit(${x.studentId})">Edit</button><button class="action del" onclick="removeStudent(${x.studentId})">Delete</button></td></tr>`).join(''):empty(8)};
function calc(){$('due').value=(Number($('total').value||0)-Number($('paid').value||0)).toFixed(2)}$('total').oninput=calc;$('paid').oninput=calc;
$('form').onsubmit=async e=>{e.preventDefault();let id=$('sid').value,s={studentName:$('name').value,roomNumber:$('room').value,admissionDate:$('date').value,totalFees:Number($('total').value),feesPaid:Number($('paid').value)};try{await call(id?'/'+id:'',{method:id?'PUT':'POST',body:JSON.stringify(s)});$('message').textContent='Saved successfully!';$('form').reset();$('sid').value='';await load();page('students')}catch(err){$('message').textContent=err.message}};
window.edit=id=>{let s=data.find(x=>x.studentId===id);if(!s)return;page('fees');$('sid').value=id;$('name').value=s.studentName;$('room').value=s.roomNumber;$('date').value=s.admissionDate;$('total').value=s.totalFees;$('paid').value=s.feesPaid;calc()};
window.removeStudent=async id=>{if(confirm('Delete this student?')){try{await call('/'+id,{method:'DELETE'});await load()}catch(e){alert(e.message)}}};
// Update by ID: fetch from the same API tested in the browser and prefill every field.
$('findUpdate').addEventListener('click', async (event) => {
  event.preventDefault();
  const id = $('updateId').value.trim();
  const message = $('updateMessage');
  const form = $('updateForm');
  form.style.display = 'none';
  message.textContent = '';
  if (!id) { message.textContent = 'Please enter a Student ID.'; return; }
  try {
    const student = await call('/' + encodeURIComponent(id));
    $('uName').value = student.studentName ?? '';
    $('uRoom').value = student.roomNumber ?? '';
    $('uDate').value = student.admissionDate ?? '';
    $('uTotal').value = student.totalFees ?? '';
    $('uPaid').value = student.feesPaid ?? '';
    updateDue();
    form.style.display = 'block';
    message.textContent = 'Student details loaded. You can now edit the fields.';
    message.className = 'mt-2 text-success';
  } catch (error) {
    message.textContent = 'Could not load Student ID ' + id + '. ' + error.message;
    message.className = 'mt-2 text-danger';
  }
});
function updateDue() {
  $('uDue').value = (Number($('uTotal').value || 0) - Number($('uPaid').value || 0)).toFixed(2);
}
$('uTotal').addEventListener('input', updateDue);
$('uPaid').addEventListener('input', updateDue);
$('updateForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  const id = $('updateId').value.trim();
  const student = {
    studentName: $('uName').value.trim(),
    roomNumber: $('uRoom').value.trim(),
    admissionDate: $('uDate').value,
    totalFees: Number($('uTotal').value),
    feesPaid: Number($('uPaid').value)
  };
  if (student.feesPaid > student.totalFees) {
    $('updateMessage').textContent = 'Fees paid cannot be greater than total fees.';
    $('updateMessage').className = 'mt-2 text-danger';
    return;
  }
  try {
    await call('/' + encodeURIComponent(id), { method: 'PUT', body: JSON.stringify(student) });
    $('updateMessage').textContent = 'Student details updated successfully!';
    $('updateMessage').className = 'mt-2 text-success';
    await load();
  } catch (error) {
    $('updateMessage').textContent = 'Update failed: ' + error.message;
    $('updateMessage').className = 'mt-2 text-danger';
  }
});
// Delete by ID: show all student details first, then ask for confirmation.
$('findDelete').onclick=async()=>{let id=$('deleteId').value.trim();if(!id){alert('Enter a Student ID');return}try{let s=await call('/'+id);$('deleteDetails').innerHTML=`<div class="alert alert-warning"><b>Student found</b><br>ID: ${s.studentId}<br>Name: ${esc(s.studentName)}<br>Room: ${esc(s.roomNumber)}<br>Admission Date: ${s.admissionDate}<br>Total Fees: ${cash(s.totalFees)}<br>Fees Paid: ${cash(s.feesPaid)}<br>Pending Fees: ${cash(s.pendingFees)}<br><button class="btn btn-danger mt-3" id="confirmDelete">Delete This Student</button></div>`;$('confirmDelete').onclick=async()=>{if(confirm('Are you sure you want to permanently delete this student?')){try{await call('/'+id,{method:'DELETE'});$('deleteDetails').innerHTML='<p class="text-success">Student deleted successfully.</p>';$('deleteId').value='';await load()}catch(e){alert(e.message)}}}}catch(e){$('deleteDetails').innerHTML='<p class="text-danger">Student ID not found.</p>'}};
// Reports are loaded directly from the matching Spring Boot report endpoints.
const reportCols='<tr><th>ID</th><th>Student Name</th><th>Room</th><th>Admission Date</th><th>Total Fees</th><th>Fees Paid</th><th>Pending Fees</th></tr>';
document.querySelectorAll('[data-report]').forEach(button=>button.addEventListener('click',async()=>{
  const kind=button.dataset.report;
  const config={paid:{title:'Fees Paid Students',path:'/reports/paid'},unpaid:{title:'Fees Unpaid Students',path:'/reports/unpaid'},rooms:{title:'Rooms Allocated',path:'/reports/rooms'}}[kind];
  $('reportTitle').textContent=config.title;
  $('reportHead').innerHTML=reportCols;
  $('reportRows').innerHTML='<tr><td colspan="7">Loading report...</td></tr>';
  try{
    const rows=await call(config.path);
    $('reportRows').innerHTML=rows.length?rows.map(x=>`<tr><td>${x.studentId}</td><td>${esc(x.studentName)}</td><td>${esc(x.roomNumber)}</td><td>${x.admissionDate}</td><td>${cash(x.totalFees)}</td><td>${cash(x.feesPaid)}</td><td>${cash(x.pendingFees)}</td></tr>`).join(''):empty(7);
  }catch(error){$('reportRows').innerHTML=`<tr><td colspan="7" class="text-danger">Could not load report: ${esc(error.message)}</td></tr>`;}
}));
