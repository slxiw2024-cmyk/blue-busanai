const file = document.getElementById('photo');
const fileName = document.getElementById('file-name');
const toast = document.getElementById('toast');
function message(text){toast.textContent=text;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2800)}
file.addEventListener('change',()=>{if(file.files[0]){fileName.textContent=`${file.files[0].name} · AI 분석을 시작할 준비가 됐어요`;message('사진을 받았어요. AI가 쓰레기를 분석합니다!')}});
document.querySelectorAll('.pin').forEach(pin=>pin.addEventListener('click',()=>{const {place,status}=pin.dataset;document.getElementById('map-info').innerHTML=`<b>${place} 해수욕장</b><span>● ${status} · 파고 0.4m · 수온 23°C</span>`}));
document.getElementById('join-button').addEventListener('click',e=>{e.preventDefault();message('이번 주말 해변 정화 활동 12개를 찾았어요!')});
