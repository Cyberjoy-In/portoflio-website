// ---- data (from resume only) ----
const experience = [
  {date:"Aug 2026 – Present", role:"OSINT Analyst", org:"Kolkata Police Force (Internship)", logo:"assets/img/kolkata.png", desc:"Working with Kolkata Police as an OSINT Analyst, supporting real-world investigations through intelligence gathering, online research, and digital footprint analysis. Conducted OSINT-based investigations, collected, verified, and correlated information from publicly available sources, and created detailed digital profiles."},
  {date:"Jul 2026 – Present", role:"OSINT Analyst", org:"Defronix Cyber Security Pvt Ltd (Internship)", logo:"assets/img/defronix.png", desc:"Conducting open-source intelligence operations focused on advanced identity attribution and digital threat profiling. Utilized reconnaissance frameworks to analyze public footprints and delivered structured, comprehensive reports documenting investigative findings."},
  {date:"Oct 2025 – Present", role:"Cybercrime Consultant & OSINT Analyst", org:"Independent Consultancy", desc:"Executed advanced identity attribution, mapped digital threat profiles, and provided immediate technical mitigation and evidence structuring for victims of digital fraud."},
  {date:"Aug 2025 – Present", role:"Volunteer & Cyber Awareness Camp Organiser", org:"Volunteer Experience & Leadership", desc:"Coordinated and spoke at rural cyber-awareness camps to protect vulnerable populations from financial scams while providing direct fraud triage, account isolation, and incident reporting support."},
  {date:"Jun 2025 – Jul 2025", role:"Cyber Crime Investigation Intern", org:"Hooghly Rural Cyber Crime Police Station · 1-Month Internship", logo:"assets/img/wbpolice.png", desc:"Analyzed active fraud cases to extract actionable intelligence for technical resolution while maintaining data integrity under strict legal investigative procedures, search, seizure, and chain-of-custody standards.", img:"assets/img/cyberps.jpeg"},
];

const education = [
  {date:"2024 – 2027", role:"B.Sc. in Cybersecurity (Pursuing)", org:"Supreme Institute of Management and Technology"},
  {date:"2020 – 2024", role:"Bachelor of Arts", org:"Vivekananda Mahavidyalaya Haripal"},
  {date:"2020", role:"Higher Secondary", org:"Belmuri Union Institution"},
];

const certs = [
  {t:"DCCI – Defronix Certified Cyber Crime Investigator", s:"OSINT & Digital Forensics", file:"assets/certificates/dcci-defronix-certified-cyber-crime-investigator.png", type:"image"},
  {t:"Basic Cyber Security & Hygiene", s:"I4C, Ministry of Home Affairs (MHA) & Hooghly Rural Cyber Police Station", file:"assets/certificates/basic-cyber-security-hygiene.jpg", type:"image"},
  {t:"Cyber Security ELP (120 Hrs)", s:"Ministry of Youth Affairs & Sports (MY Bharat)", file:"assets/certificates/cyber-security-elp-120-hours.jpg", type:"image"},
  {t:"Introduction to Dark Web, Anonymity & Cryptocurrency", s:"EC-Council", file:"assets/certificates/dark-web-anonymity-cryptocurrency.png", type:"image"},
  {t:"Cisco Networking Basics", s:"Network Infrastructure & Protocols", file:"assets/certificates/cisco-networking-basics.jpg", type:"image"},
  {t:"IEM C2IoT — PRATYAY Internship Certificate", s:"Secure digital banking project · July–November 2026", file:"assets/img/pratyay-iem-certificate.jpeg", type:"image"},
];

const skills = [
  {h:"Digital Forensics & Investigation", category:"forensics", items:["Android APK Forensics (Static & Dynamic)","Preservation of Digital Evidence","CDR/IPDR Analysis","Incident Containment","Chain of Custody Maintenance"]},
  {h:"Intelligence & OSINT", category:"osint", items:["Full Intelligence Cycle","Google Dorking","Sock Puppet Management","Advanced Identity Attribution (Phone, Email, Username)"]},
  {h:"Specialized Threat Analysis", category:"osint", items:["GEOINT","IMINT (Image Metadata/EXIF Forensics)","FININT","SOCMINT","Dark Web Monitoring","Phishing Analysis","Email OSINT"]},
  {h:"SOC Operations", category:"soc", items:["Log Management","SIEM Fundamentals","Threat Intelligence"]},
  {h:"Programming Languages", category:"programming", items:["Python","JavaScript","C"]},
  {h:"Tools", category:"tools", items:["GHunt","Google Dorks","OSINT Framework","ExifTool","Shodan","Google Earth","Autopsy","FTK Imager","Wireshark","MobSF","Nmap","Burp Suite","HashCalc","Crystal","Happenstance","Holehe","Social Media Analyzer"]},
  {h:"Technologies", category:"programming", items:["MongoDB","MySQL","Git & GitHub","Linux","Kali Linux","Windows","JSON","HTML/CSS","Networking (TCP/IP, DNS, HTTP/HTTPS)","SQL","VirtualBox","Vercel"]},
];

function renderTimeline(el, data){
  el.innerHTML = data.map(d => `
    <div class="t-item reveal">
      <div class="t-date">${d.date}</div>
      <h3 class="t-role">${d.role}</h3>
      <div class="t-org">${d.logo ? `<img src="${d.logo}" alt="" class="t-logo" loading="lazy" decoding="async">` : ''}${d.org}</div>
      ${d.desc ? `<div class="t-desc">${d.desc}</div>` : ''}
      ${d.img ? `<div class="t-media"><img src="${d.img}" alt="${d.org}" loading="lazy" decoding="async"></div>` : ''}
    </div>`).join('');
}
renderTimeline(document.getElementById('timelineList'), experience);
renderTimeline(document.getElementById('eduList'), education);

document.getElementById('certList').innerHTML = certs.map((c, index) => `
  <button
    class="cert-card reveal certificate-link"
    type="button"
    data-cert-index="${index}"
    data-certificate="${c.t}"
    aria-label="View ${c.t}"
  >
    <span class="ic">✓</span>
    <span>
      <h3>${c.t}</h3>
      <p>${c.s}</p>
    </span>
  </button>
`).join('');
document.getElementById('skillsList').innerHTML = skills.map(s => `
  <div class="skill-block reveal" data-skill-category="${s.category}"><h3>${s.h}</h3><div class="tag-row">${s.items.map(i=>`<span class="tag">${i}</span>`).join('')}</div></div>`).join('');

document.querySelectorAll('.skill-filter').forEach(filter=>filter.addEventListener('click', ()=>{
  const selected = filter.dataset.filter;
  document.querySelectorAll('.skill-filter').forEach(button=>(button.classList.toggle('active', button === filter), button.setAttribute('aria-pressed', String(button === filter))));
  document.querySelectorAll('.skill-block').forEach(block=>block.classList.toggle('skill-hidden', selected !== 'all' && block.dataset.skillCategory !== selected));
}));

// ---- certificate viewer ----
const certModal = document.getElementById('certModal');
const certViewer = document.getElementById('certViewer');
const certModalTitle = document.getElementById('certModalTitle');
let certificateTrigger = null;

function closeCertificate(){
  certModal.classList.remove('open');
  certModal.setAttribute('aria-hidden','true');
  certViewer.replaceChildren();
  document.body.style.overflow = '';
  if(certificateTrigger) certificateTrigger.focus();
}

function openCertificate(index, trigger){
  const certificate = certs[index];
  if(!certificate) return;
  certificateTrigger = trigger || document.querySelector(`[data-cert-index="${index}"]`);
  certModalTitle.textContent = certificate.t;
  certViewer.replaceChildren();
  if(certificate.type === 'image'){
    const image = document.createElement('img');
    image.src = certificate.file;
    image.alt = `${certificate.t} certificate`;
    certViewer.appendChild(image);
  } else {
    const frame = document.createElement('iframe');
    frame.src = certificate.file;
    frame.title = `${certificate.t} certificate`;
    certViewer.appendChild(frame);
  }
  certModal.classList.add('open');
  certModal.setAttribute('aria-hidden','false');
  document.body.style.overflow = 'hidden';
  certModal.querySelector('.cert-modal-close').focus();
}

document.addEventListener('click', (event)=>{
  const card = event.target.closest('[data-cert-index]');
  if(card && certs[Number(card.dataset.certIndex)]) {
    event.preventDefault();
    openCertificate(Number(card.dataset.certIndex), card);
  }
});
certModal.querySelectorAll('[data-cert-close]').forEach(control=>control.addEventListener('click', closeCertificate));
document.addEventListener('keydown', (event)=>{
  if(event.key === 'Escape' && certModal.classList.contains('open')) closeCertificate();
});


