(() => {
  const VERSION = {
    number: '1.0.9',
    name: 'Neon Ritual',
    notes: [
      'La scène entière respire plus fort : halos, rails, scanlines et lumières vivantes.',
      'Les cartes poussent encore le côté holographique avec foil animé et présence plus sale.',
      'Le board et les héros gagnent une vibe rituel techno franchement plus agressive.'
    ]
  };

  const STORAGE_KEY = 'black_vault_save_v109';
  const BOARD_SIZE = 5;
  const MAX_HAND = 8;
  const MAX_MANA = 10;
  const FX_LIFETIME = 820;
  const TRIBE_META = {
    Drone: { icon: '◌', colorClass: 'tribe-drone', label: 'Essaim drone' },
    Sentinel: { icon: '⬡', colorClass: 'tribe-sentinel', label: 'Mur sentinelle' },
    Raider: { icon: '⟐', colorClass: 'tribe-raider', label: 'Raiders burst' },
    Support: { icon: '✚', colorClass: 'tribe-support', label: 'Support sustain' },
    Beast: { icon: '✦', colorClass: 'tribe-beast', label: 'Bêtes d’impact' },
    Titan: { icon: '▣', colorClass: 'tribe-titan', label: 'Titans lourds' },
    'Ghost Code': { icon: '◈', colorClass: 'tribe-ghost-code', label: 'Ghost Code' },
    Artisan: { icon: '⌬', colorClass: 'tribe-artisan', label: 'Artisans value' },
    spell: { icon: '✶', colorClass: 'tribe-spell', label: 'Protocoles' },
    unit: { icon: '◼', colorClass: 'tribe-unit', label: 'Unités' }
  };

  const CARD_LIBRARY = {
    sparkDrifter: { id: 'sparkDrifter', name: 'Spark Drifter', type: 'unit', cost: 1, attack: 1, health: 2, tribe: 'Drone', text: 'Unité de démarrage correcte. Rien de sexy, mais ça fait le taf.', rarity: 'starter' },
    vaultGuard: { id: 'vaultGuard', name: 'Vault Guard', type: 'unit', cost: 2, attack: 2, health: 3, tribe: 'Sentinel', text: 'Mur mobile. Simple, propre.', rarity: 'starter' },
    arcRunner: { id: 'arcRunner', name: 'Arc Runner', type: 'unit', cost: 3, attack: 3, health: 2, tribe: 'Raider', text: 'Quand cette unité attaque, elle gagne +1 attaque ce tour.', rarity: 'starter', onAttackSelfBuff: 1 },
    shellMedic: { id: 'shellMedic', name: 'Shell Medic', type: 'unit', cost: 3, attack: 2, health: 4, tribe: 'Support', text: 'Cri de guerre : soigne ton héros de 3.', rarity: 'starter', battlecryHealHero: 3 },
    shardHound: { id: 'shardHound', name: 'Shard Hound', type: 'unit', cost: 4, attack: 4, health: 3, tribe: 'Beast', text: 'Charge légère : peut attaquer les unités immédiatement.', rarity: 'starter', canAttackUnitsOnSummon: true },
    nullTitan: { id: 'nullTitan', name: 'Null Titan', type: 'unit', cost: 6, attack: 6, health: 7, tribe: 'Titan', text: 'Gros morceau. Pas subtil.', rarity: 'starter' },

    coolantBurst: { id: 'coolantBurst', name: 'Coolant Burst', type: 'spell', cost: 1, text: 'Soigne ton héros de 4 et une unité alliée de 2.', rarity: 'starter', effect: 'heal' },
    ionBolt: { id: 'ionBolt', name: 'Ion Bolt', type: 'spell', cost: 2, text: 'Inflige 3 dégâts à une cible.', rarity: 'starter', effect: 'damage', amount: 3 },
    forgePulse: { id: 'forgePulse', name: 'Forge Pulse', type: 'spell', cost: 2, text: 'Donne +1/+1 à une unité alliée.', rarity: 'starter', effect: 'buff', attackBuff: 1, healthBuff: 1 },
    scrapStorm: { id: 'scrapStorm', name: 'Scrap Storm', type: 'spell', cost: 4, text: 'Inflige 2 dégâts à tous les ennemis.', rarity: 'starter', effect: 'aoeEnemy', amount: 2 },
    blackout: { id: 'blackout', name: 'Blackout', type: 'spell', cost: 5, text: 'Inflige 4 dégâts au héros ennemi. Pioche 1.', rarity: 'starter', effect: 'faceDamageDraw', amount: 4 },

    riotFrame: { id: 'riotFrame', name: 'Riot Frame', type: 'unit', cost: 5, attack: 5, health: 6, tribe: 'Sentinel', text: 'Provocation brute. Le genre de carte qui pose une question.', rarity: 'rare', taunt: true },
    echoWitch: { id: 'echoWitch', name: 'Echo Witch', type: 'unit', cost: 4, attack: 3, health: 5, tribe: 'Ghost Code', text: 'Cri de guerre : pioche 1 carte.', rarity: 'rare', battlecryDraw: 1 },
    overloadBeam: { id: 'overloadBeam', name: 'Overload Beam', type: 'spell', cost: 6, text: 'Inflige 5 dégâts à une cible puis 2 au héros ennemi.', rarity: 'rare', effect: 'heavyShot', amount: 5, splashHero: 2 },
    ghostLancer: { id: 'ghostLancer', name: 'Ghost Lancer', type: 'unit', cost: 2, attack: 3, health: 1, tribe: 'Ghost Code', text: 'Charge complète : peut frapper immédiatement.', rarity: 'rare', charge: true },
    scrapPriest: { id: 'scrapPriest', name: 'Scrap Priest', type: 'unit', cost: 4, attack: 2, health: 6, tribe: 'Support', text: 'Cri de guerre : soigne ton héros de 3.', rarity: 'rare', battlecryHealHero: 3 },
    pulseSmith: { id: 'pulseSmith', name: 'Pulse Smith', type: 'unit', cost: 3, attack: 2, health: 3, tribe: 'Artisan', text: 'Cri de guerre : pioche 1 carte.', rarity: 'rare', battlecryDraw: 1 },
    breachShot: { id: 'breachShot', name: 'Breach Shot', type: 'spell', cost: 3, text: 'Inflige 4 dégâts à une cible.', rarity: 'rare', effect: 'damage', amount: 4 },
    battlePlans: { id: 'battlePlans', name: 'Battle Plans', type: 'spell', cost: 2, text: 'Pioche 1 carte et soigne ton héros de 2.', rarity: 'rare', effect: 'healDraw' }
  };

  const STARTING_DECK = [
    'sparkDrifter','sparkDrifter','sparkDrifter',
    'vaultGuard','vaultGuard','vaultGuard',
    'arcRunner','arcRunner',
    'shellMedic','shellMedic',
    'shardHound','shardHound',
    'nullTitan',
    'coolantBurst','coolantBurst',
    'ionBolt','ionBolt','ionBolt',
    'forgePulse','forgePulse',
    'scrapStorm',
    'blackout',
    'riotFrame',
    'echoWitch',
    'overloadBeam',
    'ghostLancer',
    'pulseSmith',
    'breachShot',
    'battlePlans'
  ];

  const ENEMY_DECK = [
    'sparkDrifter','sparkDrifter','vaultGuard','vaultGuard','arcRunner','arcRunner',
    'shellMedic','shardHound','shardHound','nullTitan',
    'ionBolt','ionBolt','forgePulse','scrapStorm','riotFrame','echoWitch','overloadBeam','coolantBurst',
    'ghostLancer','scrapPriest','breachShot','battlePlans'
  ];

  const state = {
    save: loadSave(),
    match: null,
    selectedHandIndex: null,
    selectedAttackerId: null,
    selectedTarget: null,
    message: 'Pose des cartes. Prends le board. Frappe juste.',
    screen: 'start',
    lastAction: null,
    draggingHandIndex: null,
    mulliganSelection: [],
    enemyActing: false,
    fxBursts: []
  };

  let lastFxActionKey = null;
  let fxIdCounter = 0;

  document.addEventListener('DOMContentLoaded', () => {
    render();
    document.body.addEventListener('click', handleClick);
    document.body.addEventListener('dragstart', handleDragStart);
    document.body.addEventListener('dragend', handleDragEnd);
    document.body.addEventListener('dragover', handleDragOver);
    document.body.addEventListener('drop', handleDrop);
  });

  function loadSave() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return {
        wins: parsed.wins || 0,
        losses: parsed.losses || 0,
        lastVersion: VERSION.number
      };
    } catch {
      return { wins: 0, losses: 0, lastVersion: VERSION.number };
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.save));
  }

  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  function handleClick(event) {
    const target = event.target.closest('[data-action], [data-hand-index], [data-slot-side], [data-unit-id], [data-hero-side]');
    if (!target) return;

    if (state.enemyActing && target.dataset.action !== 'restart') return;

    if (target.dataset.action === 'start-match') return startMatch();
    if (target.dataset.action === 'end-turn') return endPlayerTurn();
    if (target.dataset.action === 'restart') return startMatch();
    if (target.dataset.action === 'hero-power') return useHeroPower();
    if (target.dataset.action === 'confirm-mulligan') return confirmMulligan();

    if (target.dataset.handIndex !== undefined) return onHandCardClick(Number(target.dataset.handIndex));
    if (target.dataset.slotSide) return onBoardSlotClick(target.dataset.slotSide, Number(target.dataset.slotIndex));
    if (target.dataset.unitId) return onUnitClick(target.dataset.unitId);
    if (target.dataset.heroSide) return onHeroClick(target.dataset.heroSide);
  }

  function handleDragStart(event) {
    const card = event.target.closest('[data-hand-index]');
    if (!card || state.screen !== 'match' || state.match?.activeSide !== 'player') return;
    const index = Number(card.dataset.handIndex);
    const handCard = getPlayerCard(index);
    if (!handCard || handCard.type !== 'unit' || state.match.player.mana < handCard.cost) {
      event.preventDefault();
      return;
    }
    state.draggingHandIndex = index;
    state.selectedHandIndex = index;
    state.message = `Glisse ${handCard.name} sur un slot libre.`;
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', String(index));
    render();
  }

  function handleDragEnd() {
    if (state.draggingHandIndex == null) return;
    state.draggingHandIndex = null;
    render();
  }

  function handleDragOver(event) {
    const slot = event.target.closest('[data-slot-side][data-slot-index]');
    if (!slot || state.draggingHandIndex == null) return;
    if (slot.dataset.slotSide !== 'player') return;
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }

  function handleDrop(event) {
    const slot = event.target.closest('[data-slot-side][data-slot-index]');
    if (!slot || state.draggingHandIndex == null) return;
    if (slot.dataset.slotSide !== 'player') return;
    event.preventDefault();
    const index = Number(slot.dataset.slotIndex);
    const handIndex = Number(event.dataTransfer.getData('text/plain') || state.draggingHandIndex);
    const card = getPlayerCard(handIndex);
    state.draggingHandIndex = null;
    if (card?.type === 'unit') summonUnit(handIndex, index);
  }

  function startMatch() {
    state.match = createMatch();
    state.screen = 'mulligan';
    state.selectedHandIndex = null;
    state.selectedAttackerId = null;
    state.selectedTarget = null;
    state.message = 'Choisis les cartes à renvoyer avant le tour 1.';
    state.lastAction = null;
    state.draggingHandIndex = null;
    state.mulliganSelection = [];
    state.enemyActing = false;
    render();
  }

  function createMatch() {
    const player = createHero('player', 'Operative Black Vault', shuffle(STARTING_DECK.slice()));
    const enemy = createHero('enemy', 'Archive Warden', shuffle(ENEMY_DECK.slice()));

    drawCards(player, 4);
    drawCards(enemy, 4);

    return {
      turn: 1,
      activeSide: 'player',
      player,
      enemy,
      log: ['Initialisation du plateau.'],
      over: false,
      winner: null
    };
  }

  function createHero(side, name, deck) {
    return {
      side,
      name,
      hp: 30,
      maxHp: 30,
      mana: 0,
      manaMax: 0,
      powerUsed: false,
      deck,
      hand: [],
      discard: [],
      board: Array.from({ length: BOARD_SIZE }, () => null)
    };
  }

  function setAction(type, payload = {}) {
    state.lastAction = {
      type,
      at: Date.now(),
      removals: [],
      ...payload
    };
  }

  function queueFx(type, target, label, tone = '') {
    if (!target) return;
    const burst = {
      id: `fx-${fxIdCounter += 1}`,
      type,
      target,
      label,
      tone,
      createdAt: Date.now()
    };
    state.fxBursts.push(burst);
    setTimeout(() => {
      state.fxBursts = state.fxBursts.filter((item) => item.id !== burst.id);
      renderFxLayer();
    }, FX_LIFETIME + 120);
  }

  function actionFxKey(action) {
    if (!action) return null;
    return [action.type, action.at, action.side, action.slot, action.targetSide, action.targetSlot, action.targetKind, action.amount].join(':');
  }

  function emitActionFx() {
    const action = state.lastAction;
    const key = actionFxKey(action);
    if (!key || key === lastFxActionKey) return;
    lastFxActionKey = key;

    if (action.type === 'summon') {
      queueFx('summon', { kind: 'slot', side: action.side, slot: action.slot }, 'INVOKE', action.side);
    }

    if (action.type === 'attack' || action.type === 'spell') {
      if (action.targetKind === 'hero') {
        queueFx('damage', { kind: 'hero', side: action.targetSide }, `-${action.amount ?? 0}`, action.targetSide);
      }
      if (action.targetKind === 'unit' && action.targetSlot != null) {
        queueFx('damage', { kind: 'slot', side: action.targetSide, slot: action.targetSlot }, `-${action.amount ?? 0}`, action.targetSide);
      }
    }

    if (action.type === 'buff') {
      const target = action.targetSlot == null
        ? { kind: 'hero', side: action.targetSide }
        : { kind: 'slot', side: action.targetSide, slot: action.targetSlot };
      queueFx('buff', target, 'SURGE', action.targetSide);
    }

    if (action.type === 'aoe' && action.targetSide) {
      const hero = state.match?.[action.targetSide];
      hero?.board.forEach((unit, slot) => {
        if (unit) queueFx('damage', { kind: 'slot', side: action.targetSide, slot }, `-${action.amount ?? 0}`, action.targetSide);
      });
    }

    action.removals?.forEach((removal) => {
      queueFx('death', { kind: 'slot', side: removal.side, slot: removal.slot }, 'VOID', removal.side);
    });
  }

  function resolveFxTarget(target) {
    if (!target) return null;
    if (target.kind === 'hero') return document.querySelector(`.board-panel [data-hero-side="${target.side}"]`);
    return document.querySelector(`[data-slot-side="${target.side}"][data-slot-index="${target.slot}"]`);
  }

  function renderFxLayer() {
    let layer = document.getElementById('fx-layer');
    if (!layer) {
      layer = document.createElement('div');
      layer.id = 'fx-layer';
      layer.className = 'fx-layer';
      document.body.appendChild(layer);
    }

    layer.innerHTML = '';
    const now = Date.now();
    state.fxBursts = state.fxBursts.filter((fx) => now - fx.createdAt <= FX_LIFETIME + 180);

    state.fxBursts.forEach((fx) => {
      const target = resolveFxTarget(fx.target);
      if (!target) return;
      const rect = target.getBoundingClientRect();
      const node = document.createElement('div');
      node.className = ['fx-burst', fx.type, fx.tone].filter(Boolean).join(' ');
      node.style.left = `${rect.left + rect.width / 2}px`;
      node.style.top = `${rect.top + rect.height / 2}px`;
      node.innerHTML = `<span>${fx.label}</span>`;
      layer.appendChild(node);
    });
  }

  function drawCards(hero, amount) {
    for (let i = 0; i < amount; i += 1) {
      if (hero.hand.length >= MAX_HAND) return;
      if (!hero.deck.length) {
        if (!hero.discard.length) return;
        hero.deck = shuffle(hero.discard.splice(0));
      }
      const next = hero.deck.shift();
      if (next) hero.hand.push(next);
    }
  }

  function onHandCardClick(index) {
    const match = state.match;
    if (state.screen === 'mulligan') {
      toggleMulliganCard(index);
      return;
    }
    if (!match || match.over || match.activeSide !== 'player') return;
    const card = getPlayerCard(index);
    if (!card) return;
    if (match.player.mana < card.cost) {
      state.message = 'Pas assez de mana.';
      return render();
    }

    if (card.type === 'unit') {
      state.selectedHandIndex = state.selectedHandIndex === index ? null : index;
      state.selectedAttackerId = null;
      state.selectedTarget = null;
      state.message = `Choisis un slot libre pour ${card.name}.`;
      return render();
    }

    state.selectedHandIndex = index;
    state.selectedAttackerId = null;
    state.selectedTarget = null;
    autoOrTargetedSpell(card);
  }

  function toggleMulliganCard(index) {
    if (!state.match || state.screen !== 'mulligan') return;
    const exists = state.mulliganSelection.includes(index);
    state.mulliganSelection = exists
      ? state.mulliganSelection.filter((value) => value !== index)
      : state.mulliganSelection.concat(index).sort((a, b) => a - b);
    state.message = state.mulliganSelection.length
      ? `${state.mulliganSelection.length} carte(s) seront remplacées.`
      : 'Main gardée telle quelle pour l’instant.';
    render();
  }

  function confirmMulligan() {
    if (!state.match || state.screen !== 'mulligan') return;
    const { player, enemy } = state.match;
    const selected = [...state.mulliganSelection].sort((a, b) => b - a);

    selected.forEach((index) => {
      const [cardId] = player.hand.splice(index, 1);
      if (cardId) player.deck.push(cardId);
    });
    shuffle(player.deck);
    drawCards(player, selected.length);

    const enemyRedraw = Math.min(enemy.hand.length, Math.floor(Math.random() * 3));
    for (let i = 0; i < enemyRedraw; i += 1) {
      const cardId = enemy.hand.pop();
      if (cardId) enemy.deck.push(cardId);
    }
    shuffle(enemy.deck);
    drawCards(enemy, enemyRedraw);

    beginTurn(player);
    state.screen = 'match';
    state.mulliganSelection = [];
    state.enemyActing = false;
    state.message = selected.length ? 'Mulligan validé. Tour 1, on joue.' : 'Main gardée. Tour 1, on joue.';
    appendLog(selected.length ? `Mulligan joueur : ${selected.length} carte(s) remplacée(s).` : 'Mulligan joueur : main conservée.');
    appendLog(`Mulligan ennemi : ${enemyRedraw} carte(s) remplacée(s).`);
    render();
  }

  function autoOrTargetedSpell(card) {
    const targetNeeded = ['damage', 'buff', 'heavyShot'].includes(card.effect);
    if (targetNeeded) {
      state.message = `Choisis une cible pour ${card.name}.`;
      return render();
    }
    castSpell(card, null);
  }

  function onBoardSlotClick(side, slotIndex) {
    const match = state.match;
    if (!match || match.over || match.activeSide !== 'player') return;

    if (side === 'player' && state.selectedHandIndex != null) {
      const card = getPlayerCard(state.selectedHandIndex);
      if (card?.type === 'unit') return summonUnit(state.selectedHandIndex, slotIndex);
    }
  }

  function onUnitClick(unitId) {
    const match = state.match;
    if (!match || match.over) return;

    const playerUnit = findUnit(match.player, unitId);
    const enemyUnit = findUnit(match.enemy, unitId);

    if (state.selectedHandIndex != null) {
      const card = getPlayerCard(state.selectedHandIndex);
      if (card?.type === 'spell') {
        const target = playerUnit ? { kind: 'unit', side: 'player', slot: playerUnit.slot } : enemyUnit ? { kind: 'unit', side: 'enemy', slot: enemyUnit.slot } : null;
        if (target) return castSpell(card, target);
      }
    }

    if (playerUnit && match.activeSide === 'player') {
      if (!playerUnit.unit.canAttack) {
        state.message = 'Cette unité ne peut pas encore attaquer.';
        return render();
      }
      state.selectedAttackerId = unitId;
      state.selectedHandIndex = null;
      state.selectedTarget = null;
      state.message = `Cible pour ${playerUnit.unit.name} ?`;
      return render();
    }

    if (enemyUnit && state.selectedAttackerId) {
      return unitAttack({ kind: 'unit', side: 'enemy', slot: enemyUnit.slot });
    }
  }

  function onHeroClick(side) {
    const match = state.match;
    if (!match || match.over) return;

    if (state.selectedHandIndex != null) {
      const card = getPlayerCard(state.selectedHandIndex);
      if (card?.type === 'spell' && (card.effect === 'damage' || card.effect === 'heavyShot')) {
        return castSpell(card, { kind: 'hero', side });
      }
    }

    if (state.selectedAttackerId && side === 'enemy') {
      return unitAttack({ kind: 'hero', side: 'enemy' });
    }
  }

  function summonUnit(handIndex, slotIndex) {
    const match = state.match;
    const hero = match.player;
    if (hero.board[slotIndex]) {
      state.message = 'Slot occupé.';
      return render();
    }

    const cardId = hero.hand[handIndex];
    const card = CARD_LIBRARY[cardId];
    if (!card || card.type !== 'unit' || hero.mana < card.cost) return;

    hero.mana -= card.cost;
    hero.hand.splice(handIndex, 1);
    hero.board[slotIndex] = createUnitFromCard(card, 'player');
    const unit = hero.board[slotIndex];
    unit.canAttack = Boolean(card.canAttackUnitsOnSummon || card.charge);
    unit.sleeping = !(card.canAttackUnitsOnSummon || card.charge);
    unit.canHitHero = Boolean(card.charge);
    unit.justSummoned = true;
    appendLog(`${hero.name} invoque ${card.name}.`);
    setAction('summon', { side: 'player', slot: slotIndex, cardId: card.id });

    if (card.battlecryHealHero) hero.hp = Math.min(hero.maxHp, hero.hp + card.battlecryHealHero);
    if (card.battlecryDraw) drawCards(hero, card.battlecryDraw);

    clearSelections();
    checkGameOver();
    render();
  }

  function castSpell(card, target) {
    const match = state.match;
    const hero = match.player;
    const handIndex = state.selectedHandIndex;
    if (handIndex == null || hero.mana < card.cost) return;

    if ((card.effect === 'damage' || card.effect === 'heavyShot') && !target) return;
    if (card.effect === 'buff' && (!target || target.side !== 'player' || target.kind !== 'unit')) {
      state.message = 'Cette amélioration demande une unité alliée.';
      return render();
    }

    hero.mana -= card.cost;
    hero.hand.splice(handIndex, 1);
    hero.discard.push(card.id);

    if (card.effect === 'heal') {
      hero.hp = Math.min(hero.maxHp, hero.hp + 4);
      const ally = firstDamagedUnit(hero);
      if (ally) ally.health = Math.min(ally.maxHealth, ally.health + 2);
      appendLog(`${card.name} stabilise ton camp.`);
      setAction('spell', { side: 'player', cardId: card.id, targetSide: 'player' });
    }

    if (card.effect === 'healDraw') {
      hero.hp = Math.min(hero.maxHp, hero.hp + 2);
      drawCards(hero, 1);
      appendLog(`${card.name} affine ta main.`);
      setAction('spell', { side: 'player', cardId: card.id, targetSide: 'player' });
    }

    if (card.effect === 'damage') {
      dealSpellDamage(target, card.amount);
      appendLog(`${card.name} frappe pour ${card.amount}.`);
      setAction('spell', { side: 'player', cardId: card.id, targetSide: target.side, targetKind: target.kind, targetSlot: target.slot ?? null, amount: card.amount });
    }

    if (card.effect === 'buff') {
      const unit = getSide(target.side).board[target.slot];
      unit.attack += card.attackBuff;
      unit.health += card.healthBuff;
      unit.maxHealth += card.healthBuff;
      appendLog(`${card.name} renforce ${unit.name}.`);
      setAction('buff', { side: 'player', targetSide: target.side, targetSlot: target.slot, cardId: card.id });
    }

    if (card.effect === 'aoeEnemy') {
      match.enemy.board.forEach((unit, index) => {
        if (unit) damageUnit(match.enemy, index, card.amount);
      });
      appendLog(`${card.name} racle tout le board adverse.`);
      setAction('aoe', { side: 'player', targetSide: 'enemy', cardId: card.id, amount: card.amount });
    }

    if (card.effect === 'faceDamageDraw') {
      match.enemy.hp -= card.amount;
      drawCards(hero, 1);
      appendLog(`${card.name} touche le héros ennemi.`);
      setAction('spell', { side: 'player', targetSide: 'enemy', targetKind: 'hero', cardId: card.id, amount: card.amount });
    }

    if (card.effect === 'heavyShot') {
      dealSpellDamage(target, card.amount);
      match.enemy.hp -= card.splashHero;
      appendLog(`${card.name} perce la cible puis éclabousse le héros.`);
      setAction('spell', { side: 'player', targetSide: target.side, targetKind: target.kind, targetSlot: target.slot ?? null, cardId: card.id, amount: card.amount + card.splashHero });
    }

    clearSelections();
    cleanupBoards();
    checkGameOver();
    render();
  }

  function dealSpellDamage(target, amount) {
    const sideState = getSide(target.side);
    if (target.kind === 'hero') {
      sideState.hp -= amount;
      return;
    }
    damageUnit(sideState, target.slot, amount);
  }

  function useHeroPower() {
    const match = state.match;
    if (!match || match.over || match.activeSide !== 'player') return;
    const hero = match.player;
    if (hero.powerUsed) {
      state.message = 'Pouvoir déjà utilisé ce tour.';
      return render();
    }
    if (hero.mana < 2) {
      state.message = 'Il faut 2 mana pour ton pouvoir.';
      return render();
    }

    hero.mana -= 2;
    hero.powerUsed = true;
    hero.hp = Math.min(hero.maxHp, hero.hp + 1);
    drawCards(hero, 1);
    appendLog('Pulse Forge : +1 PV et 1 carte.');
    setAction('buff', { side: 'player', targetSide: 'player', targetSlot: null, cardId: 'hero-power' });
    state.message = 'Pouvoir utilisé. Petit value, vraie différence.';
    render();
  }

  function unitAttack(target) {
    const match = state.match;
    const attackerRef = findUnit(match.player, state.selectedAttackerId);
    if (!attackerRef) return;
    const attacker = attackerRef.unit;
    if (!attacker.canAttack) return;

    const enemyTaunts = match.enemy.board.filter((u) => u && u.taunt);
    if (enemyTaunts.length && !(target.kind === 'unit' && getSide(target.side).board[target.slot]?.taunt)) {
      state.message = 'Une provocation bloque le passage.';
      return render();
    }

    let attackValue = attacker.attack + (attacker.onAttackSelfBuff || 0);

    if (target.kind === 'hero') {
      if (!attacker.canHitHero) {
        state.message = 'Cette unité ne peut pas frapper le héros ce tour-ci.';
        return render();
      }
      match.enemy.hp -= attackValue;
      appendLog(`${attacker.name} frappe le héros ennemi pour ${attackValue}.`);
      setAction('attack', { side: 'player', sourceSlot: attackerRef.slot, targetSide: 'enemy', targetKind: 'hero', amount: attackValue });
    } else {
      const defenderSide = getSide(target.side);
      const defender = defenderSide.board[target.slot];
      if (!defender) return;
      defender.health -= attackValue;
      attacker.health -= defender.attack;
      appendLog(`${attacker.name} échange avec ${defender.name}.`);
      setAction('attack', { side: 'player', sourceSlot: attackerRef.slot, targetSide: target.side, targetKind: 'unit', targetSlot: target.slot, amount: attackValue });
    }

    attacker.canAttack = false;
    cleanupBoards();
    clearSelections();
    checkGameOver();
    render();
  }

  async function endPlayerTurn() {
    const match = state.match;
    if (!match || match.over || match.activeSide !== 'player' || state.enemyActing) return;
    clearSelections();
    appendLog('Fin du tour joueur.');
    match.activeSide = 'enemy';
    state.enemyActing = true;
    state.message = 'Phase ennemie en cours...';
    render();
    await sleep(500);
    await enemyTurn();
  }

  async function enemyTurn() {
    const match = state.match;
    const enemy = match.enemy;
    const player = match.player;

    beginTurn(enemy);
    appendLog('Tour ennemi.');
    render();
    await sleep(350);

    if (!enemy.powerUsed && enemy.mana >= 2 && (enemy.hand.length <= 3 || enemy.hp <= 20)) {
      enemy.mana -= 2;
      enemy.powerUsed = true;
      enemy.hp = Math.min(enemy.maxHp, enemy.hp + 1);
      drawCards(enemy, 1);
      appendLog('Archive Pulse : l’ennemi recycle et pioche.');
      setAction('buff', { side: 'enemy', targetSide: 'enemy', targetSlot: null, cardId: 'hero-power' });
      render();
      await sleep(320);
    }

    let safety = 0;
    while (safety < 20) {
      safety += 1;
      const play = chooseEnemyPlay();
      if (!play) break;

      if (play.kind === 'unit') {
        const slot = firstFreeSlot(enemy);
        if (slot === -1) break;
        enemy.mana -= play.card.cost;
        enemy.hand.splice(play.handIndex, 1);
        enemy.board[slot] = createUnitFromCard(play.card, 'enemy');
        enemy.board[slot].canAttack = false;
        enemy.board[slot].sleeping = true;
        enemy.board[slot].justSummoned = true;
        if (play.card.battlecryHealHero) enemy.hp = Math.min(enemy.maxHp, enemy.hp + play.card.battlecryHealHero);
        if (play.card.battlecryDraw) drawCards(enemy, play.card.battlecryDraw);
        appendLog(`L’ennemi invoque ${play.card.name}.`);
        setAction('summon', { side: 'enemy', slot, cardId: play.card.id });
        render();
        await sleep(280);
      }

      if (play.kind === 'spell') {
        enemy.mana -= play.card.cost;
        enemy.hand.splice(play.handIndex, 1);
        enemy.discard.push(play.card.id);
        resolveEnemySpell(play.card, play.target);
        render();
        await sleep(300);
      }

      cleanupBoards();
      if (checkGameOver()) return;
    }

    enemy.board.forEach((unit) => {
      if (!unit) return;
      if (unit.justSummoned) {
        unit.justSummoned = false;
        return;
      }
      if (unit.sleeping) {
        unit.sleeping = false;
      }
      unit.canAttack = true;
      unit.canHitHero = true;
    });

    for (let slot = 0; slot < enemy.board.length; slot += 1) {
      const unit = enemy.board[slot];
      if (!unit || !unit.canAttack) continue;
      const taunts = player.board.map((u, i) => ({ u, i })).filter(({ u }) => u && u.taunt);
      if (taunts.length) {
        const target = taunts[0];
        player.board[target.i].health -= unit.attack;
        unit.health -= player.board[target.i].attack;
        appendLog(`${unit.name} cogne ${player.board[target.i].name}.`);
        setAction('attack', { side: 'enemy', sourceSlot: slot, targetSide: 'player', targetKind: 'unit', targetSlot: target.i, amount: unit.attack });
      } else {
        const targetUnit = player.board.findIndex(Boolean);
        if (targetUnit !== -1 && (unit.attack < 4 || player.hp > 10)) {
          player.board[targetUnit].health -= unit.attack;
          unit.health -= player.board[targetUnit].attack;
          appendLog(`${unit.name} trade avec ${player.board[targetUnit].name}.`);
          setAction('attack', { side: 'enemy', sourceSlot: slot, targetSide: 'player', targetKind: 'unit', targetSlot: targetUnit, amount: unit.attack });
        } else {
          player.hp -= unit.attack;
          appendLog(`${unit.name} frappe ton héros pour ${unit.attack}.`);
          setAction('attack', { side: 'enemy', sourceSlot: slot, targetSide: 'player', targetKind: 'hero', amount: unit.attack });
        }
      }
      unit.canAttack = false;
      cleanupBoards();
      render();
      await sleep(320);
      if (checkGameOver()) return;
    }

    match.turn += 1;
    match.activeSide = 'player';
    beginTurn(player);
    state.enemyActing = false;
    appendLog('Retour au joueur.');
    state.message = 'À toi. Reprends le board.';
    render();
  }

  function beginTurn(hero) {
    hero.manaMax = Math.min(MAX_MANA, hero.manaMax + 1);
    hero.mana = hero.manaMax;
    hero.powerUsed = false;
    drawCards(hero, 1);
    hero.board.forEach((unit) => {
      if (!unit) return;
      if (unit.justSummoned) {
        unit.justSummoned = false;
      }
      if (unit.sleeping) {
        unit.sleeping = false;
      }
      unit.canAttack = true;
      unit.canHitHero = true;
    });
  }

  function chooseEnemyPlay() {
    const enemy = state.match.enemy;
    const player = state.match.player;
    const affordable = enemy.hand
      .map((id, handIndex) => ({ card: CARD_LIBRARY[id], handIndex }))
      .filter(({ card }) => card.cost <= enemy.mana);
    if (!affordable.length) return null;

    affordable.sort((a, b) => scoreEnemyPlay(b.card, player) - scoreEnemyPlay(a.card, player) || b.card.cost - a.card.cost || (b.card.type === 'unit') - (a.card.type === 'unit'));

    for (const item of affordable) {
      if (item.card.type === 'unit' && firstFreeSlot(enemy) !== -1) return { ...item, kind: 'unit' };
      if (item.card.type === 'spell') {
        const target = chooseEnemySpellTarget(item.card);
        if (target || ['heal', 'aoeEnemy', 'faceDamageDraw'].includes(item.card.effect)) return { ...item, kind: 'spell', target };
      }
    }
    return null;
  }

  function scoreEnemyPlay(card, player) {
    let score = card.cost;
    if (card.type === 'unit') score += card.attack + card.health * 0.7 + (card.taunt ? 2 : 0) + (card.charge ? 2.5 : 0);
    if (card.effect === 'damage') score += player.hp <= card.amount ? 8 : 3;
    if (card.effect === 'heavyShot') score += player.hp <= card.amount + card.splashHero ? 10 : 5;
    if (card.effect === 'faceDamageDraw') score += player.hp <= card.amount ? 8 : 4;
    if (card.effect === 'aoeEnemy') score += state.match.player.board.filter(Boolean).length * 2;
    if (card.effect === 'healDraw') score += 3;
    if (card.battlecryDraw) score += 2;
    if (card.battlecryHealHero && state.match.enemy.hp <= 18) score += 2;
    return score;
  }

  function chooseEnemySpellTarget(card) {
    const player = state.match.player;
    const enemy = state.match.enemy;

    if (card.effect === 'damage' || card.effect === 'heavyShot') {
      if (player.hp <= card.amount + (card.splashHero || 0)) return { kind: 'hero', side: 'player' };
      const lethalSlot = player.board.findIndex((unit) => unit && unit.health <= card.amount);
      if (lethalSlot !== -1) return { kind: 'unit', side: 'player', slot: lethalSlot };
      const targetUnitSlot = player.board.findIndex(Boolean);
      if (targetUnitSlot !== -1) return { kind: 'unit', side: 'player', slot: targetUnitSlot };
      return { kind: 'hero', side: 'player' };
    }

    if (card.effect === 'buff') {
      const slot = enemy.board.findIndex(Boolean);
      return slot !== -1 ? { kind: 'unit', side: 'enemy', slot } : null;
    }

    return null;
  }

  function resolveEnemySpell(card, target) {
    const enemy = state.match.enemy;
    const player = state.match.player;

    if (card.effect === 'heal') {
      enemy.hp = Math.min(enemy.maxHp, enemy.hp + 4);
      const ally = firstDamagedUnit(enemy);
      if (ally) ally.health = Math.min(ally.maxHealth, ally.health + 2);
      appendLog(`${card.name} répare le camp ennemi.`);
      setAction('spell', { side: 'enemy', cardId: card.id, targetSide: 'enemy' });
    }

    if (card.effect === 'healDraw') {
      enemy.hp = Math.min(enemy.maxHp, enemy.hp + 2);
      drawCards(enemy, 1);
      appendLog(`${card.name} consolide la main ennemie.`);
      setAction('spell', { side: 'enemy', cardId: card.id, targetSide: 'enemy' });
    }

    if (card.effect === 'damage') {
      enemySpellDamage(target, card.amount);
      appendLog(`${card.name} te cible pour ${card.amount}.`);
      setAction('spell', { side: 'enemy', cardId: card.id, targetSide: target.side, targetKind: target.kind, targetSlot: target.slot ?? null, amount: card.amount });
    }

    if (card.effect === 'buff' && target) {
      const unit = enemy.board[target.slot];
      unit.attack += card.attackBuff;
      unit.health += card.healthBuff;
      unit.maxHealth += card.healthBuff;
      appendLog(`${card.name} renforce ${unit.name}.`);
      setAction('buff', { side: 'enemy', targetSide: target.side, targetSlot: target.slot, cardId: card.id });
    }

    if (card.effect === 'aoeEnemy') {
      player.board.forEach((unit, index) => {
        if (unit) damageUnit(player, index, card.amount);
      });
      appendLog(`${card.name} frappe tout ton plateau.`);
      setAction('aoe', { side: 'enemy', targetSide: 'player', cardId: card.id, amount: card.amount });
    }

    if (card.effect === 'faceDamageDraw') {
      player.hp -= card.amount;
      drawCards(enemy, 1);
      appendLog(`${card.name} brûle ton héros.`);
      setAction('spell', { side: 'enemy', targetSide: 'player', targetKind: 'hero', cardId: card.id, amount: card.amount });
    }

    if (card.effect === 'heavyShot') {
      enemySpellDamage(target, card.amount);
      player.hp -= card.splashHero;
      appendLog(`${card.name} perce ta ligne.`);
      setAction('spell', { side: 'enemy', targetSide: target.side, targetKind: target.kind, targetSlot: target.slot ?? null, cardId: card.id, amount: card.amount + card.splashHero });
    }
  }

  function enemySpellDamage(target, amount) {
    if (!target) return;
    if (target.kind === 'hero') {
      state.match.player.hp -= amount;
      return;
    }
    damageUnit(state.match.player, target.slot, amount);
  }

  function damageUnit(sideState, slot, amount) {
    const unit = sideState.board[slot];
    if (!unit) return;
    unit.health -= amount;
  }

  function cleanupBoards() {
    ['player', 'enemy'].forEach((side) => {
      const hero = getSide(side);
      hero.board = hero.board.map((unit, slot) => {
        if (!unit) return null;
        if (unit.health <= 0) {
          appendLog(`${unit.name} est détruit.`);
          if (state.lastAction) {
            state.lastAction.removals = state.lastAction.removals || [];
            state.lastAction.removals.push({ side, slot, name: unit.name });
          }
          return null;
        }
        return unit;
      });
    });
  }

  function checkGameOver() {
    const match = state.match;
    if (!match) return false;

    if (match.player.hp <= 0 && match.enemy.hp <= 0) {
      match.player.hp = 0;
      match.enemy.hp = 0;
      match.over = true;
      match.winner = 'enemy';
      state.save.losses += 1;
      saveState();
      state.screen = 'end';
      state.enemyActing = false;
      state.message = 'Double KO. Tu perds sur la paperasse.';
      return true;
    }
    if (match.enemy.hp <= 0) {
      match.enemy.hp = 0;
      match.over = true;
      match.winner = 'player';
      state.save.wins += 1;
      saveState();
      state.screen = 'end';
      state.enemyActing = false;
      state.message = 'Victoire. Là, on commence à parler.';
      return true;
    }
    if (match.player.hp <= 0) {
      match.player.hp = 0;
      match.over = true;
      match.winner = 'enemy';
      state.save.losses += 1;
      saveState();
      state.screen = 'end';
      state.enemyActing = false;
      state.message = 'Défaite. Le board était contre toi.';
      return true;
    }
    return false;
  }

  function createUnitFromCard(card, owner) {
    return {
      uid: `${card.id}-${Math.random().toString(36).slice(2, 8)}`,
      cardId: card.id,
      owner,
      name: card.name,
      attack: card.attack,
      health: card.health,
      maxHealth: card.health,
      tribe: card.tribe,
      text: card.text,
      taunt: Boolean(card.taunt),
      canAttack: false,
      sleeping: true,
      charge: Boolean(card.charge),
      canAttackUnitsOnSummon: Boolean(card.canAttackUnitsOnSummon),
      onAttackSelfBuff: card.onAttackSelfBuff || 0,
      canHitHero: Boolean(card.charge),
      justSummoned: false
    };
  }

  function findUnit(hero, unitId) {
    const slot = hero.board.findIndex((unit) => unit?.uid === unitId);
    return slot === -1 ? null : { slot, unit: hero.board[slot] };
  }

  function firstFreeSlot(hero) {
    return hero.board.findIndex((slot) => slot === null);
  }

  function firstDamagedUnit(hero) {
    return hero.board.find((unit) => unit && unit.health < unit.maxHealth) || null;
  }

  function getPlayerCard(index) {
    const id = state.match?.player?.hand[index];
    return id ? CARD_LIBRARY[id] : null;
  }

  function getSide(side) {
    return state.match[side];
  }

  function appendLog(line) {
    state.match.log.push(line);
    state.match.log = state.match.log.slice(-14);
  }

  function clearSelections() {
    state.selectedHandIndex = null;
    state.selectedAttackerId = null;
    state.selectedTarget = null;
    state.draggingHandIndex = null;
  }

  function selectedCard() {
    return state.selectedHandIndex != null ? getPlayerCard(state.selectedHandIndex) : null;
  }

  function enemyTauntSlots() {
    if (!state.match) return [];
    return state.match.enemy.board
      .map((unit, index) => ({ unit, index }))
      .filter(({ unit }) => unit && unit.taunt)
      .map(({ index }) => index);
  }

  function readyUnits(hero) {
    return hero.board.filter((unit) => unit && unit.canAttack).length;
  }

  function tribeClass(value) {
    return String(value || 'neutral').toLowerCase().replace(/[^a-z0-9]+/g, '-');
  }

  function tribeMeta(value) {
    return TRIBE_META[value] || TRIBE_META[String(value).toLowerCase()] || { icon: '•', colorClass: `tribe-${tribeClass(value)}`, label: value || 'Neutral' };
  }

  function deckIdentity(hero) {
    const counts = {};
    hero.deck.concat(hero.hand).concat(hero.board.filter(Boolean).map((unit) => unit.cardId)).forEach((id) => {
      const card = CARD_LIBRARY[id];
      const key = card?.tribe || card?.type || 'Neutral';
      counts[key] = (counts[key] || 0) + 1;
    });
    const [dominant] = Object.entries(counts).sort((a, b) => b[1] - a[1])[0] || ['Neutral', 0];
    return tribeMeta(dominant);
  }

  function heroProfile(side) {
    return side === 'player'
      ? { codename: 'Forge Cell', power: 'Pulse Forge · 2 mana', vibe: 'tempo / value / sustain' }
      : { codename: 'Archive Choir', power: 'Archive Pulse · 2 mana', vibe: 'pression / value / létal' };
  }

  function cardVisual(card) {
    return tribeMeta(card.tribe || card.type);
  }

  function rarityLabel(card) {
    return card.rarity === 'rare' ? 'Rare' : 'Core';
  }

  function cardSigil(card) {
    const visual = cardVisual(card);
    return card.type === 'spell' ? `${visual.icon} ✶ ${visual.icon}` : `${visual.icon} ${visual.icon} ${visual.icon}`;
  }

  function actionSpotlight() {
    const action = state.lastAction;
    if (!action) return 'Aucune action marquante pour le moment.';
    const card = action.cardId && CARD_LIBRARY[action.cardId] ? CARD_LIBRARY[action.cardId].name : action.cardId === 'hero-power' ? 'Hero Power' : 'Action';
    const actor = action.side === 'player' ? 'Toi' : 'Ennemi';
    if (action.type === 'summon') return `${actor} invoque ${card}.`;
    if (action.type === 'attack') return `${actor} frappe pour ${action.amount ?? '?'} dégâts.`;
    if (action.type === 'buff') return `${actor} active ${card}.`;
    if (action.type === 'spell') return `${actor} lance ${card}${action.amount ? ` pour ${action.amount}` : ''}.`;
    if (action.type === 'aoe') return `${actor} nettoie la table avec ${card}${action.amount ? ` (${action.amount})` : ''}.`;
    return `${actor} agit.`;
  }

  function phaseLabel() {
    if (state.screen === 'mulligan') return 'MULLIGAN';
    if (state.enemyActing) return 'PHASE ENNEMIE';
    if (state.screen === 'match') return 'PHASE JOUEUR';
    return 'BLACK VAULT';
  }

  function validSpellTarget(card, side, slot = null, kind = 'unit') {
    if (!card || card.type !== 'spell') return false;
    if (card.effect === 'buff') return side === 'player' && kind === 'unit';
    if (card.effect === 'damage' || card.effect === 'heavyShot') return side === 'enemy';
    return false;
  }

  function boardSlotHighlight(side, index, unit) {
    const card = selectedCard();
    if (!state.match || state.match.activeSide !== 'player') return '';

    if (!unit) {
      if (side === 'player' && card?.type === 'unit') return 'highlight summon';
      return '';
    }

    if (state.selectedAttackerId) {
      const taunts = enemyTauntSlots();
      if (side === 'enemy') {
        if (taunts.length) return taunts.includes(index) ? 'targetable' : 'dimmed';
        return 'targetable';
      }
      if (side === 'player' && unit.uid === state.selectedAttackerId) return 'selected';
    }

    if (card?.type === 'spell' && validSpellTarget(card, side, index, 'unit')) {
      return card.effect === 'buff' ? 'friendly-target' : 'targetable';
    }

    return '';
  }

  function heroHighlight(side) {
    const card = selectedCard();
    if (!state.match || state.match.activeSide !== 'player') return '';
    if (state.selectedAttackerId && side === 'enemy') {
      const taunts = enemyTauntSlots();
      if (!taunts.length) return 'targetable';
      return 'dimmed';
    }
    if (card?.type === 'spell' && validSpellTarget(card, side, null, 'hero')) return 'targetable';
    return '';
  }

  function actionPulse(side, slot = null, kind = 'unit') {
    const action = state.lastAction;
    if (!action) return '';
    if (kind === 'hero') {
      if (action.type === 'buff' && action.targetSide === side && action.targetSlot == null) return 'pulse-buff';
      return action.targetSide === side && action.targetKind === 'hero' ? 'pulse-hit' : '';
    }
    if (action.type === 'summon' && action.side === side && action.slot === slot) return 'pulse-summon';
    if (action.type === 'buff' && action.targetSide === side && action.targetSlot === slot) return 'pulse-buff';
    if (action.targetSide === side && action.targetKind === 'unit' && action.targetSlot === slot) return 'pulse-hit';
    if (action.side === side && action.sourceSlot === slot && action.type === 'attack') return 'pulse-actor';
    return '';
  }

  function shuffle(array) {
    for (let i = array.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  function render() {
    const app = document.getElementById('app');
    const shellClass = state.enemyActing ? 'shell enemy-phase' : 'shell';
    app.innerHTML = `
      <div class="${shellClass}">
        <div class="shell-ornament shell-ornament-left"></div>
        <div class="shell-ornament shell-ornament-right"></div>
        <div class="shell-grid"></div>
        ${renderTopbar()}
        ${state.screen === 'start' ? renderStart() : ''}
        ${state.screen === 'mulligan' ? renderMulligan() : ''}
        ${state.screen === 'match' ? renderMatch() : ''}
        ${state.screen === 'end' ? renderEnd() : ''}
      </div>
    `;
    emitActionFx();
    requestAnimationFrame(() => renderFxLayer());
  }

  function renderTopbar() {
    return `
      <header class="topbar panel">
        <div>
          <div class="brand">Black Vault</div>
          <div class="brand-sub">v${VERSION.number} — ${VERSION.name}</div>
        </div>
        <div class="top-stats">
          <div class="stat-pill">Victoires <strong>${state.save.wins}</strong></div>
          <div class="stat-pill">Défaites <strong>${state.save.losses}</strong></div>
          <div class="stat-pill">Style <strong>Board Battler</strong></div>
          <div class="stat-pill">Build <strong>1.0.9</strong></div>
        </div>
      </header>
    `;
  }

  function renderStart() {
    return `
      <section class="start-grid">
        <div class="panel hero-panel">
          <h1>Cette fois, le board fait carrément un rite techno.</h1>
          <p>On pousse le vice plus loin : néons, halos, scanlines, cartes holo et board qui te regarde comme s’il voulait te bouffer.</p>
          <button class="primary" data-action="start-match">Lancer la v1.0.9</button>
        </div>
        <div class="panel">
          <h2>Patch notes</h2>
          <ul>${VERSION.notes.map((note) => `<li>${note}</li>`).join('')}</ul>
        </div>
        <div class="panel">
          <h2>Ce build fait déjà</h2>
          <ul>
            <li>5 slots joueur / 5 slots ennemi</li>
            <li>Main visible en bas</li>
            <li>Pose d’unités sur plateau</li>
            <li>Spells ciblés ou automatiques</li>
            <li>Attaques sur unités ou héros</li>
            <li>IA jouable</li>
            <li>Cibles et unités prêtes clairement signalées</li>
            <li>Pouvoir de héros + nouvelles cartes plus agressives</li>
            <li>Glisser-déposer pour poser les unités</li>
            <li>Spotlight d’action + identité de decks</li>
            <li>Mulligan en ouverture de partie</li>
            <li>Phase ennemie mise en scène visuellement</li>
            <li>FX de dégâts, mort et invocation</li>
            <li>Cartes premium + plateau plus théâtral</li>
            <li>Néons, rails et ambiance encore plus agressive</li>
          </ul>
        </div>
      </section>
    `;
  }

  function renderMulligan() {
    const player = state.match.player;
    const identity = deckIdentity(player);
    const profile = heroProfile('player');
    return `
      <section class="mulligan-grid">
        <div class="panel hero-panel">
          <div class="phase-banner player">${phaseLabel()}</div>
          <h1>Main de départ</h1>
          <p>Tu peux renvoyer les cartes douteuses une seule fois. Fais pas le héros, fais une bonne ouverture.</p>
          <div class="hero-subline"><span class="faction-chip ${identity.colorClass}">${identity.icon} ${profile.codename}</span></div>
          <div class="version-box">
            <strong>Conseil</strong>
            <p>Garde une courbe basse, une réponse, et pas trois briques mortes à 6 mana.</p>
          </div>
          <button class="primary" data-action="confirm-mulligan">Confirmer le mulligan</button>
        </div>
        <div class="panel mulligan-panel">
          <div class="board-header">
            <h2>Cartes à garder ou renvoyer</h2>
            <span>${state.mulliganSelection.length} sélectionnée(s)</span>
          </div>
          <div class="hint-row">
            <div class="hint-chip">Clique sur une carte pour la remplacer</div>
            <div class="hint-chip">Le mulligan ne se fait qu’une fois</div>
          </div>
          <div class="hand-row mulligan-hand">${player.hand.map((id, index) => renderHandCard(id, index)).join('')}</div>
        </div>
      </section>
    `;
  }

  function renderMatch() {
    const { player, enemy, turn } = state.match;
    const playerIdentity = deckIdentity(player);
    const enemyIdentity = deckIdentity(enemy);
    const playerProfile = heroProfile('player');
    const enemyProfile = heroProfile('enemy');
    return `
      <section class="match-grid">
        <aside class="panel side-panel">
          <div class="phase-banner ${state.enemyActing ? 'enemy' : 'player'}">${phaseLabel()}</div>
          <h2>État</h2>
          <div class="hero-box small enemy" data-hero-side="enemy">
            <div>
              <div class="hero-name">${enemy.name}</div>
              <div class="hero-subline"><span class="faction-chip ${enemyIdentity.colorClass}">${enemyIdentity.icon} ${enemyProfile.codename}</span></div>
              <div class="hero-values">PV <strong>${enemy.hp}</strong> • Mana <strong>${enemy.mana}/${enemy.manaMax}</strong></div>
            </div>
          </div>
          <div class="hero-box small player" data-hero-side="player">
            <div>
              <div class="hero-name">${player.name}</div>
              <div class="hero-subline"><span class="faction-chip ${playerIdentity.colorClass}">${playerIdentity.icon} ${playerProfile.codename}</span></div>
              <div class="hero-values">PV <strong>${player.hp}</strong> • Mana <strong>${player.mana}/${player.manaMax}</strong></div>
            </div>
          </div>
          <div class="version-box">
            <strong>Tour ${turn}</strong>
            <p>${state.message}</p>
          </div>
          <div class="spotlight-box ${state.lastAction?.side === 'enemy' ? 'enemy' : 'player'}">
            <small>Spotlight</small>
            <strong>${actionSpotlight()}</strong>
            <span>${state.lastAction ? `Action ${state.lastAction.type}` : 'Le combat attend ton prochain move.'}</span>
          </div>
          <button class="secondary" data-action="hero-power" ${player.mana < 2 || player.powerUsed || state.match.activeSide !== 'player' ? 'disabled' : ''}>Pouvoir héros · 2 mana</button>
          <button class="primary" data-action="end-turn">Fin de tour</button>
        </aside>

        <main class="board-column">
          <div class="panel board-panel enemy-side">
            <div class="board-header">
              <h2>Plateau ennemi</h2>
              <span>${enemy.hand.length} cartes en main • ${enemy.deck.length} en deck • ${readyUnits(enemy)} prêtes</span>
            </div>
            <div class="hero-box enemy targetable ${heroHighlight('enemy')} ${actionPulse('enemy', null, 'hero')}" data-hero-side="enemy">
              <div>
                <div class="hero-name">${enemy.name}</div>
                <div class="hero-values">${enemyProfile.vibe}</div>
              </div>
              <div class="hero-hp">${enemy.hp}</div>
            </div>
            <div class="board-row">${enemy.board.map((unit, index) => renderBoardSlot('enemy', index, unit)).join('')}</div>
          </div>

          <div class="battle-divider panel">
            <span>BLACK VAULT // CONTACT LINE</span>
            <strong>${state.enemyActing ? 'Archive pressure rising' : 'Forge window open'}</strong>
          </div>

          <div class="panel board-panel player-side">
            <div class="board-header">
              <h2>Ton plateau</h2>
              <span>${player.hand.length} cartes en main • ${player.deck.length} en deck • ${readyUnits(player)} prêtes</span>
            </div>
            <div class="board-row">${player.board.map((unit, index) => renderBoardSlot('player', index, unit)).join('')}</div>
            <div class="hero-box player ${heroHighlight('player')} ${actionPulse('player', null, 'hero')}" data-hero-side="player">
              <div>
                <div class="hero-name">${player.name}</div>
                <div class="hero-values">${playerProfile.vibe}</div>
              </div>
              <div class="hero-hp">${player.hp}</div>
            </div>
          </div>

          <div class="panel hand-panel">
            <div class="board-header">
              <h2>Main</h2>
              <span>Mana disponible <strong>${player.mana}/${player.manaMax}</strong></span>
            </div>
            <div class="hint-row">
              <div class="hint-chip">Tour actif : <strong>${state.match.activeSide === 'player' ? 'Joueur' : 'Ennemi'}</strong></div>
              <div class="hint-chip">Action : <strong>${state.message}</strong></div>
              <div class="hint-chip">Astuce : <strong>glisse une unité sur un slot libre</strong></div>
            </div>
            <div class="hand-row">${player.hand.map((id, index) => renderHandCard(id, index)).join('')}</div>
          </div>
        </main>

        <aside class="panel log-panel">
          <h2>Journal</h2>
          <div class="legend-box">
            <span class="legend ready"></span> prêt
            <span class="legend taunt"></span> provocation
            <span class="legend target"></span> cible valide
          </div>
          <div class="log-list">${state.match.log.slice().reverse().map((line) => `<p>${line}</p>`).join('')}</div>
        </aside>
      </section>
    `;
  }

  function renderBoardSlot(side, index, unit) {
    if (!unit) {
      const highlight = side === 'player' && state.selectedHandIndex != null && getPlayerCard(state.selectedHandIndex)?.type === 'unit';
      return `<button class="board-slot empty ${highlight ? 'highlight summon' : ''}" data-slot-side="${side}" data-slot-index="${index}"><span>+</span><small>${highlight ? 'Poser ici' : 'Libre'}</small></button>`;
    }

    const baseCard = CARD_LIBRARY[unit.cardId] || unit;
    const visual = cardVisual(baseCard);
    const selected = state.selectedAttackerId === unit.uid;
    const status = unit.canAttack ? (unit.canHitHero ? 'Prêt à tout' : 'Peut trade') : (unit.sleeping ? 'Endormi' : 'Exhaust');
    const classes = [
      'board-slot',
      'filled',
      `tribe-${tribeClass(unit.tribe)}`,
      selected ? 'selected' : '',
      unit.taunt ? 'taunt' : '',
      unit.canAttack ? 'ready' : 'sleeping',
      boardSlotHighlight(side, index, unit),
      actionPulse(side, index, 'unit')
    ].filter(Boolean).join(' ');
    return `
      <button class="${classes}" data-unit-id="${unit.uid}">
        <div class="unit-ambient unit-ambient-${tribeClass(unit.tribe)}"></div>
        <div class="unit-topline"><div class="unit-name">${unit.name}</div><div class="unit-badge">${unit.taunt ? 'TAUNT' : unit.canAttack ? 'READY' : 'WAIT'}</div></div>
        <div class="unit-tribe"><span class="card-banner ${visual.colorClass}">${visual.icon} ${visual.label}</span></div>
        <div class="unit-art">${cardSigil(baseCard)}</div>
        <div class="unit-text">${unit.text}</div>
        <div class="unit-stats"><span>${unit.attack}</span><span>${unit.health}</span></div>
        <div class="unit-state">${status}</div>
      </button>
    `;
  }

  function renderHandCard(id, index) {
    const card = CARD_LIBRARY[id];
    const inMulligan = state.screen === 'mulligan';
    const selected = inMulligan ? state.mulliganSelection.includes(index) : state.selectedHandIndex === index;
    const disabled = inMulligan ? false : state.match.player.mana < card.cost;
    const classes = ['hand-card', selected ? 'selected mulligan-selected' : '', disabled ? 'disabled' : '', state.draggingHandIndex === index ? 'dragging' : '', card.type, card.rarity, `tribe-${tribeClass(card.tribe || card.type)}`].filter(Boolean).join(' ');
    const visual = cardVisual(card);
    return `
      <button class="${classes}" data-hand-index="${index}" ${!inMulligan && card.type === 'unit' && !disabled ? 'draggable="true"' : ''}>
        <div class="card-foil"></div>
        <div class="card-top">
          <div>
            <div class="card-name">${card.name}</div>
            <div class="card-kind">${card.type === 'unit' ? 'Unité' : 'Sort'} • ${rarityLabel(card)}</div>
          </div>
          <div class="mana-gem">${card.cost}</div>
        </div>
        <div class="card-banner ${visual.colorClass}">${visual.icon} ${visual.label}</div>
        <div class="card-art">${cardSigil(card)}</div>
        ${card.type === 'unit' ? `<div class="card-unitline"><span>${card.attack}</span><span>${card.health}</span></div>` : '<div class="card-unitline spellline">Sort</div>'}
        <div class="card-text">${card.text}</div>
        <div class="card-footer"><span>${rarityLabel(card)}</span><span>${visual.label}</span></div>
      </button>
    `;
  }

  function renderEnd() {
    const won = state.match?.winner === 'player';
    return `
      <section class="start-grid">
        <div class="panel hero-panel">
          <h1>${won ? 'Victoire' : 'Défaite'}</h1>
          <p>${state.message}</p>
          <button class="primary" data-action="restart">Rejouer</button>
        </div>
        <div class="panel">
          <h2>Résultat</h2>
          <ul>
            <li>Version : ${VERSION.number}</li>
            <li>PV joueur : ${state.match.player.hp}</li>
            <li>PV ennemi : ${state.match.enemy.hp}</li>
            <li>Cartes restantes dans ton deck : ${state.match.player.deck.length}</li>
          </ul>
        </div>
        <div class="panel">
          <h2>Derniers événements</h2>
          <div class="log-list">${state.match.log.slice().reverse().map((line) => `<p>${line}</p>`).join('')}</div>
        </div>
      </section>
    `;
  }
})();
