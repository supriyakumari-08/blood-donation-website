const initialDonors = [
  { name: 'Asha Rao', age: 28, bloodGroup: 'O+', location: 'Bengaluru', contact: '9876543210' },
  { name: 'Mohan Verma', age: 34, bloodGroup: 'AB+', location: 'Delhi', contact: '9123456780' },
  { name: 'Priya Shah', age: 25, bloodGroup: 'B+', location: 'Pune', contact: '9988776655' },
  { name: 'Ravi Kumar', age: 31, bloodGroup: 'A-', location: 'Chennai', contact: '9871234560' }
];

const storageKey = 'lifelink-donors';
let donors = JSON.parse(localStorage.getItem(storageKey)) || initialDonors;

const donorForm = document.getElementById('donorForm');
const donorMessage = document.getElementById('donorMessage');
const donorResults = document.getElementById('donorResults');
const searchBtn = document.getElementById('searchBtn');
const searchBloodGroup = document.getElementById('searchBloodGroup');
const searchCity = document.getElementById('searchCity');
const emergencyForm = document.getElementById('emergencyForm');
const requestMessage = document.getElementById('requestMessage');
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

function saveDonors() {
  localStorage.setItem(storageKey, JSON.stringify(donors));
}

function renderDonors(filterBloodGroup = '', filterCity = '') {
  const matches = donors.filter((donor) => {
    const bloodMatch = !filterBloodGroup || donor.bloodGroup === filterBloodGroup;
    const cityMatch = !filterCity || donor.location.toLowerCase().includes(filterCity.toLowerCase());
    return bloodMatch && cityMatch;
  });

  if (!matches.length) {
    donorResults.innerHTML = '<p class="result-card">No donors found for the selected filters.</p>';
    return;
  }

  donorResults.innerHTML = matches
    .map(
      (donor) => `
        <article class="result-card">
          <h3>${donor.name}</h3>
          <p>Blood Group: ${donor.bloodGroup}</p>
          <p>Location: ${donor.location}</p>
          <p>Age: ${donor.age}</p>
          <p>Contact: ${donor.contact}</p>
        </article>
      `
    )
    .join('');
}

donorForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const donor = {
    name: document.getElementById('name').value.trim(),
    age: Number(document.getElementById('age').value),
    bloodGroup: document.getElementById('bloodGroup').value,
    location: document.getElementById('location').value.trim(),
    contact: document.getElementById('contact').value.trim()
  };

  donors.unshift(donor);
  saveDonors();
  renderDonors();
  donorForm.reset();
  donorMessage.textContent = 'Thank you for joining LifeLink!';
});

searchBtn.addEventListener('click', () => {
  renderDonors(searchBloodGroup.value, searchCity.value);
});

emergencyForm.addEventListener('submit', (event) => {
  event.preventDefault();
  requestMessage.textContent = 'Emergency request received. Nearby donors will be notified shortly.';
  emergencyForm.reset();
});

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

renderDonors();
