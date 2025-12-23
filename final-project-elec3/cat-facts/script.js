// API base URL (Heroku endpoint is unreliable; using catfact.ninja instead)
const API_BASE_URL = 'https://catfact.ninja';

// Fallback facts in case the API is unavailable
const FALLBACK_FACTS = [
	'A group of cats is called a clowder.',
	'Cats can rotate their ears 180 degrees.',
	'The hearing of the average cat is at least five times keener than that of a human adult.',
	'Most cats have no eyelashes.',
	'A cat has 230 bones in its body; a human has 206.',
];

// DOM elements
const factDisplay = document.getElementById('fact-display');
const loading = document.getElementById('loading');
const getFactBtn = document.getElementById('get-fact-btn');
const getMultipleBtn = document.getElementById('get-multiple-btn');
const multipleFacts = document.getElementById('multiple-facts');
const loadMoreBtn = document.getElementById('load-more-btn');

// Pagination state for multi-fetch
const FACTS_PER_PAGE = 5;
let currentPage = 1;
let lastPage = null;

// Fetch JSON with timeout for reliability
async function fetchJson(path) {
	const controller = new AbortController();
	const timeout = setTimeout(() => controller.abort(), 8000);

	try {
		const response = await fetch(`${API_BASE_URL}${path}`, { signal: controller.signal });
		if (!response.ok) {
			throw new Error(`Request failed with status ${response.status}`);
		}
		return await response.json();
	} finally {
		clearTimeout(timeout);
	}
}

// Fetch a single random cat fact
async function getRandomFact() {
	try {
		showLoading(true);
		clearMultipleFacts();

		const data = await fetchJson('/fact');
		displayFact(data.fact);
	} catch (error) {
		displayFallback('single');
		console.error('Error:', error);
	} finally {
		showLoading(false);
	}
}

// Fetch multiple random cat facts
async function getMultipleFacts() {
	try {
		showLoading(true);
		clearSingleFact();
		clearMultipleFacts();
		resetPagination();

		const data = await fetchJson(`/facts?limit=${FACTS_PER_PAGE}&page=${currentPage}`);
		const facts = data?.data || data || [];
		currentPage = data?.current_page || 1;
		lastPage = data?.last_page || null;
		displayMultipleFacts(facts, false);
		updateLoadMoreVisibility(canLoadMore());
	} catch (error) {
		displayFallback('multi');
		updateLoadMoreVisibility(false);
		console.error('Error:', error);
	} finally {
		showLoading(false);
	}
}

// Load more facts (next page)
async function loadMoreFacts() {
	if (!canLoadMore()) return;

	try {
		showLoading(true);
		const nextPage = currentPage + 1;
		const data = await fetchJson(`/facts?limit=${FACTS_PER_PAGE}&page=${nextPage}`);
		const facts = data?.data || data || [];
		currentPage = data?.current_page || nextPage;
		lastPage = data?.last_page || lastPage;
		displayMultipleFacts(facts, true);
		updateLoadMoreVisibility(canLoadMore());
	} catch (error) {
		console.error('Error:', error);
		updateLoadMoreVisibility(false);
	} finally {
		showLoading(false);
	}
}

// Display a single fact
function displayFact(text) {
	factDisplay.innerHTML = `
		<div class="fact-text">
			<p>${text}</p>
		</div>
	`;
	factDisplay.style.display = 'block';
}

// Display multiple facts
function displayMultipleFacts(facts, append = false) {
	if (!append) {
		multipleFacts.innerHTML = '<h2>Cat Facts</h2>';
	}

	const startIndex = multipleFacts.querySelectorAll('.fact-card').length;

	facts.forEach((fact, index) => {
		const factCard = document.createElement('div');
	factCard.className = 'fact-card';
	factCard.innerHTML = `
			<div class="fact-number">${startIndex + index + 1}</div>
			<p>${fact.text || fact.fact}</p>
		`;
		multipleFacts.appendChild(factCard);
	});

	multipleFacts.style.display = 'grid';
}

// Use local fallback facts when API fails
function displayFallback(mode) {
	const shuffled = [...FALLBACK_FACTS].sort(() => Math.random() - 0.5);

	if (mode === 'multi') {
		displayMultipleFacts(shuffled.slice(0, 5).map(fact => ({ fact })), false);
		updateLoadMoreVisibility(false);
	} else {
		displayFact(shuffled[0]);
	}
}

// Display error message
function displayError(message) {
	factDisplay.innerHTML = `
		<div class="error">
			<p>${message}</p>
		</div>
	`;
	factDisplay.style.display = 'block';
}

// Show/hide loading indicator
function showLoading(show) {
	loading.style.display = show ? 'block' : 'none';
}

// Clear single fact display
function clearSingleFact() {
	factDisplay.innerHTML = '';
	factDisplay.style.display = 'none';
}

// Clear multiple facts display
function clearMultipleFacts() {
	multipleFacts.innerHTML = '';
	multipleFacts.style.display = 'none';
	updateLoadMoreVisibility(false);
	resetPagination();
}

function resetPagination() {
	currentPage = 1;
	lastPage = null;
}

function canLoadMore() {
	return typeof lastPage === 'number' && currentPage < lastPage;
}

function updateLoadMoreVisibility(show) {
	loadMoreBtn.style.display = show ? 'inline-block' : 'none';
}

// Event listeners
getFactBtn.addEventListener('click', getRandomFact);
getMultipleBtn.addEventListener('click', getMultipleFacts);
loadMoreBtn.addEventListener('click', loadMoreFacts);

// Load a fact on page load
window.addEventListener('DOMContentLoaded', getRandomFact);
