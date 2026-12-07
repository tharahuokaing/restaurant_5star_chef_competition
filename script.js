let activeLang = 'km';

const branchLabels = {
  'all-5': {
    km: 'ទាំង ៥ សាខា (Mukh Kampul, Ba Phnom, O\'Smach, Chamkar Leu, Stoung)',
    en: 'All 5 Branches (Mukh Kampul, Ba Phnom, O\'Smach, Chamkar Leu, Stoung)'
  },
  'branch-1-mukh-kampul': {
    km: 'សាខាទី១ មុខកំពូល ខេត្តកណ្តាល',
    en: 'Branch 1: Mukh Kampul, Kandal'
  },
  'branch-2-ba-phnom': {
    km: 'សាខាទី២ បាភ្នំ ខេត្តព្រៃវែង',
    en: 'Branch 2: Ba Phnom, Prey Veng'
  },
  'branch-3-o-smach': {
    km: 'សាខាទី៣ អូរស្មាច់ ខេត្តឧត្តរមានជ័យ',
    en: 'Branch 3: O\'Smach, Oddar Meanchey'
  },
  'branch-4-chamkar-leu': {
    km: 'សាខាទី៤ ចំការលើ ខេត្តកំពង់ចាម',
    en: 'Branch 4: Chamkar Leu, Kampong Cham'
  },
  'branch-5-stoung': {
    km: 'សាខាទី៥ ស្ទោង ខេត្តកំពង់ធំ',
    en: 'Branch 5: Stoung, Kampong Thom'
  }
};

function setLanguage(lang) {
  activeLang = lang;
  document.getElementById('btn-km').classList.toggle('active', lang === 'km');
  document.getElementById('btn-en').classList.toggle('active', lang === 'en');

  document.querySelectorAll('.lang-km').forEach((el) => {
    el.classList.toggle('hidden', lang !== 'km');
  });
  document.querySelectorAll('.lang-en').forEach((el) => {
    el.classList.toggle('hidden', lang !== 'en');
  });
}

function submitChefRegistration(event) {
  event.preventDefault();

  const name = document.getElementById('chef-name').value.trim();
  const phone = document.getElementById('chef-phone').value.trim();
  const exp = document.getElementById('chef-exp').value.trim();
  const branchKey = document.getElementById('target-branch').value;
  const dish = document.getElementById('signature-dish').value.trim();
  const feedback = document.getElementById('form-feedback');

  const branchName = branchLabels[branchKey]
    ? branchLabels[branchKey][activeLang]
    : branchKey;

  if (activeLang === 'km') {
    feedback.innerHTML =
      `🎉 <strong>ចុះឈ្មោះបានជោគជ័យ (ឥតគិតថ្លៃ)!</strong><br>` +
      `មេចុងភៅ <strong>${escapeHtml(name)}</strong> (${escapeHtml(phone)}, បទពិសោធន៍ ${escapeHtml(exp)} ឆ្នាំ) បានចុះឈ្មោះជាមួយម្ហូបពិសេស <strong>${escapeHtml(dish)}</strong> សម្រាប់ <strong>${escapeHtml(branchName)}</strong>។<br>` +
      `សូមជួបគ្នានៅ <strong>សាខាមុខកំពូល ខេត្តកណ្តាល</strong> — ទីតាំងប្រកួត និងពិធីមង្គលការ <strong>ហួកាំង ថារ៉ា &amp; ខេន លីដា</strong>!`;
  } else {
    feedback.innerHTML =
      `🎉 <strong>Free Registration Confirmed!</strong><br>` +
      `Chef <strong>${escapeHtml(name)}</strong> (${escapeHtml(phone)}, ${escapeHtml(exp)} yrs exp) registered with signature dish <strong>${escapeHtml(dish)}</strong> for <strong>${escapeHtml(branchName)}</strong>.<br>` +
      `See you at <strong>Mukh Kampul Branch, Kandal Province</strong> — venue for the contest and the wedding of <strong>Huokaing Thara &amp; Khen Lyda</strong>!`;
  }

  feedback.classList.add('show');
  event.target.reset();
  setLanguage(activeLang);
}

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

document.addEventListener('DOMContentLoaded', () => {
  setLanguage('km');
});
