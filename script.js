function goto(url){ location.href = url; }

// Save a display name from email and go to dashboard
function handleLogin(e){
  e.preventDefault();
  const email = document.getElementById('email')?.value.trim();
  const pwd   = document.getElementById('password')?.value.trim();
  if(!email || !pwd){ alert('Please enter email and password.'); return; }
  // Use the part before @ as a friendly display name
  const raw = email.includes('@') ? email.split('@')[0] : email;
  // Capitalise first letter, keep numbers if present
  const name = raw.charAt(0).toUpperCase() + raw.slice(1);
  localStorage.setItem('alumniName', name);
  goto('dashboard.html');
}

/* -------- Wizard ---------- */
let currentStep = 0;
function showStep(i){
  const steps = document.querySelectorAll('.wizard-step');
  const bars  = document.querySelectorAll('.step');
  if(!steps.length) return;
  currentStep = Math.max(0, Math.min(i, steps.length-1));
  steps.forEach((s,idx)=> s.style.display = idx===currentStep ? 'block' : 'none');
  bars.forEach((b,idx)=> b.classList.toggle('active', idx<=currentStep));

  const prev   = document.getElementById('prevBtn');
  const next   = document.getElementById('nextBtn');
  const submit = document.getElementById('submitBtn');
  if(prev)   prev.disabled = currentStep===0;
  if(next)   next.style.display   = currentStep===steps.length-1 ? 'none' : 'inline-block';
  if(submit) submit.style.display = currentStep===steps.length-1 ? 'inline-block':'none';

  const live = document.getElementById('live');
  if(live) live.textContent = `Step ${currentStep+1} of ${steps.length}`;
}
function nextStep(){ showStep(currentStep+1); }
function prevStep(){ showStep(currentStep-1); }
function submitWizard(e){
  e.preventDefault();
  if(!document.getElementById('consent')?.checked){
    alert('Please tick the consent checkbox to continue.');
    return;
  }
  alert('Details submitted. Thank you! (Prototype)');
  goto('dashboard.html');
}

/* -------- On load ---------- */
document.addEventListener('DOMContentLoaded', () => {
  const slot = document.getElementById('welcomeName');
  if(slot){
    const n = localStorage.getItem('alumniName') || 'Alumni';
    // Customised greeting text:
    slot.textContent = `Welcome back, ${n}!`;
  }
  // If the page has a wizard, show the first step
  if(document.querySelector('.wizard')){ showStep(0); }
});
