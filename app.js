// ============================================================
// PIZZA DEEG PLANNER — APP LOGICA
// ============================================================

// ─── STATE ───────────────────────────────────────────────────
const state = {
  view: 'planner',
  eatingTime: null,       // Date object, wanneer wil je eten
  pizzaCount: 4,          // aantal pizza's (globaal)
  filters: {
    category: '',
    flour: ''
  },
  savedFavorites: new Set(),  // Set van recipe IDs
  customRecipes: [],           // Array van custom recipe objects
  detailRecipeId: null         // ID van huidig open recept
}

// ─── INIT ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', init)

function init() {
  loadFromStorage()
  setDefaultEatingTime()
  setupEventListeners()
  renderView('planner')
  renderAllRecipesGrid()
  renderFlourGuide()
}

// ─── STORAGE ──────────────────────────────────────────────────
function loadFromStorage() {
  try {
    const fav = localStorage.getItem('pizza-favorites')
    if (fav) state.savedFavorites = new Set(JSON.parse(fav))

    const custom = localStorage.getItem('pizza-custom-recipes')
    if (custom) state.customRecipes = JSON.parse(custom)

    const count = localStorage.getItem('pizza-count')
    if (count) state.pizzaCount = parseInt(count) || 4
  } catch (e) {
    console.warn('Storage laden mislukt:', e)
  }
}

function saveToStorage() {
  try {
    localStorage.setItem('pizza-favorites', JSON.stringify([...state.savedFavorites]))
    localStorage.setItem('pizza-custom-recipes', JSON.stringify(state.customRecipes))
    localStorage.setItem('pizza-count', state.pizzaCount)
  } catch (e) {
    console.warn('Storage opslaan mislukt:', e)
  }
}

// ─── STANDAARD EETMOMENT ──────────────────────────────────────
function setDefaultEatingTime() {
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  tomorrow.setHours(18, 0, 0, 0)
  const input = document.getElementById('eating-datetime')
  if (input) input.value = toDatetimeLocal(tomorrow)
}

function toDatetimeLocal(date) {
  const pad = n => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth()+1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`
}

// ─── EVENT LISTENERS ──────────────────────────────────────────
function setupEventListeners() {
  // Navigatie
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const view = btn.dataset.view
      renderView(view)
    })
  })

  // Pizza teller (planner)
  document.getElementById('count-minus').addEventListener('click', () => {
    if (state.pizzaCount > 1) {
      state.pizzaCount--
      document.getElementById('count-value').textContent = state.pizzaCount
      saveToStorage()
    }
  })
  document.getElementById('count-plus').addEventListener('click', () => {
    if (state.pizzaCount < 20) {
      state.pizzaCount++
      document.getElementById('count-value').textContent = state.pizzaCount
      saveToStorage()
    }
  })
  document.getElementById('count-value').textContent = state.pizzaCount

  // Snelknoppen
  document.querySelectorAll('.quick-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.quick-btn').forEach(b => b.classList.remove('selected'))
      btn.classList.add('selected')
      applyQuickTime(btn.dataset.hours, btn.dataset.preset)
    })
  })

  // Zoekknop
  document.getElementById('planner-search-btn').addEventListener('click', runPlanner)

  // Enter op datetime input
  document.getElementById('eating-datetime').addEventListener('keydown', e => {
    if (e.key === 'Enter') runPlanner()
  })

  // Filters receptenview
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const filterType = btn.dataset.filter
      const value = btn.dataset.value

      // Actief markeren binnen de groep
      const group = filterType === 'category'
        ? document.getElementById('filter-category')
        : document.getElementById('filter-flour')
      group.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'))
      btn.classList.add('active')

      state.filters[filterType] = value
      renderAllRecipesGrid()
    })
  })

  // Opgeslagen — nieuw recept toevoegen
  document.getElementById('add-custom-btn').addEventListener('click', openCustomModal)

  // Modal sluiten
  document.getElementById('modal-close').addEventListener('click', closeCustomModal)
  document.getElementById('modal-cancel').addEventListener('click', closeCustomModal)
  document.getElementById('custom-recipe-modal').addEventListener('click', e => {
    if (e.target === document.getElementById('custom-recipe-modal')) closeCustomModal()
  })

  // Modal formulier
  document.getElementById('custom-recipe-form').addEventListener('submit', submitCustomRecipe)

  // Detail sluiten
  document.getElementById('detail-close').addEventListener('click', closeDetail)
  document.getElementById('recipe-detail').addEventListener('click', e => {
    if (e.target === document.getElementById('recipe-detail')) closeDetail()
  })

  // Detail favoriet knop
  document.getElementById('detail-fav-btn').addEventListener('click', () => {
    if (state.detailRecipeId) toggleFavorite(state.detailRecipeId)
  })

  // Meel-gids toggle
  const flourToggle = document.getElementById('flour-guide-toggle')
  if (flourToggle) {
    flourToggle.addEventListener('click', () => {
      const content = document.getElementById('flour-guide-content')
      const isOpen = flourToggle.getAttribute('aria-expanded') === 'true'
      flourToggle.setAttribute('aria-expanded', !isOpen)
      content.classList.toggle('hidden', isOpen)
    })
  }

  // Toets ESC sluit overlays
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeDetail()
      closeCustomModal()
    }
  })
}

// ─── VIEW NAVIGATIE ───────────────────────────────────────────
function renderView(viewName) {
  state.view = viewName

  // Toggle views — verwijder ook hidden zodat !important niet wint
  document.querySelectorAll('.view').forEach(v => {
    v.classList.remove('active')
    v.classList.add('hidden')
  })
  const el = document.getElementById('view-' + viewName)
  if (el) {
    el.classList.add('active')
    el.classList.remove('hidden')
  }

  // Toggle nav
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.view === viewName)
  })

  if (viewName === 'opgeslagen') renderSavedView()
}

// ─── SNELKNOPPEN PLANNER ──────────────────────────────────────
function applyQuickTime(hours, preset) {
  const now = new Date()
  let target

  if (hours) {
    target = new Date(now.getTime() + parseFloat(hours) * 60 * 60 * 1000)
  } else if (preset) {
    target = new Date()
    switch (preset) {
      case 'tonight':
        target.setHours(18, 0, 0, 0)
        if (target <= now) target.setDate(target.getDate() + 1)
        break
      case 'tomorrow-noon':
        target.setDate(target.getDate() + 1)
        target.setHours(12, 0, 0, 0)
        break
      case 'tomorrow-evening':
        target.setDate(target.getDate() + 1)
        target.setHours(18, 0, 0, 0)
        break
      case 'day-after':
        target.setDate(target.getDate() + 2)
        target.setHours(18, 0, 0, 0)
        break
    }
  }

  if (target) {
    document.getElementById('eating-datetime').value = toDatetimeLocal(target)
    runPlanner(target)
  }
}

// ─── PLANNER UITVOEREN ────────────────────────────────────────
function runPlanner(presetTime) {
  const input = document.getElementById('eating-datetime')
  const eatingTime = presetTime instanceof Date ? presetTime : new Date(input.value)

  if (!eatingTime || isNaN(eatingTime.getTime())) {
    alert('Kies eerst een datum en tijd.')
    return
  }

  state.eatingTime = eatingTime

  const now = new Date()
  const hoursAvailable = (eatingTime - now) / (1000 * 60 * 60)

  if (hoursAvailable < 0.5) {
    alert('Het gekozen tijdstip ligt in het verleden. Kies een tijdstip in de toekomst.')
    return
  }

  // Toon resultaten
  document.getElementById('planner-empty').classList.add('hidden')
  const resultsEl = document.getElementById('planner-results')
  resultsEl.classList.remove('hidden')

  // Titel
  document.getElementById('results-title').textContent =
    `Pizza ${formatDateTimeFull(eatingTime)} — ${formatHours(hoursAvailable)} beschikbaar`
  document.getElementById('results-subtitle').textContent =
    `Voor ${state.pizzaCount} pizza's. Klik op een recept voor de stap-voor-stap tijdlijn.`

  // Sorteer recepten
  const allRecipes = getAllRecipes()
  const matched = allRecipes.filter(r => {
    const min = r.minHours || 0
    const max = r.maxHours || 9999
    return hoursAvailable >= min && hoursAvailable <= (max * 1.15) // 15% marge
  })
  const possible = allRecipes.filter(r => {
    const min = r.minHours || 0
    return hoursAvailable >= min * 0.75 && !matched.includes(r)
  })

  // Render matched
  const matchedGrid = document.getElementById('matched-recipes-grid')
  const matchedSection = document.getElementById('planner-matched')
  if (matched.length > 0) {
    matchedGrid.innerHTML = matched
      .sort((a, b) => a.minHours - b.minHours)
      .map(r => renderRecipeCard(r, { showStartTime: true, eatingTime, isMatch: true }))
      .join('')
    matchedSection.classList.remove('hidden')
    bindCardEvents(matchedGrid, eatingTime)
  } else {
    matchedSection.classList.add('hidden')
  }

  // Render possible
  const possibleGrid = document.getElementById('possible-recipes-grid')
  const possibleSection = document.getElementById('planner-possible')
  if (possible.length > 0) {
    possibleGrid.innerHTML = possible
      .sort((a, b) => a.minHours - b.minHours)
      .map(r => renderRecipeCard(r, { showStartTime: true, eatingTime, isMatch: false }))
      .join('')
    possibleSection.classList.remove('hidden')
    bindCardEvents(possibleGrid, eatingTime)
  } else {
    possibleSection.classList.add('hidden')
  }

  // Geen resultaten
  const nomatch = document.getElementById('planner-nomatch')
  if (matched.length === 0 && possible.length === 0) {
    nomatch.classList.remove('hidden')
  } else {
    nomatch.classList.add('hidden')
  }
}

// ─── ALLE RECEPTEN WEERGAVE ───────────────────────────────────
function renderAllRecipesGrid() {
  const grid = document.getElementById('all-recipes-grid')
  if (!grid) return

  let recipes = [...RECIPES]

  // Filter op categorie
  if (state.filters.category) {
    recipes = recipes.filter(r => r.category === state.filters.category)
  }

  // Filter op meelsoort
  if (state.filters.flour) {
    recipes = recipes.filter(r => r.flourTypes && r.flourTypes.includes(state.filters.flour))
  }

  if (recipes.length === 0) {
    grid.innerHTML = `<div class="no-match-msg" style="grid-column:1/-1">Geen recepten gevonden voor deze filter.</div>`
    return
  }

  grid.innerHTML = recipes.map(r => renderRecipeCard(r, {})).join('')
  bindCardEvents(grid, null)
}

// ─── OPGESLAGEN VIEW ──────────────────────────────────────────
function renderSavedView() {
  const favSection = document.getElementById('favorites-section')
  const favGrid = document.getElementById('favorites-grid')
  const customSection = document.getElementById('custom-section')
  const customGrid = document.getElementById('custom-recipes-grid')
  const emptyEl = document.getElementById('saved-empty')

  const hasFavorites = state.savedFavorites.size > 0
  const hasCustom = state.customRecipes.length > 0

  if (!hasFavorites && !hasCustom) {
    emptyEl.classList.remove('hidden')
    favSection.classList.add('hidden')
    customSection.classList.add('hidden')
    return
  }

  emptyEl.classList.add('hidden')

  // Favorieten
  if (hasFavorites) {
    const favRecipes = RECIPES.filter(r => state.savedFavorites.has(r.id))
    favGrid.innerHTML = favRecipes.map(r => renderRecipeCard(r, {})).join('')
    bindCardEvents(favGrid, null)
    favSection.classList.remove('hidden')
  } else {
    favSection.classList.add('hidden')
  }

  // Eigen recepten
  if (hasCustom) {
    customGrid.innerHTML = state.customRecipes.map(r => renderRecipeCard(r, { isCustom: true })).join('')
    bindCardEvents(customGrid, null)
    customSection.classList.remove('hidden')
  } else {
    customSection.classList.add('hidden')
  }
}

// ─── RECIPE CARD HTML ─────────────────────────────────────────
function renderRecipeCard(recipe, options = {}) {
  const { showStartTime, eatingTime, isMatch, isCustom } = options
  const catInfo = CATEGORY_INFO[recipe.category] || { label: recipe.category, color: '#888' }
  const isFav = state.savedFavorites.has(recipe.id)

  // Meel labels
  const flourLabel = (recipe.flourTypes || [])
    .map(f => FLOUR_INFO[f]?.short || f)
    .join(' + ')

  // Moeilijkheidsgraad stipjes
  const diff = recipe.difficulty || 1
  const diffDots = [1,2,3].map(n => `<span class="difficulty-dot ${n <= diff ? 'filled' : ''}"></span>`).join('')

  // Badge class
  const badgeClass = isCustom ? 'badge-custom' : `badge-${recipe.category}`
  const badgeLabel = isCustom ? '📝 Eigen recept' : catInfo.label

  // Starttijd hint (vanuit planner)
  let timeHintHtml = ''
  if (showStartTime && eatingTime && recipe.steps && recipe.steps.length > 0) {
    const firstStep = recipe.steps[0]
    const startTime = new Date(eatingTime.getTime() - firstStep.minutesBefore * 60000)
    timeHintHtml = `
      <div class="card-time-hint">
        <div class="card-time-hint-label">🕐 Begin met deeg</div>
        <div class="card-time-hint-value">${formatDateTime(startTime)}</div>
      </div>`
  } else if (showStartTime && eatingTime && recipe.minHours) {
    const startTime = new Date(eatingTime.getTime() - recipe.minHours * 60 * 60000)
    timeHintHtml = `
      <div class="card-time-hint">
        <div class="card-time-hint-label">🕐 Begin uiterlijk</div>
        <div class="card-time-hint-value">${formatDateTime(startTime)}</div>
      </div>`
  }

  // Rijstijd label
  const riseLabel = recipe.minHours === recipe.maxHours
    ? `${recipe.minHours}u`
    : `${recipe.minHours}–${recipe.maxHours}u`

  return `
    <div class="recipe-card ${isMatch ? 'card-match' : ''} ${isCustom ? 'card-custom' : ''}"
         data-recipe-id="${recipe.id}"
         role="button"
         tabindex="0"
         aria-label="Bekijk recept: ${recipe.name}">
      <button class="card-fav-btn ${isFav ? 'is-fav' : ''}"
              data-fav-id="${recipe.id}"
              aria-label="${isFav ? 'Verwijder uit favorieten' : 'Voeg toe aan favorieten'}"
              title="${isFav ? 'Verwijder favoriet' : 'Opslaan als favoriet'}">
        ${isFav ? '★' : '☆'}
      </button>

      <span class="card-badge ${badgeClass}">${badgeLabel}</span>

      <h3 class="card-name">${recipe.name}</h3>
      <p class="card-subtitle">${recipe.subtitle || ''}</p>

      <div class="card-meta">
        <span class="card-meta-chip">🌾 ${flourLabel || 'Eigen meel'}</span>
        <span class="card-meta-chip">💧 ${recipe.hydration}%</span>
        <span class="card-meta-chip">⏱ ${riseLabel}</span>
      </div>

      ${timeHintHtml}

      <div class="card-action-row">
        <div class="card-difficulty" title="${DIFFICULTY_INFO[diff]?.label || ''}">
          ${diffDots}
        </div>
        <span class="card-open-btn">Bekijk recept →</span>
      </div>
    </div>`
}

// ─── CARD EVENT BINDING ───────────────────────────────────────
function bindCardEvents(container, eatingTime) {
  // Kaart openen (klik op kaart)
  container.querySelectorAll('.recipe-card').forEach(card => {
    card.addEventListener('click', e => {
      // Niet openen als op favoriet-knop geklikt
      if (e.target.closest('.card-fav-btn')) return
      const id = card.dataset.recipeId
      openDetail(id, eatingTime)
    })
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        const id = card.dataset.recipeId
        openDetail(id, eatingTime)
      }
    })
  })

  // Favoriet knop
  container.querySelectorAll('.card-fav-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation()
      const id = btn.dataset.favId
      toggleFavorite(id)
    })
  })
}

// ─── RECIPE DETAIL OPENEN ─────────────────────────────────────
function openDetail(recipeId, eatingTime) {
  state.detailRecipeId = recipeId

  const recipe = findRecipe(recipeId)
  if (!recipe) return

  // Gebruik opgegeven eatingTime of state.eatingTime
  const useEatingTime = eatingTime || state.eatingTime

  // Render content
  const contentEl = document.getElementById('detail-content')
  contentEl.innerHTML = renderDetailContent(recipe, useEatingTime)

  // Favoriet knop bijwerken
  updateDetailFavBtn(recipeId)

  // Teller events in detail bindingen
  bindDetailCounterEvents(recipe, useEatingTime)

  // Toon overlay
  document.getElementById('recipe-detail').classList.remove('hidden')
  document.body.style.overflow = 'hidden'

  // Scroll naar boven
  document.querySelector('.detail-panel').scrollTop = 0
}

function closeDetail() {
  document.getElementById('recipe-detail').classList.add('hidden')
  document.body.style.overflow = ''
  state.detailRecipeId = null
}

function updateDetailFavBtn(recipeId) {
  const btn = document.getElementById('detail-fav-btn')
  const isFav = state.savedFavorites.has(recipeId)
  btn.classList.toggle('is-fav', isFav)
  btn.textContent = isFav ? '★' : '☆'
  btn.title = isFav ? 'Verwijder uit favorieten' : 'Opslaan als favoriet'
}

// ─── DETAIL CONTENT RENDEREN ──────────────────────────────────
function renderDetailContent(recipe, eatingTime) {
  const catInfo = CATEGORY_INFO[recipe.category] || { label: recipe.category }
  const diff = recipe.difficulty || 1
  const diffLabel = DIFFICULTY_INFO[diff]?.label || ''
  const flourLabel = (recipe.flourTypes || [])
    .map(f => FLOUR_INFO[f]?.label || f)
    .join(' + ')

  // Tags
  const tagsHtml = (recipe.tags || [])
    .map(t => `<span class="detail-tag">${t}</span>`)
    .join('')

  // Badge
  const badgeClass = recipe.isCustom ? 'badge-custom' : `badge-${recipe.category}`
  const badgeLabel = recipe.isCustom ? '📝 Eigen recept' : catInfo.label

  return `
    <!-- HEADER -->
    <div class="detail-header">
      <div class="detail-badge-row">
        <span class="card-badge ${badgeClass}">${badgeLabel}</span>
        <span class="card-badge" style="background:rgba(255,255,255,0.06);color:var(--text-dim)">
          ${[1,2,3].map(n => n <= diff ? '●' : '○').join('')} ${diffLabel}
        </span>
      </div>
      <h2 class="detail-name" id="detail-recipe-name">${recipe.name}</h2>
      <p class="detail-subtitle">${recipe.subtitle || ''}</p>
      <p class="detail-description">${recipe.description || ''}</p>
      <div class="detail-tags">${tagsHtml}</div>
    </div>

    <!-- HOUTOVEN INFO -->
    ${recipe.woodOven ? `
    <div class="detail-section">
      <div class="detail-section-title">🔥 Houtoven</div>
      <div class="oven-info">
        <div class="oven-info-item">
          <span class="oven-info-label">Temperatuur</span>
          <span class="oven-info-value">${recipe.woodOven.temp}</span>
        </div>
        <div class="oven-info-item">
          <span class="oven-info-label">Baktijd</span>
          <span class="oven-info-value">${recipe.woodOven.bakingTime}</span>
        </div>
        <div class="oven-info-tips">💡 ${recipe.woodOven.tips}</div>
      </div>
    </div>
    ` : ''}

    <!-- MEELSOORT INFO -->
    ${renderFlourInfoBlock(recipe.flourTypes)}

    <!-- INGREDIËNTEN -->
    <div class="detail-section">
      <div class="detail-section-title">🧮 Ingrediënten</div>
      <div class="ingredients-header">
        <span style="font-size:14px;color:var(--text-dim)">🌾 ${flourLabel}</span>
        <div class="ingredients-counter counter-control" id="detail-counter">
          <button class="counter-btn" id="detail-count-minus" aria-label="Minder pizza's">−</button>
          <span class="counter-value" id="detail-count-value">${state.pizzaCount}</span>
          <button class="counter-btn" id="detail-count-plus" aria-label="Meer pizza's">+</button>
        </div>
      </div>
      <div id="ingredients-list">
        ${renderIngredients(recipe, state.pizzaCount)}
      </div>
    </div>

    <!-- TIJDLIJN / WERKWIJZE -->
    <div class="detail-section">
      <div class="detail-section-title">⏱ ${recipe.isCustom ? 'Werkwijze' : 'Tijdlijn'}</div>
      ${recipe.isCustom
        ? renderCustomMethod(recipe)
        : renderTimeline(recipe, eatingTime)
      }
    </div>
  `
}

// ─── INGREDIENT SCALING ───────────────────────────────────────
function renderIngredients(recipe, pizzaCount) {
  if (!recipe.baseIngredients) return '<p style="color:var(--text-dim)">Geen ingrediënten opgegeven.</p>'

  const base = recipe.baseIngredients
  const servings = recipe.servings || 4
  const factor = pizzaCount / servings

  const fmt = (val) => {
    const scaled = val * factor
    if (scaled < 2) return scaled.toFixed(1)
    if (scaled < 10) return Math.round(scaled * 10) / 10
    return Math.round(scaled)
  }

  const flourInfo = (recipe.flourTypes || []).map(f => FLOUR_INFO[f]?.label || f)

  // Meelregel(s) — onderscheid blend
  let flourRows = ''
  if (recipe.flourTypes && recipe.flourTypes.length === 2) {
    // Blend: toon 50/50 verdeling als indicatie (tenzij blend recipe geeft exacte info)
    const totalFlour = fmt(base.flour)
    const half1 = Math.round(base.flour * factor * 0.7)
    const half2 = Math.round(base.flour * factor * 0.3)
    if (recipe.id === 'blend-72u') {
      flourRows = `
        <div class="ingredient-row">
          <span class="ingredient-name">Napoletana 00 (70%)</span>
          <span class="ingredient-amount">${Math.round(base.flour * factor * 0.7)}<span class="ingredient-unit">g</span></span>
        </div>
        <div class="ingredient-row">
          <span class="ingredient-name">Manitoba (30%)</span>
          <span class="ingredient-amount">${Math.round(base.flour * factor * 0.3)}<span class="ingredient-unit">g</span></span>
        </div>`
    } else {
      flourRows = `
        <div class="ingredient-row">
          <span class="ingredient-name">${flourInfo[0]} (50%)</span>
          <span class="ingredient-amount">${Math.round(base.flour * factor * 0.5)}<span class="ingredient-unit">g</span></span>
        </div>
        <div class="ingredient-row">
          <span class="ingredient-name">${flourInfo[1]} (50%)</span>
          <span class="ingredient-amount">${Math.round(base.flour * factor * 0.5)}<span class="ingredient-unit">g</span></span>
        </div>`
    }
  } else {
    flourRows = `
      <div class="ingredient-row">
        <span class="ingredient-name">${flourInfo[0] || 'Bloem'}</span>
        <span class="ingredient-amount">${fmt(base.flour)}<span class="ingredient-unit">g</span></span>
      </div>`
  }

  return `
    <div class="ingredients-list">
      ${flourRows}
      <div class="ingredient-row">
        <span class="ingredient-name">Water</span>
        <span class="ingredient-amount">${fmt(base.water)}<span class="ingredient-unit">g</span></span>
      </div>
      <div class="ingredient-row">
        <span class="ingredient-name">Zout</span>
        <span class="ingredient-amount">${fmt(base.salt)}<span class="ingredient-unit">g</span></span>
      </div>
      <div class="ingredient-or-divider">— Gist (kies één) —</div>
      <div class="ingredient-row">
        <span class="ingredient-name">Droge gist</span>
        <span class="ingredient-amount">${fmt(base.dryYeast)}<span class="ingredient-unit">g</span></span>
      </div>
      <div class="ingredient-row">
        <span class="ingredient-name dimmed">of verse gist</span>
        <span class="ingredient-amount" style="color:var(--text-dim)">${fmt(base.freshYeast)}<span class="ingredient-unit">g</span></span>
      </div>
      ${base.oil ? `
      <div class="ingredient-row">
        <span class="ingredient-name">Olijfolie (optioneel)</span>
        <span class="ingredient-amount">${fmt(base.oil)}<span class="ingredient-unit">g</span></span>
      </div>` : ''}
      <div class="ingredient-row" style="background:rgba(212,168,64,0.06)">
        <span class="ingredient-name" style="color:var(--gold);font-size:12px;text-transform:uppercase;letter-spacing:0.06em">Hydratatie</span>
        <span class="ingredient-amount" style="color:var(--gold)">${recipe.hydration}<span class="ingredient-unit">%</span></span>
      </div>
    </div>`
}

// ─── DETAIL COUNTER EVENTS ────────────────────────────────────
function bindDetailCounterEvents(recipe, eatingTime) {
  let count = state.pizzaCount

  const updateIngredients = () => {
    document.getElementById('ingredients-list').innerHTML = renderIngredients(recipe, count)
    document.getElementById('detail-count-value').textContent = count
  }

  const minusBtn = document.getElementById('detail-count-minus')
  const plusBtn = document.getElementById('detail-count-plus')

  if (minusBtn) minusBtn.addEventListener('click', () => {
    if (count > 1) { count--; updateIngredients() }
  })
  if (plusBtn) plusBtn.addEventListener('click', () => {
    if (count < 20) { count++; updateIngredients() }
  })
}

// ─── TIJDLIJN RENDEREN ────────────────────────────────────────
function renderTimeline(recipe, eatingTime) {
  if (!recipe.steps || recipe.steps.length === 0) {
    return '<p style="color:var(--text-dim);font-size:14px">Geen tijdlijn beschikbaar voor dit recept.</p>'
  }

  // Bovenaan: hint over eetmoment
  let hintHtml = ''
  if (eatingTime) {
    hintHtml = `
      <div class="timeline-eating-hint">
        <span class="timeline-eating-hint-icon">🍕</span>
        <div>
          <div style="font-size:12px;color:var(--green);font-weight:700;text-transform:uppercase;letter-spacing:0.07em;margin-bottom:2px">Eetmoment</div>
          <div style="font-weight:600">${formatDateTimeFull(eatingTime)}</div>
        </div>
      </div>`
  } else {
    hintHtml = `
      <div class="timeline-no-time">
        ⚡ Gebruik de <strong>Planner</strong> voor exacte kloktijden per stap.
        Hieronder zie je de relatieve tijden (hoeveel uur vóór het eetmoment).
      </div>`
  }

  // Stappen renderen
  const stepsHtml = recipe.steps.map((step) => {
    const isPassive = step.isPassive

    let timeLabel = ''
    if (eatingTime) {
      const stepTime = new Date(eatingTime.getTime() - step.minutesBefore * 60000)
      timeLabel = formatDateTime(stepTime)
    } else {
      timeLabel = `T − ${formatDuration(step.minutesBefore)}`
    }

    const durationLabel = step.duration > 0
      ? `<span class="step-duration-badge ${isPassive ? 'passive-badge' : ''}">${isPassive ? '⏳ ' : '🖐 '}${formatDuration(step.duration)}</span>`
      : ''

    const dotClass = isPassive ? 'passive-dot' : 'active-dot'

    return `
      <div class="timeline-step">
        <div class="step-dot-col">
          <div class="step-dot ${dotClass}"></div>
        </div>
        <div class="step-body">
          <div class="step-time-label">${timeLabel}</div>
          <div class="step-phase">${step.phase}</div>
          <div class="step-title">${step.title}</div>
          ${durationLabel}
          <div class="step-description">${step.description}</div>
        </div>
      </div>`
  }).join('')

  // Eetmoment stap
  const eatLabel = eatingTime
    ? formatDateTimeFull(eatingTime)
    : 'T − 0 min'

  const eatingHtml = `
    <div class="timeline-eating">
      <span class="eating-icon">🍕</span>
      <div>
        <div class="eating-label">Pizza tijd!</div>
        <div class="eating-time-value">${eatLabel}</div>
      </div>
    </div>`

  return `${hintHtml}<div class="timeline">${stepsHtml}</div>${eatingHtml}`
}

// ─── EIGEN RECEPT METHODE ─────────────────────────────────────
function renderCustomMethod(recipe) {
  const methodHtml = recipe.method
    ? `<div class="custom-method">${escapeHtml(recipe.method)}</div>`
    : '<p style="color:var(--text-dim)">Geen werkwijze opgegeven.</p>'

  const notesHtml = recipe.notes
    ? `<div style="margin-top:16px;padding:14px;background:rgba(212,168,64,0.08);border:1px solid var(--border-gold);border-radius:var(--radius-sm);font-size:14px;color:var(--text-dim);line-height:1.6">
         <strong style="color:var(--gold);font-size:12px;text-transform:uppercase;letter-spacing:0.06em">📌 Notities</strong><br><br>
         ${escapeHtml(recipe.notes)}
       </div>`
    : ''

  return methodHtml + notesHtml
}

// ─── FAVORIETEN ───────────────────────────────────────────────
function toggleFavorite(recipeId) {
  // Eigen recepten kunnen niet als favoriet worden opgeslagen (zijn al opgeslagen)
  if (state.customRecipes.find(r => r.id === recipeId)) return

  if (state.savedFavorites.has(recipeId)) {
    state.savedFavorites.delete(recipeId)
  } else {
    state.savedFavorites.add(recipeId)
  }

  saveToStorage()

  // Update alle knopjes in de huidige DOM
  document.querySelectorAll(`[data-fav-id="${recipeId}"]`).forEach(btn => {
    const isFav = state.savedFavorites.has(recipeId)
    btn.classList.toggle('is-fav', isFav)
    btn.textContent = isFav ? '★' : '☆'
    btn.title = isFav ? 'Verwijder favoriet' : 'Opslaan als favoriet'
  })

  // Update detail panel knop
  if (state.detailRecipeId === recipeId) updateDetailFavBtn(recipeId)

  // Als we in de opgeslagen view zijn, herrender
  if (state.view === 'opgeslagen') renderSavedView()
}

// ─── CUSTOM RECIPE MODAL ──────────────────────────────────────
function openCustomModal() {
  document.getElementById('custom-recipe-form').reset()
  document.getElementById('custom-recipe-modal').classList.remove('hidden')
  document.body.style.overflow = 'hidden'
  document.getElementById('cr-name').focus()
}

function closeCustomModal() {
  document.getElementById('custom-recipe-modal').classList.add('hidden')
  document.body.style.overflow = ''
}

function submitCustomRecipe(e) {
  e.preventDefault()

  const name = document.getElementById('cr-name').value.trim()
  const method = document.getElementById('cr-method').value.trim()

  if (!name) {
    alert('Vul een naam in voor het recept.')
    document.getElementById('cr-name').focus()
    return
  }
  if (!method) {
    alert('Vul de werkwijze in.')
    document.getElementById('cr-method').focus()
    return
  }

  const minH = parseFloat(document.getElementById('cr-min-hours').value) || 12
  const maxH = parseFloat(document.getElementById('cr-max-hours').value) || 16

  const newRecipe = {
    id: 'custom-' + Date.now(),
    name,
    subtitle: document.getElementById('cr-subtitle').value.trim(),
    description: document.getElementById('cr-description').value.trim(),
    category: document.getElementById('cr-category').value,
    flourTypes: [document.getElementById('cr-flour-type').value],
    hydration: parseInt(document.getElementById('cr-hydration').value) || 65,
    minHours: minH,
    maxHours: maxH,
    difficulty: parseInt(document.getElementById('cr-difficulty').value) || 2,
    servings: parseInt(document.getElementById('cr-servings').value) || 4,
    baseIngredients: {
      flour: parseFloat(document.getElementById('cr-flour-grams').value) || 640,
      water: parseFloat(document.getElementById('cr-water').value) || 416,
      salt: parseFloat(document.getElementById('cr-salt').value) || 18,
      dryYeast: parseFloat(document.getElementById('cr-dry-yeast').value) || 1,
      freshYeast: parseFloat(document.getElementById('cr-fresh-yeast').value) || 3,
      oil: 0
    },
    woodOven: {
      temp: document.getElementById('cr-oven-temp').value.trim() || '400–450°C',
      bakingTime: document.getElementById('cr-baking-time').value.trim() || 'Ca. 90 seconden',
      tips: ''
    },
    method,
    notes: document.getElementById('cr-notes').value.trim(),
    isCustom: true,
    steps: [] // Eigen recepten hebben geen gedetailleerde stappen
  }

  state.customRecipes.push(newRecipe)
  saveToStorage()
  closeCustomModal()
  renderView('opgeslagen')
}

// ─── MEEL GIDS RENDEREN ───────────────────────────────────────
function renderFlourGuide() {
  const grid = document.getElementById('flour-cards-grid')
  if (!grid) return

  grid.innerHTML = Object.entries(FLOUR_INFO).map(([key, f]) => {
    const borderColor = f.color || '#888'
    return `
      <div class="flour-card" style="--card-accent: ${borderColor}">
        <div class="flour-card-header">
          <span class="flour-card-emoji">${f.emoji || '🌾'}</span>
          <span class="flour-card-name">${f.label}</span>
          <span class="flour-card-group">${f.group || ''}</span>
        </div>
        <div class="flour-card-specs">
          <div class="flour-spec-chip">
            <span class="flour-spec-label">W-waarde</span>
            <span class="flour-spec-value">${f.w || '—'}</span>
          </div>
          <div class="flour-spec-chip">
            <span class="flour-spec-label">Eiwit</span>
            <span class="flour-spec-value">${f.protein || '—'}</span>
          </div>
        </div>
        <div class="flour-card-ideal">
          <span style="color:var(--verde)">⏱</span>
          Ideaal voor: ${f.idealFor || '—'}
        </div>
        <div class="flour-card-description">${f.description || ''}</div>
      </div>`
  }).join('')
}

// ─── MEELINFO IN DETAIL PANEL ─────────────────────────────────
function renderFlourInfoBlock(flourTypes) {
  if (!flourTypes || flourTypes.length === 0) return ''

  const infos = flourTypes
    .map(key => FLOUR_INFO[key])
    .filter(Boolean)

  if (infos.length === 0) return ''

  return `
    <div class="detail-section">
      <div class="detail-section-title">🌾 Meelsoort${infos.length > 1 ? 'en' : ''}</div>
      ${infos.map(f => `
        <div class="flour-info-block" style="border-left-color: ${f.color || '#888'}">
          <div class="flour-info-top">
            <span class="flour-info-emoji">${f.emoji || '🌾'}</span>
            <div>
              <div class="flour-info-name">${f.label}</div>
              <div class="flour-info-specs">
                <span>W: <strong>${f.w}</strong></span>
                <span>Eiwit: <strong>${f.protein}</strong></span>
                <span>Ideaal: <strong>${f.idealFor}</strong></span>
              </div>
            </div>
          </div>
          <div class="flour-info-desc">${f.description}</div>
        </div>`).join('')}
    </div>`
}

// ─── HULPFUNCTIES DATUM/TIJD ───────────────────────────────────

function formatDateTime(date) {
  if (!date || isNaN(date.getTime())) return '—'

  const now = new Date()
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const stepDay = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  const dayDiff = Math.round((stepDay - todayStart) / (24 * 60 * 60 * 1000))

  const time = date.toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' })

  if (dayDiff === 0) return `Vandaag ${time}`
  if (dayDiff === 1) return `Morgen ${time}`
  if (dayDiff === 2) return `Overmorgen ${time}`
  if (dayDiff === -1) return `Gisteren ${time}`
  if (dayDiff < 0) return `${Math.abs(dayDiff)} dagen geleden ${time}`

  const days = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag']
  const dayName = days[date.getDay()]
  return `${dayName.charAt(0).toUpperCase() + dayName.slice(1)} ${time}`
}

function formatDateTimeFull(date) {
  if (!date || isNaN(date.getTime())) return '—'

  const now = new Date()
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const stepDay = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  const dayDiff = Math.round((stepDay - todayStart) / (24 * 60 * 60 * 1000))

  const time = date.toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' })

  const days = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag']
  const months = ['januari','februari','maart','april','mei','juni','juli','augustus','september','oktober','november','december']

  if (dayDiff === 0) return `vandaag om ${time}`
  if (dayDiff === 1) return `morgen om ${time}`
  if (dayDiff === 2) return `overmorgen om ${time}`

  return `${days[date.getDay()]} ${date.getDate()} ${months[date.getMonth()]} om ${time}`
}

function formatHours(hours) {
  if (hours < 1) return `${Math.round(hours * 60)} minuten`
  const h = Math.floor(hours)
  const m = Math.round((hours - h) * 60)
  if (m === 0) return `${h} uur`
  return `${h} uur ${m} min`
}

function formatDuration(minutes) {
  if (!minutes || minutes === 0) return ''
  if (minutes < 60) return `${minutes} min`
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  if (m === 0) return `${h} uur`
  return `${h}u ${m}min`
}

// ─── HELPER FUNCTIES ──────────────────────────────────────────

function getAllRecipes() {
  return [...RECIPES, ...state.customRecipes]
}

function findRecipe(id) {
  return getAllRecipes().find(r => r.id === id)
}

function escapeHtml(str) {
  if (!str) return ''
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
    .replace(/\n/g, '<br>')
}
