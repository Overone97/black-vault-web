(() => {
  const GAME_NAME = 'Lord of Midas';
  const VERSION = {
    number: '1.1.0',
    name: 'Crowned Houses',
    notes: [
      'Le jeu pivote vers un vrai TCG fantasy avec trois factions claires et reconnaissables.',
      'Les cartes ont un template factionnel fort, une collection locale et un deck de départ lié à tes cartes débloquées.',
      'Les gemmes gagnées en combat alimentent un rituel d’invocation pour enrichir ta collection.'
    ]
  };

  const STORAGE_KEY = 'lord_of_midas_save_v110';
  const BOARD_SIZE = 5;
  const MAX_HAND = 8;
  const MAX_MANA = 10;
  const SUMMON_COST = 120;
  const FX_LIFETIME = 820;

  const FACTIONS = {
    dwarves: {
      id: 'dwarves',
      name: 'Maisons Naines',
      icon: '⚒',
      short: 'Nains',
      colorClass: 'faction-dwarves',
      palette: 'or, braise, acier',
      vibe: 'forge / armure / discipline',
      hero: 'Thane Auric',
      power: 'Forge du Roi',
      powerText: '+1/+1 sur une unité alliée. Sinon, soigne ton héros de 2.',
      campaign: 'Forgerons, gardes runiques et béliers d’acier. La ligne ne casse pas.',
      keywords: ['Armure', 'Runes', 'Tenue de ligne'],
      starter: ['ember-page', 'anvil-guard', 'midas-musketeer', 'runic-brew', 'forge-blessing', 'hall-defender']
    },
    ourakan: {
      id: 'ourakan',
      name: 'Horde Ourakan',
      icon: '☠',
      short: 'Ourakan',
      colorClass: 'faction-ourakan',
      palette: 'rouge sombre, vert sale, os',
      vibe: 'rage / monstres / pression',
      hero: 'Gorak le Briseur',
      power: 'Tambour de Guerre',
      powerText: '+1 attaque à une unité alliée. Sinon, inflige 1 au héros ennemi.',
      campaign: 'Orcs, trolls et bêtes de guerre. Ça ne négocie pas, ça charge.',
      keywords: ['Rage', 'Pression', 'Massacre'],
      starter: ['tusk-scout', 'bonegrin-brute', 'war-drum-chant', 'ash-mauler', 'pit-healer', 'clan-bulwark']
    },
    elves: {
      id: 'elves',
      name: 'Conclave des Elfes Purs',
      icon: '✦',
      short: 'Elfes purs',
      colorClass: 'faction-elves',
      palette: 'blanc, or clair, vert vivant',
      vibe: 'lumière / nature / précision',
      hero: 'Aelys l’Aurore',
      power: 'Grâce du Bosquet',
      powerText: 'Soigne ton héros de 2 et pioche 1 carte.',
      campaign: 'Archers solaires, gardiens sylvestres et miracles de lumière.',
      keywords: ['Lumière', 'Soin', 'Tempo noble'],
      starter: ['dawn-scout', 'grove-warden', 'sunlance-archer', 'lifebloom-rite', 'grace-of-elm', 'stag-sentinel']
    }
  };

  const CARD_LIBRARY = {
    // Nains
    'ember-page': card('ember-page', 'Apprenti des Braises', 'dwarves', 'unit', 1, { attack: 1, health: 2, rarity: 'starter', art: '⚒✦⚒', text: 'Petit corps, vraie discipline de forge.' }),
    'anvil-guard': card('anvil-guard', 'Garde Enclume', 'dwarves', 'unit', 2, { attack: 2, health: 3, rarity: 'starter', art: '⛨⚒⛨', text: 'Solide, propre, prêt à tenir la ligne.' }),
    'midas-musketeer': card('midas-musketeer', 'Mousquetaire de Midas', 'dwarves', 'unit', 3, { attack: 3, health: 2, rarity: 'starter', art: '⚔⚒⚔', text: 'Peut attaquer les unités immédiatement.', canAttackUnitsOnSummon: true }),
    'runic-brew': card('runic-brew', 'Bière Runique', 'dwarves', 'spell', 1, { rarity: 'starter', art: 'ᚱ🍺ᚱ', text: 'Soigne ton héros de 4 et une unité alliée de 2.', effect: 'heal' }),
    'forge-blessing': card('forge-blessing', 'Bénédiction de Forge', 'dwarves', 'spell', 2, { rarity: 'starter', art: '⚒🔥⚒', text: 'Donne +1/+1 à une unité alliée.', effect: 'buff', attackBuff: 1, healthBuff: 1 }),
    'hall-defender': card('hall-defender', 'Défenseur du Hall', 'dwarves', 'unit', 4, { attack: 3, health: 5, rarity: 'starter', art: '🛡⚒🛡', text: 'Provocation. Le mur, c’est lui.', taunt: true }),
    'kings-bombard': card('kings-bombard', 'Bombarde Royale', 'dwarves', 'spell', 4, { rarity: 'rare', art: '💣⚒💣', text: 'Inflige 2 dégâts à tous les ennemis.', effect: 'aoeEnemy', amount: 2 }),
    'master-runesmith': card('master-runesmith', 'Maître Runeforge', 'dwarves', 'unit', 4, { attack: 3, health: 4, rarity: 'rare', art: 'ᚱ⚒ᚱ', text: 'Cri de guerre : pioche 1 carte.', battlecryDraw: 1 }),
    'citadel-ram': card('citadel-ram', 'Bélier de Citadelle', 'dwarves', 'unit', 6, { attack: 6, health: 7, rarity: 'rare', art: '🐏⚒🐏', text: 'Provocation énorme. Le genre qui force le respect.', taunt: true }),

    // Ourakan
    'tusk-scout': card('tusk-scout', 'Éclaireur aux Défenses', 'ourakan', 'unit', 1, { attack: 2, health: 1, rarity: 'starter', art: '☠🗡☠', text: 'Charge complète : peut frapper immédiatement.', charge: true }),
    'bonegrin-brute': card('bonegrin-brute', 'Brute Croc-Os', 'ourakan', 'unit', 2, { attack: 3, health: 2, rarity: 'starter', art: '🦴☠🦴', text: 'Ça n’a pas l’air fin. Ça cogne quand même.' }),
    'war-drum-chant': card('war-drum-chant', 'Chant du Tambour', 'ourakan', 'spell', 2, { rarity: 'starter', art: '🥁☠🥁', text: 'Donne +1/+1 à une unité alliée.', effect: 'buff', attackBuff: 1, healthBuff: 1 }),
    'ash-mauler': card('ash-mauler', 'Massacreur des Cendres', 'ourakan', 'unit', 3, { attack: 4, health: 2, rarity: 'starter', art: '🔥☠🔥', text: 'Peut attaquer les unités immédiatement.', canAttackUnitsOnSummon: true }),
    'pit-healer': card('pit-healer', 'Soigneur de Fosse', 'ourakan', 'spell', 2, { rarity: 'starter', art: '🩸☠🩸', text: 'Pioche 1 carte et soigne ton héros de 2.', effect: 'healDraw' }),
    'clan-bulwark': card('clan-bulwark', 'Rempart de Clan', 'ourakan', 'unit', 4, { attack: 4, health: 4, rarity: 'starter', art: '🛡☠🛡', text: 'Provocation. Il bloque en hurlant.', taunt: true }),
    'skull-rain': card('skull-rain', 'Pluie de Crânes', 'ourakan', 'spell', 4, { rarity: 'rare', art: '☠💥☠', text: 'Inflige 2 dégâts à tous les ennemis.', effect: 'aoeEnemy', amount: 2 }),
    'troll-breaker': card('troll-breaker', 'Brise-Troll', 'ourakan', 'unit', 5, { attack: 5, health: 5, rarity: 'rare', art: '🪓☠🪓', text: 'Charge complète : il arrive pour finir le travail.', charge: true }),
    'gore-titan': card('gore-titan', 'Titan de Carnage', 'ourakan', 'unit', 6, { attack: 6, health: 6, rarity: 'rare', art: '🩸☠🩸', text: 'Gros monstre. Aucun raffinement, juste la fin.', onAttackSelfBuff: 1 }),

    // Elfes
    'dawn-scout': card('dawn-scout', 'Éclaireuse de l’Aube', 'elves', 'unit', 1, { attack: 1, health: 2, rarity: 'starter', art: '✦🏹✦', text: 'Courbe propre, regard propre, tir propre.' }),
    'grove-warden': card('grove-warden', 'Gardien du Bosquet', 'elves', 'unit', 2, { attack: 2, health: 3, rarity: 'starter', art: '🌿✦🌿', text: 'Une vraie carte de tenue élégante.' }),
    'sunlance-archer': card('sunlance-archer', 'Archer Solariel', 'elves', 'unit', 3, { attack: 3, health: 2, rarity: 'starter', art: '☀🏹☀', text: 'Peut attaquer les unités immédiatement.', canAttackUnitsOnSummon: true }),
    'lifebloom-rite': card('lifebloom-rite', 'Rite de Floraison', 'elves', 'spell', 1, { rarity: 'starter', art: '🌸✦🌸', text: 'Soigne ton héros de 4 et une unité alliée de 2.', effect: 'heal' }),
    'grace-of-elm': card('grace-of-elm', 'Grâce de l’Orme', 'elves', 'spell', 2, { rarity: 'starter', art: '🍃✦🍃', text: 'Donne +1/+1 à une unité alliée.', effect: 'buff', attackBuff: 1, healthBuff: 1 }),
    'stag-sentinel': card('stag-sentinel', 'Sentinelle-Cerf', 'elves', 'unit', 4, { attack: 3, health: 5, rarity: 'starter', art: '🦌✦🦌', text: 'Provocation. Noble et pénible à passer.', taunt: true }),
    'priestess-lumen': card('priestess-lumen', 'Prêtresse Lumen', 'elves', 'unit', 4, { attack: 3, health: 4, rarity: 'rare', art: '👑✦👑', text: 'Cri de guerre : soigne ton héros de 3 et pioche 1.', battlecryHealHero: 3, battlecryDraw: 1 }),
    'starfall-lance': card('starfall-lance', 'Lance d’Étoiles', 'elves', 'spell', 3, { rarity: 'rare', art: '✨✦✨', text: 'Inflige 4 dégâts à une cible.', effect: 'damage', amount: 4 }),
    'ancient-hart': card('ancient-hart', 'Grand Cerf Ancien', 'elves', 'unit', 6, { attack: 5, health: 7, rarity: 'rare', art: '🌳✦🌳', text: 'Cri de guerre : soigne ton héros de 3.', battlecryHealHero: 3 })
  };

  const state = {
    save: loadSave(),
    screen: 'home',
    match: null,
    selectedHandIndex: null,
    selectedAttackerId: null,
    draggingHandIndex: null,
    mulliganSelection: [],
    enemyActing: false,
    lastAction: null,
    fxBursts: [],
    message: 'Choisis une maison, gagne des gemmes, invoque du lourd.',
    summonResult: []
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

  function card(id, name, faction, type, cost, extra) {
    return { id, name, faction, type, cost, ...extra };
  }

  function loadSave() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      const unlocked = {};
      Object.values(FACTIONS).forEach((faction) => faction.starter.forEach((id) => { unlocked[id] = true; }));
      Object.assign(unlocked, parsed.unlocked || {});
      return {
        wins: parsed.wins || 0,
        losses: parsed.losses || 0,
        gems: parsed.gems ?? 360,
        selectedFaction: parsed.selectedFaction || 'dwarves',
        unlocked,
        lastVersion: VERSION.number,
        lastSummon: parsed.lastSummon || []
      };
    } catch {
      const unlocked = {};
      Object.values(FACTIONS).forEach((faction) => faction.starter.forEach((id) => { unlocked[id] = true; }));
      return { wins: 0, losses: 0, gems: 360, selectedFaction: 'dwarves', unlocked, lastVersion: VERSION.number, lastSummon: [] };
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.save));
  }

  function handleClick(event) {
    const target = event.target.closest('[data-action], [data-hand-index], [data-slot-side], [data-unit-id], [data-hero-side], [data-faction]');
    if (!target) return;
    const action = target.dataset.action;

    if (target.dataset.faction) {
      selectFaction(target.dataset.faction);
      return;
    }

    if (state.enemyActing && !['go-home'].includes(action)) return;

    if (action === 'open-home') return openScreen('home');
    if (action === 'open-summon') return openScreen('summon');
    if (action === 'open-collection') return openScreen('collection');
    if (action === 'start-match') return startMatch();
    if (action === 'end-turn') return endPlayerTurn();
    if (action === 'restart-match') return startMatch();
    if (action === 'hero-power') return useHeroPower();
    if (action === 'confirm-mulligan') return confirmMulligan();
    if (action === 'summon-pack') return summonPack();
    if (action === 'go-home') return goHome();

    if (target.dataset.handIndex !== undefined) return onHandCardClick(Number(target.dataset.handIndex));
    if (target.dataset.slotSide) return onBoardSlotClick(target.dataset.slotSide, Number(target.dataset.slotIndex));
    if (target.dataset.unitId) return onUnitClick(target.dataset.unitId);
    if (target.dataset.heroSide) return onHeroClick(target.dataset.heroSide);
  }

  function handleDragStart(event) {
    const cardEl = event.target.closest('[data-hand-index]');
    if (!cardEl || state.screen !== 'match' || state.match?.activeSide !== 'player') return;
    const index = Number(cardEl.dataset.handIndex);
    const card = getPlayerCard(index);
    if (!card || card.type !== 'unit' || state.match.player.mana < card.cost) {
      event.preventDefault();
      return;
    }
    state.draggingHandIndex = index;
    state.selectedHandIndex = index;
    state.message = `Glisse ${card.name} sur un slot libre.`;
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
    if (!slot || state.draggingHandIndex == null || slot.dataset.slotSide !== 'player') return;
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }

  function handleDrop(event) {
    const slot = event.target.closest('[data-slot-side][data-slot-index]');
    if (!slot || state.draggingHandIndex == null || slot.dataset.slotSide !== 'player') return;
    event.preventDefault();
    const handIndex = Number(event.dataTransfer.getData('text/plain') || state.draggingHandIndex);
    const card = getPlayerCard(handIndex);
    state.draggingHandIndex = null;
    if (card?.type === 'unit') summonUnit(handIndex, Number(slot.dataset.slotIndex));
  }

  function openScreen(screen) {
    state.screen = screen;
    state.message = screen === 'summon'
      ? 'Les gemmes servent à tirer de nouvelles cartes.'
      : screen === 'collection'
        ? 'Ta collection commande ton deck de départ.'
        : 'Choisis une maison puis retourne casser des gens.';
    render();
  }

  function selectFaction(factionId) {
    if (!FACTIONS[factionId]) return;
    state.save.selectedFaction = factionId;
    saveState();
    state.message = `${FACTIONS[factionId].name} sélectionnée.`;
    render();
  }

  function goHome() {
    state.screen = 'home';
    state.match = null;
    state.enemyActing = false;
    state.lastAction = null;
    state.message = 'Retour au domaine. On prépare la suite.';
    render();
  }

  function startMatch() {
    state.match = createMatch();
    state.screen = 'mulligan';
    state.selectedHandIndex = null;
    state.selectedAttackerId = null;
    state.draggingHandIndex = null;
    state.mulliganSelection = [];
    state.enemyActing = false;
    state.lastAction = null;
    state.message = 'Choisis les cartes à renvoyer avant le tour 1.';
    render();
  }

  function createMatch() {
    const playerFaction = FACTIONS[state.save.selectedFaction];
    const enemyFactionId = randomEnemyFaction(state.save.selectedFaction);
    const enemyFaction = FACTIONS[enemyFactionId];
    const player = createHero('player', playerFaction.hero, playerFaction.id, buildDeckFromCollection(playerFaction.id));
    const enemy = createHero('enemy', enemyFaction.hero, enemyFaction.id, buildEnemyDeck(enemyFaction.id));

    drawCards(player, 4);
    drawCards(enemy, 4);

    return {
      turn: 1,
      activeSide: 'player',
      player,
      enemy,
      over: false,
      winner: null,
      reward: 0,
      log: [`${GAME_NAME} // ${playerFaction.short} contre ${enemyFaction.short}.`]
    };
  }

  function createHero(side, name, faction, deck) {
    return {
      side,
      name,
      faction,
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

  function buildDeckFromCollection(factionId) {
    const unlocked = Object.keys(CARD_LIBRARY)
      .map((id) => CARD_LIBRARY[id])
      .filter((card) => card.faction === factionId && state.save.unlocked[card.id])
      .sort((a, b) => a.cost - b.cost || a.name.localeCompare(b.name));

    const deck = [];
    unlocked.forEach((card) => {
      const copies = card.rarity === 'rare' ? 1 : 2;
      for (let i = 0; i < copies; i += 1) deck.push(card.id);
    });

    if (deck.length < 10) {
      FACTIONS[factionId].starter.forEach((id) => {
        if (!deck.includes(id)) deck.push(id);
      });
      while (deck.length < 10) deck.push(FACTIONS[factionId].starter[deck.length % FACTIONS[factionId].starter.length]);
    }

    return shuffle(deck.slice());
  }

  function buildEnemyDeck(factionId) {
    const cards = Object.values(CARD_LIBRARY)
      .filter((card) => card.faction === factionId)
      .sort((a, b) => a.cost - b.cost);
    const deck = [];
    cards.forEach((card) => {
      const copies = card.rarity === 'rare' ? 1 : 2;
      for (let i = 0; i < copies; i += 1) deck.push(card.id);
    });
    return shuffle(deck);
  }

  function randomEnemyFaction(exclude) {
    const pool = Object.keys(FACTIONS).filter((id) => id !== exclude);
    return pool[Math.floor(Math.random() * pool.length)] || 'ourakan';
  }

  function summonPack() {
    if (state.save.gems < SUMMON_COST) {
      state.message = 'Pas assez de gemmes. Va gagner une baston.';
      return render();
    }

    const locked = Object.values(CARD_LIBRARY).filter((card) => !state.save.unlocked[card.id]);
    if (!locked.length) {
      state.message = 'Collection complète. Oui, tu as déjà tout pillé.';
      return render();
    }

    state.save.gems -= SUMMON_COST;
    const result = [];
    const pool = locked.slice();
    while (result.length < Math.min(3, pool.length)) {
      const weighted = [];
      pool.forEach((card) => {
        const weight = card.faction === state.save.selectedFaction ? 3 : 1;
        for (let i = 0; i < weight; i += 1) weighted.push(card);
      });
      const picked = weighted[Math.floor(Math.random() * weighted.length)];
      result.push(picked.id);
      state.save.unlocked[picked.id] = true;
      const index = pool.findIndex((card) => card.id === picked.id);
      if (index !== -1) pool.splice(index, 1);
    }

    state.save.lastSummon = result;
    state.summonResult = result;
    saveState();
    state.message = `${result.length} carte(s) appelées dans ton domaine.`;
    render();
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
    if (state.screen === 'mulligan') return toggleMulliganCard(index);
    const match = state.match;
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
      state.message = `Choisis un slot libre pour ${card.name}.`;
      return render();
    }
    state.selectedHandIndex = index;
    state.selectedAttackerId = null;
    return autoOrTargetedSpell(card);
  }

  function toggleMulliganCard(index) {
    const exists = state.mulliganSelection.includes(index);
    state.mulliganSelection = exists
      ? state.mulliganSelection.filter((value) => value !== index)
      : state.mulliganSelection.concat(index).sort((a, b) => a - b);
    state.message = state.mulliganSelection.length
      ? `${state.mulliganSelection.length} carte(s) seront remplacées.`
      : 'Main gardée telle quelle.';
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
    state.message = 'Tour 1. Prends la table.';
    appendLog(selected.length ? `Mulligan joueur : ${selected.length} carte(s) remplacée(s).` : 'Mulligan joueur : main gardée.');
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
    if (!state.match || state.match.over || state.match.activeSide !== 'player') return;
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
      state.message = `Cible pour ${playerUnit.unit.name} ?`;
      return render();
    }

    if (enemyUnit && state.selectedAttackerId) return unitAttack({ kind: 'unit', side: 'enemy', slot: enemyUnit.slot });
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
    if (state.selectedAttackerId && side === 'enemy') return unitAttack({ kind: 'hero', side: 'enemy' });
  }

  function summonUnit(handIndex, slotIndex) {
    const hero = state.match.player;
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
    resolveBattlecry(hero, card);
    clearSelections();
    cleanupBoards();
    checkGameOver();
    render();
  }

  function resolveBattlecry(hero, card) {
    if (card.battlecryHealHero) hero.hp = Math.min(hero.maxHp, hero.hp + card.battlecryHealHero);
    if (card.battlecryDraw) drawCards(hero, card.battlecryDraw);
  }

  function castSpell(card, target) {
    const hero = state.match.player;
    const handIndex = state.selectedHandIndex;
    if (handIndex == null || hero.mana < card.cost) return;

    if ((card.effect === 'damage' || card.effect === 'heavyShot') && !target) return;
    if (card.effect === 'buff' && (!target || target.side !== 'player' || target.kind !== 'unit')) {
      state.message = 'Ce sort demande une unité alliée.';
      return render();
    }

    hero.mana -= card.cost;
    hero.hand.splice(handIndex, 1);
    hero.discard.push(card.id);
    resolveSpell(card, target, 'player');
    clearSelections();
    cleanupBoards();
    checkGameOver();
    render();
  }

  function resolveSpell(card, target, casterSide) {
    const caster = getSide(casterSide);
    const opponent = getSide(casterSide === 'player' ? 'enemy' : 'player');

    if (card.effect === 'heal') {
      caster.hp = Math.min(caster.maxHp, caster.hp + 4);
      const ally = firstDamagedUnit(caster);
      if (ally) ally.health = Math.min(ally.maxHealth, ally.health + 2);
      appendLog(`${card.name} stabilise ${casterSide === 'player' ? 'ton camp' : 'le camp ennemi'}.`);
      setAction('spell', { side: casterSide, cardId: card.id, targetSide: casterSide });
    }

    if (card.effect === 'healDraw') {
      caster.hp = Math.min(caster.maxHp, caster.hp + 2);
      drawCards(caster, 1);
      appendLog(`${card.name} donne un second souffle.`);
      setAction('spell', { side: casterSide, cardId: card.id, targetSide: casterSide });
    }

    if (card.effect === 'damage') {
      dealSpellDamage(target, card.amount);
      appendLog(`${card.name} frappe pour ${card.amount}.`);
      setAction('spell', { side: casterSide, cardId: card.id, targetSide: target.side, targetKind: target.kind, targetSlot: target.slot ?? null, amount: card.amount });
    }

    if (card.effect === 'buff') {
      const unit = getSide(target.side).board[target.slot];
      if (!unit) return;
      unit.attack += card.attackBuff;
      unit.health += card.healthBuff;
      unit.maxHealth += card.healthBuff;
      appendLog(`${card.name} renforce ${unit.name}.`);
      setAction('buff', { side: casterSide, targetSide: target.side, targetSlot: target.slot, cardId: card.id });
    }

    if (card.effect === 'aoeEnemy') {
      opponent.board.forEach((unit, index) => {
        if (unit) damageUnit(opponent, index, card.amount);
      });
      appendLog(`${card.name} ratisse toute la ligne adverse.`);
      setAction('aoe', { side: casterSide, targetSide: opponent.side, cardId: card.id, amount: card.amount });
    }

    if (card.effect === 'faceDamageDraw') {
      opponent.hp -= card.amount;
      drawCards(caster, 1);
      appendLog(`${card.name} touche le héros ennemi.`);
      setAction('spell', { side: casterSide, targetSide: opponent.side, targetKind: 'hero', cardId: card.id, amount: card.amount });
    }

    if (card.effect === 'heavyShot') {
      dealSpellDamage(target, card.amount);
      opponent.hp -= card.splashHero || 0;
      appendLog(`${card.name} transperce la cible.`);
      setAction('spell', { side: casterSide, targetSide: target.side, targetKind: target.kind, targetSlot: target.slot ?? null, cardId: card.id, amount: card.amount + (card.splashHero || 0) });
    }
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
    const faction = FACTIONS[hero.faction];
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
    resolveFactionPower('player', faction.id);
    state.message = `${faction.power} déclenché.`;
    render();
  }

  function resolveFactionPower(side, factionId) {
    const hero = getSide(side);
    const opponent = getSide(side === 'player' ? 'enemy' : 'player');

    if (factionId === 'dwarves') {
      const slot = hero.board.findIndex(Boolean);
      if (slot !== -1) {
        const unit = hero.board[slot];
        unit.attack += 1;
        unit.health += 1;
        unit.maxHealth += 1;
        appendLog(`${FACTIONS[factionId].power} renforce ${unit.name}.`);
        setAction('buff', { side, targetSide: side, targetSlot: slot, cardId: 'hero-power' });
      } else {
        hero.hp = Math.min(hero.maxHp, hero.hp + 2);
        appendLog(`${FACTIONS[factionId].power} soigne le héros.`);
        setAction('buff', { side, targetSide: side, targetSlot: null, cardId: 'hero-power' });
      }
      return;
    }

    if (factionId === 'ourakan') {
      const slot = hero.board.findIndex(Boolean);
      if (slot !== -1) {
        hero.board[slot].attack += 1;
        appendLog(`${FACTIONS[factionId].power} exalte ${hero.board[slot].name}.`);
        setAction('buff', { side, targetSide: side, targetSlot: slot, cardId: 'hero-power' });
      } else {
        opponent.hp -= 1;
        appendLog(`${FACTIONS[factionId].power} entaille le héros adverse.`);
        setAction('spell', { side, targetSide: opponent.side, targetKind: 'hero', cardId: 'hero-power', amount: 1 });
      }
      return;
    }

    hero.hp = Math.min(hero.maxHp, hero.hp + 2);
    drawCards(hero, 1);
    appendLog(`${FACTIONS[factionId].power} apporte lumière et cartes.`);
    setAction('buff', { side, targetSide: side, targetSlot: null, cardId: 'hero-power' });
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

    const attackValue = attacker.attack + (attacker.onAttackSelfBuff || 0);

    if (target.kind === 'hero') {
      if (!attacker.canHitHero) {
        state.message = 'Cette unité ne peut pas frapper le héros ce tour-ci.';
        return render();
      }
      match.enemy.hp -= attackValue;
      appendLog(`${attacker.name} frappe le héros ennemi pour ${attackValue}.`);
      setAction('attack', { side: 'player', sourceSlot: attackerRef.slot, targetSide: 'enemy', targetKind: 'hero', amount: attackValue });
    } else {
      const defender = getSide(target.side).board[target.slot];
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
    await sleep(420);
    await enemyTurn();
  }

  async function enemyTurn() {
    const match = state.match;
    const enemy = match.enemy;
    const player = match.player;

    beginTurn(enemy);
    appendLog(`Tour ennemi : ${FACTIONS[enemy.faction].short}.`);
    render();
    await sleep(280);

    if (!enemy.powerUsed && enemy.mana >= 2 && (enemy.hand.length <= 3 || enemy.hp <= 20)) {
      enemy.mana -= 2;
      enemy.powerUsed = true;
      resolveFactionPower('enemy', enemy.faction);
      render();
      await sleep(260);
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
        resolveBattlecry(enemy, play.card);
        appendLog(`L’ennemi invoque ${play.card.name}.`);
        setAction('summon', { side: 'enemy', slot, cardId: play.card.id });
        render();
        await sleep(260);
      }

      if (play.kind === 'spell') {
        enemy.mana -= play.card.cost;
        enemy.hand.splice(play.handIndex, 1);
        enemy.discard.push(play.card.id);
        resolveSpell(play.card, play.target, 'enemy');
        render();
        await sleep(280);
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
      if (unit.sleeping) unit.sleeping = false;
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
        if (targetUnit !== -1 && (unit.attack < 5 || player.hp > 10)) {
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
      await sleep(300);
      if (checkGameOver()) return;
    }

    match.turn += 1;
    match.activeSide = 'player';
    beginTurn(player);
    state.enemyActing = false;
    state.message = 'À toi. Reprends la ligne.';
    appendLog('Retour au joueur.');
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
        return;
      }
      if (unit.sleeping) unit.sleeping = false;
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
        if (target || ['heal', 'aoeEnemy', 'faceDamageDraw', 'healDraw'].includes(item.card.effect)) return { ...item, kind: 'spell', target };
      }
    }
    return null;
  }

  function scoreEnemyPlay(card, player) {
    let score = card.cost;
    if (card.type === 'unit') score += card.attack + card.health * 0.7 + (card.taunt ? 1.8 : 0) + (card.charge ? 2.5 : 0);
    if (card.effect === 'damage') score += player.hp <= card.amount ? 8 : 3;
    if (card.effect === 'heavyShot') score += player.hp <= card.amount + (card.splashHero || 0) ? 10 : 5;
    if (card.effect === 'aoeEnemy') score += state.match.player.board.filter(Boolean).length * 2;
    if (card.effect === 'healDraw') score += 3;
    if (card.effect === 'faceDamageDraw') score += 4;
    if (card.battlecryDraw) score += 2;
    if (card.battlecryHealHero && state.match.enemy.hp <= 20) score += 2;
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
      match.reward = 60;
      state.save.losses += 1;
      state.save.gems += match.reward;
      saveState();
      state.screen = 'end';
      state.enemyActing = false;
      state.message = 'Double KO. Tu perds sur la paperasse, mais tu grattes des gemmes.';
      return true;
    }
    if (match.enemy.hp <= 0) {
      match.enemy.hp = 0;
      match.over = true;
      match.winner = 'player';
      match.reward = 140;
      state.save.wins += 1;
      state.save.gems += match.reward;
      saveState();
      state.screen = 'end';
      state.enemyActing = false;
      state.message = 'Victoire. Le domaine grossit.';
      return true;
    }
    if (match.player.hp <= 0) {
      match.player.hp = 0;
      match.over = true;
      match.winner = 'enemy';
      match.reward = 60;
      state.save.losses += 1;
      state.save.gems += match.reward;
      saveState();
      state.screen = 'end';
      state.enemyActing = false;
      state.message = 'Défaite. Au moins tu repars avec des gemmes.';
      return true;
    }
    return false;
  }

  function createUnitFromCard(cardData, owner) {
    return {
      uid: `${cardData.id}-${Math.random().toString(36).slice(2, 8)}`,
      cardId: cardData.id,
      owner,
      name: cardData.name,
      attack: cardData.attack,
      health: cardData.health,
      maxHealth: cardData.health,
      faction: cardData.faction,
      text: cardData.text,
      taunt: Boolean(cardData.taunt),
      canAttack: false,
      sleeping: true,
      charge: Boolean(cardData.charge),
      canAttackUnitsOnSummon: Boolean(cardData.canAttackUnitsOnSummon),
      onAttackSelfBuff: cardData.onAttackSelfBuff || 0,
      canHitHero: Boolean(cardData.charge),
      justSummoned: false,
      art: cardData.art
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
    state.match.log = state.match.log.slice(-16);
  }

  function clearSelections() {
    state.selectedHandIndex = null;
    state.selectedAttackerId = null;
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

  function totalUnlocked(factionId) {
    return Object.values(CARD_LIBRARY).filter((card) => card.faction === factionId && state.save.unlocked[card.id]).length;
  }

  function factionCards(factionId) {
    return Object.values(CARD_LIBRARY).filter((card) => card.faction === factionId).sort((a, b) => a.cost - b.cost || a.name.localeCompare(b.name));
  }

  function factionMeta(factionId) {
    return FACTIONS[factionId] || FACTIONS.dwarves;
  }

  function rarityLabel(card) {
    return card.rarity === 'rare' ? 'Relique' : 'Base';
  }

  function actionSpotlight() {
    const action = state.lastAction;
    if (!action) return 'Aucune action marquante pour le moment.';
    const card = action.cardId && CARD_LIBRARY[action.cardId] ? CARD_LIBRARY[action.cardId].name : action.cardId === 'hero-power' ? 'Pouvoir de héros' : 'Action';
    const actor = action.side === 'player' ? 'Toi' : 'Ennemi';
    if (action.type === 'summon') return `${actor} invoque ${card}.`;
    if (action.type === 'attack') return `${actor} frappe pour ${action.amount ?? '?'} dégâts.`;
    if (action.type === 'buff') return `${actor} active ${card}.`;
    if (action.type === 'spell') return `${actor} lance ${card}.`;
    if (action.type === 'aoe') return `${actor} arrose toute la table avec ${card}.`;
    return `${actor} agit.`;
  }

  function phaseLabel() {
    if (state.screen === 'mulligan') return 'MULLIGAN';
    if (state.enemyActing) return 'PHASE ENNEMIE';
    if (state.screen === 'match') return 'PHASE JOUEUR';
    return 'DOMAINE';
  }

  function validSpellTarget(cardData, side, kind = 'unit') {
    if (!cardData || cardData.type !== 'spell') return false;
    if (cardData.effect === 'buff') return side === 'player' && kind === 'unit';
    if (cardData.effect === 'damage' || cardData.effect === 'heavyShot') return side === 'enemy';
    return false;
  }

  function boardSlotHighlight(side, index, unit) {
    const cardData = selectedCard();
    if (!state.match || state.match.activeSide !== 'player') return '';

    if (!unit) {
      if (side === 'player' && cardData?.type === 'unit') return 'highlight summon';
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

    if (cardData?.type === 'spell' && validSpellTarget(cardData, side, 'unit')) {
      return cardData.effect === 'buff' ? 'friendly-target' : 'targetable';
    }

    return '';
  }

  function heroHighlight(side) {
    const cardData = selectedCard();
    if (!state.match || state.match.activeSide !== 'player') return '';
    if (state.selectedAttackerId && side === 'enemy') {
      const taunts = enemyTauntSlots();
      if (!taunts.length) return 'targetable';
      return 'dimmed';
    }
    if (cardData?.type === 'spell' && validSpellTarget(cardData, side, 'hero')) return 'targetable';
    return '';
  }

  function setAction(type, payload = {}) {
    state.lastAction = { type, at: Date.now(), removals: [], ...payload };
  }

  function queueFx(type, target, label, tone = '') {
    if (!target) return;
    const burst = { id: `fx-${fxIdCounter += 1}`, type, target, label, tone, createdAt: Date.now() };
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

    if (action.type === 'summon') queueFx('summon', { kind: 'slot', side: action.side, slot: action.slot }, 'CALL', action.side);
    if (action.type === 'attack' || action.type === 'spell') {
      if (action.targetKind === 'hero') queueFx('damage', { kind: 'hero', side: action.targetSide }, `-${action.amount ?? 0}`, action.targetSide);
      if (action.targetKind === 'unit' && action.targetSlot != null) queueFx('damage', { kind: 'slot', side: action.targetSide, slot: action.targetSlot }, `-${action.amount ?? 0}`, action.targetSide);
    }
    if (action.type === 'buff') {
      const target = action.targetSlot == null ? { kind: 'hero', side: action.targetSide } : { kind: 'slot', side: action.targetSide, slot: action.targetSlot };
      queueFx('buff', target, 'GRACE', action.targetSide);
    }
    if (action.type === 'aoe' && action.targetSide) {
      const hero = state.match?.[action.targetSide];
      hero?.board.forEach((unit, slot) => {
        if (unit) queueFx('damage', { kind: 'slot', side: action.targetSide, slot }, `-${action.amount ?? 0}`, action.targetSide);
      });
    }
    action.removals?.forEach((removal) => queueFx('death', { kind: 'slot', side: removal.side, slot: removal.slot }, 'FALL', removal.side));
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

  function shuffle(array) {
    for (let i = array.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  function render() {
    const app = document.getElementById('app');
    const shellClass = state.enemyActing ? 'shell enemy-phase' : 'shell';
    app.innerHTML = `
      <div class="${shellClass}">
        <div class="shell-aura shell-aura-left"></div>
        <div class="shell-aura shell-aura-right"></div>
        ${renderTopbar()}
        ${state.screen === 'home' ? renderHome() : ''}
        ${state.screen === 'summon' ? renderSummon() : ''}
        ${state.screen === 'collection' ? renderCollection() : ''}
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
          <div class="brand">${GAME_NAME}</div>
          <div class="brand-sub">v${VERSION.number} — ${VERSION.name}</div>
        </div>
        <div class="top-stats">
          <div class="stat-pill">Gemmes <strong>${state.save.gems}</strong></div>
          <div class="stat-pill">Victoires <strong>${state.save.wins}</strong></div>
          <div class="stat-pill">Défaites <strong>${state.save.losses}</strong></div>
          <div class="stat-pill">Maison <strong>${factionMeta(state.save.selectedFaction).short}</strong></div>
        </div>
      </header>
    `;
  }

  function renderNav() {
    return `
      <div class="nav-row">
        <button class="secondary" data-action="open-home">Domaine</button>
        <button class="secondary" data-action="open-summon">Invocation</button>
        <button class="secondary" data-action="open-collection">Collection</button>
        <button class="primary" data-action="start-match">Lancer un combat</button>
      </div>
    `;
  }

  function renderHome() {
    const selected = factionMeta(state.save.selectedFaction);
    return `
      ${renderNav()}
      <section class="start-grid">
        <div class="panel hero-panel ${selected.colorClass}">
          <h1>${GAME_NAME} change de peau.</h1>
          <p>Trois factions nettes, une collection locale, des gemmes et un vrai fantasme de cartes reconnaissables. Là, on commence à construire un jeu qui a une gueule.</p>
          <div class="version-box">
            <strong>Maison active</strong>
            <p>${selected.name} — ${selected.campaign}</p>
            <small>${selected.power} : ${selected.powerText}</small>
          </div>
          <button class="primary" data-action="start-match">Entrer en campagne</button>
        </div>
        <div class="panel">
          <h2>Patch notes</h2>
          <ul>${VERSION.notes.map((note) => `<li>${note}</li>`).join('')}</ul>
        </div>
        <div class="panel">
          <h2>Choix de faction</h2>
          <div class="faction-select-grid">
            ${Object.values(FACTIONS).map((faction) => renderFactionChoice(faction)).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function renderFactionChoice(faction) {
    const selected = state.save.selectedFaction === faction.id ? 'selected' : '';
    return `
      <button class="faction-choice ${faction.colorClass} ${selected}" data-faction="${faction.id}">
        <div class="faction-choice-top"><span>${faction.icon}</span><strong>${faction.short}</strong></div>
        <p>${faction.campaign}</p>
        <small>${totalUnlocked(faction.id)}/${factionCards(faction.id).length} cartes débloquées</small>
      </button>
    `;
  }

  function renderSummon() {
    const cards = state.summonResult.length ? state.summonResult : state.save.lastSummon;
    return `
      ${renderNav()}
      <section class="summon-grid">
        <div class="panel hero-panel ${factionMeta(state.save.selectedFaction).colorClass}">
          <h1>Rituel d’invocation</h1>
          <p>Les gemmes viennent de la campagne. Ici, elles appellent des cartes. La faction active est favorisée, parce que la chance aime les mauvais penchants.</p>
          <div class="version-box">
            <strong>Coût</strong>
            <p>${SUMMON_COST} gemmes pour révéler jusqu’à 3 cartes.</p>
            <small>Maison favorisée : ${factionMeta(state.save.selectedFaction).name}</small>
          </div>
          <button class="primary" data-action="summon-pack" ${state.save.gems < SUMMON_COST ? 'disabled' : ''}>Lancer l’invocation</button>
        </div>
        <div class="panel summon-result-panel">
          <h2>Dernière invocation</h2>
          <div class="summon-cards">${cards.length ? cards.map((id) => renderCollectionCard(CARD_LIBRARY[id], true)).join('') : '<p class="empty-copy">Aucune carte révélée pour l’instant.</p>'}</div>
        </div>
      </section>
    `;
  }

  function renderCollection() {
    return `
      ${renderNav()}
      <section class="collection-grid">
        ${Object.values(FACTIONS).map((faction) => `
          <div class="panel collection-panel ${faction.colorClass}">
            <div class="collection-header-line">
              <div>
                <h2>${faction.icon} ${faction.name}</h2>
                <p>${faction.campaign}</p>
              </div>
              <div class="collection-progress">${totalUnlocked(faction.id)}/${factionCards(faction.id).length}</div>
            </div>
            <div class="card-catalog">${factionCards(faction.id).map((cardData) => renderCollectionCard(cardData, state.save.unlocked[cardData.id])).join('')}</div>
          </div>
        `).join('')}
      </section>
    `;
  }

  function renderCollectionCard(cardData, unlocked) {
    return `
      <div class="catalog-card ${cardData.faction ? factionMeta(cardData.faction).colorClass : ''} ${unlocked ? '' : 'locked'}">
        ${renderCardFace(cardData, { small: true, locked: !unlocked, selectable: false })}
      </div>
    `;
  }

  function renderMulligan() {
    const player = state.match.player;
    const faction = factionMeta(player.faction);
    return `
      <section class="mulligan-grid">
        <div class="panel hero-panel ${faction.colorClass}">
          <div class="phase-banner player">${phaseLabel()}</div>
          <h1>${faction.name}</h1>
          <p>Tu peux renvoyer les cartes molles. Garde une courbe, une pression et un sort utile.</p>
          <div class="version-box">
            <strong>Pouvoir</strong>
            <p>${faction.power}</p>
            <small>${faction.powerText}</small>
          </div>
          <button class="primary" data-action="confirm-mulligan">Confirmer le mulligan</button>
        </div>
        <div class="panel mulligan-panel">
          <div class="board-header">
            <h2>Main de départ</h2>
            <span>${state.mulliganSelection.length} sélectionnée(s)</span>
          </div>
          <div class="hand-row mulligan-hand">${player.hand.map((id, index) => renderHandCard(id, index)).join('')}</div>
        </div>
      </section>
    `;
  }

  function renderMatch() {
    const { player, enemy, turn } = state.match;
    const playerFaction = factionMeta(player.faction);
    const enemyFaction = factionMeta(enemy.faction);
    return `
      <section class="match-grid">
        <aside class="panel side-panel ${playerFaction.colorClass}">
          <div class="phase-banner ${state.enemyActing ? 'enemy' : 'player'}">${phaseLabel()}</div>
          <h2>État du duel</h2>
          <div class="hero-box small ${enemyFaction.colorClass}" data-hero-side="enemy">
            <div>
              <div class="hero-name">${enemy.name}</div>
              <div class="hero-subline"><span class="faction-chip ${enemyFaction.colorClass}">${enemyFaction.icon} ${enemyFaction.short}</span></div>
              <div class="hero-values">PV <strong>${enemy.hp}</strong> • Mana <strong>${enemy.mana}/${enemy.manaMax}</strong></div>
            </div>
          </div>
          <div class="hero-box small ${playerFaction.colorClass}" data-hero-side="player">
            <div>
              <div class="hero-name">${player.name}</div>
              <div class="hero-subline"><span class="faction-chip ${playerFaction.colorClass}">${playerFaction.icon} ${playerFaction.short}</span></div>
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
          <button class="secondary" data-action="hero-power" ${player.mana < 2 || player.powerUsed || state.match.activeSide !== 'player' ? 'disabled' : ''}>${playerFaction.power} · 2 mana</button>
          <button class="primary" data-action="end-turn">Fin de tour</button>
        </aside>

        <main class="board-column">
          <div class="panel board-panel enemy-side ${enemyFaction.colorClass}">
            <div class="board-header">
              <h2>Plateau ennemi</h2>
              <span>${enemy.hand.length} en main • ${enemy.deck.length} en deck • ${readyUnits(enemy)} prêtes</span>
            </div>
            <div class="hero-box ${enemyFaction.colorClass} ${heroHighlight('enemy')} ${actionPulse('enemy', null, 'hero')}" data-hero-side="enemy">
              <div>
                <div class="hero-name">${enemy.name}</div>
                <div class="hero-values">${enemyFaction.vibe}</div>
              </div>
              <div class="hero-hp">${enemy.hp}</div>
            </div>
            <div class="board-row">${enemy.board.map((unit, index) => renderBoardSlot('enemy', index, unit)).join('')}</div>
          </div>

          <div class="battle-divider panel ${playerFaction.colorClass}">
            <span>${GAME_NAME} // ligne de front</span>
            <strong>${playerFaction.short} contre ${enemyFaction.short}</strong>
          </div>

          <div class="panel board-panel player-side ${playerFaction.colorClass}">
            <div class="board-header">
              <h2>Ton plateau</h2>
              <span>${player.hand.length} en main • ${player.deck.length} en deck • ${readyUnits(player)} prêtes</span>
            </div>
            <div class="board-row">${player.board.map((unit, index) => renderBoardSlot('player', index, unit)).join('')}</div>
            <div class="hero-box ${playerFaction.colorClass} ${heroHighlight('player')} ${actionPulse('player', null, 'hero')}" data-hero-side="player">
              <div>
                <div class="hero-name">${player.name}</div>
                <div class="hero-values">${playerFaction.vibe}</div>
              </div>
              <div class="hero-hp">${player.hp}</div>
            </div>
          </div>

          <div class="panel hand-panel ${playerFaction.colorClass}">
            <div class="board-header">
              <h2>Main</h2>
              <span>Mana disponible <strong>${player.mana}/${player.manaMax}</strong></span>
            </div>
            <div class="hint-row">
              <div class="hint-chip">Tour actif : <strong>${state.match.activeSide === 'player' ? 'Joueur' : 'Ennemi'}</strong></div>
              <div class="hint-chip">Maison : <strong>${playerFaction.short}</strong></div>
              <div class="hint-chip">Deck issu de ta collection : <strong>${buildDeckFromCollection(player.faction).length} cartes</strong></div>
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

    const faction = factionMeta(unit.faction);
    const selected = state.selectedAttackerId === unit.uid;
    const status = unit.canAttack ? (unit.canHitHero ? 'Prêt à tout' : 'Peut trade') : (unit.sleeping ? 'Endormi' : 'Exhaust');
    const classes = [
      'board-slot',
      'filled',
      faction.colorClass,
      selected ? 'selected' : '',
      unit.taunt ? 'taunt' : '',
      unit.canAttack ? 'ready' : 'sleeping',
      boardSlotHighlight(side, index, unit),
      actionPulse(side, index, 'unit')
    ].filter(Boolean).join(' ');

    return `
      <button class="${classes}" data-unit-id="${unit.uid}" data-slot-side="${side}" data-slot-index="${index}">
        <div class="unit-topline"><div class="unit-name">${unit.name}</div><div class="unit-badge">${unit.taunt ? 'TAUNT' : unit.canAttack ? 'READY' : 'WAIT'}</div></div>
        <div class="unit-tribe"><span class="faction-chip ${faction.colorClass}">${faction.icon} ${faction.short}</span></div>
        <div class="unit-art">${unit.art}</div>
        <div class="unit-text">${unit.text}</div>
        <div class="unit-stats"><span>${unit.attack}</span><span>${unit.health}</span></div>
        <div class="unit-state">${status}</div>
      </button>
    `;
  }

  function renderHandCard(id, index) {
    const cardData = CARD_LIBRARY[id];
    const inMulligan = state.screen === 'mulligan';
    const selected = inMulligan ? state.mulliganSelection.includes(index) : state.selectedHandIndex === index;
    const disabled = inMulligan ? false : state.match.player.mana < cardData.cost;
    const classes = ['hand-card', factionMeta(cardData.faction).colorClass, selected ? 'selected mulligan-selected' : '', disabled ? 'disabled' : '', state.draggingHandIndex === index ? 'dragging' : '', cardData.type, cardData.rarity].filter(Boolean).join(' ');
    return `
      <button class="${classes}" data-hand-index="${index}" ${!inMulligan && cardData.type === 'unit' && !disabled ? 'draggable="true"' : ''}>
        ${renderCardFace(cardData, { locked: false, selectable: true })}
      </button>
    `;
  }

  function renderCardFace(cardData, options = {}) {
    const faction = factionMeta(cardData.faction);
    return `
      <div class="card-foil"></div>
      <div class="card-top">
        <div>
          <div class="card-name">${cardData.name}</div>
          <div class="card-kind">${cardData.type === 'unit' ? 'Unité' : 'Sort'} • ${rarityLabel(cardData)}</div>
        </div>
        <div class="mana-gem">${cardData.cost}</div>
      </div>
      <div class="card-banner ${faction.colorClass}">${faction.icon} ${faction.short}</div>
      <div class="card-art">${options.locked ? '✧ ✧ ✧' : cardData.art}</div>
      ${cardData.type === 'unit' ? `<div class="card-unitline"><span>${cardData.attack}</span><span>${cardData.health}</span></div>` : '<div class="card-unitline spellline">Sort</div>'}
      <div class="card-text">${options.locked ? 'Carte non invoquée.' : cardData.text}</div>
      <div class="card-footer"><span>${rarityLabel(cardData)}</span><span>${faction.name}</span></div>
    `;
  }

  function renderEnd() {
    const won = state.match?.winner === 'player';
    return `
      <section class="end-grid">
        <div class="panel hero-panel ${factionMeta(state.save.selectedFaction).colorClass}">
          <h1>${won ? 'Victoire' : 'Défaite'}</h1>
          <p>${state.message}</p>
          <div class="version-box">
            <strong>Récompense</strong>
            <p>+${state.match?.reward || 0} gemmes</p>
            <small>Total actuel : ${state.save.gems}</small>
          </div>
          <div class="nav-row compact">
            <button class="primary" data-action="restart-match">Rejouer</button>
            <button class="secondary" data-action="open-summon">Dépenser les gemmes</button>
            <button class="secondary" data-action="go-home">Retour au domaine</button>
          </div>
        </div>
        <div class="panel">
          <h2>Bilan</h2>
          <ul>
            <li>Faction jouée : ${factionMeta(state.match.player.faction).name}</li>
            <li>Faction ennemie : ${factionMeta(state.match.enemy.faction).name}</li>
            <li>Version : ${VERSION.number}</li>
            <li>Deck piloté depuis ta collection locale</li>
          </ul>
        </div>
      </section>
    `;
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
})();
