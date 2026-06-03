(() => {
  const GAME_NAME = 'Lord of Midas';
  const VERSION = {
    number: '1.2.0',
    name: 'Road to the Crown',
    notes: [
      'Les 27 cartes ont été repassées avec de vrais rôles de faction et des textes plus clairs.',
      'Le jeu gagne un vrai écran de deckbuilding avec sauvegarde par faction, courbe de mana et gestion des copies.',
      'Le début de campagne arrive avec une route en 3 batailles, progression persistante et récompenses de gemmes plus propres.'
    ]
  };

  const STORAGE_KEY = 'lord_of_midas_save_v120';
  const BOARD_SIZE = 5;
  const MAX_HAND = 8;
  const MAX_MANA = 10;
  const FX_LIFETIME = 820;
  const SUMMON_COST = 120;
  const DECK_TARGET = 18;
  const DECK_MIN = 16;
  const DECK_MAX = 22;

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
      powerText: '+1/+1 à une unité alliée. Si ton board est vide, soigne ton héros de 2.',
      campaign: 'Des halls profonds, des runes brûlantes et des murs qui refusent de tomber.',
      keywords: ['Armure', 'Runes', 'Tenue de ligne']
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
      powerText: '+1 attaque à une unité alliée. Si ton board est vide, inflige 1 au héros ennemi.',
      campaign: 'Des clans, des trolls, de la cendre et aucun goût pour la subtilité.',
      keywords: ['Charge', 'Rage', 'Pression']
    },
    elves: {
      id: 'elves',
      name: 'Conclave des Elfes Purs',
      icon: '✦',
      short: 'Elfes purs',
      colorClass: 'faction-elves',
      palette: 'blanc, vert vivant, or clair',
      vibe: 'lumière / nature / précision',
      hero: 'Aelys l’Aurore',
      power: 'Grâce du Bosquet',
      powerText: 'Soigne ton héros de 2 et pioche 1 carte.',
      campaign: 'Des sentinelles de lumière et des miracles sylvestres qui rendent le tempo injuste.',
      keywords: ['Soin', 'Tempo', 'Lumière']
    }
  };

  const CARD_LIBRARY = {
    // Nains
    'ember-page': card('ember-page', 'Apprenti des Braises', 'dwarves', 'unit', 1, {
      attack: 1, health: 2, rarity: 'starter', art: '⚒✦⚒',
      text: 'Petit corps discipliné qui prépare la forge.',
      battlecryBuffLowest: { attack: 0, health: 1 }
    }),
    'runic-lantern': card('runic-lantern', 'Lanterne Runique', 'dwarves', 'spell', 1, {
      rarity: 'starter', art: 'ᚱ🔥ᚱ',
      text: 'Pioche 1 carte puis soigne ton héros de 1.',
      effect: 'healDrawLite'
    }),
    'anvil-guard': card('anvil-guard', 'Garde Enclume', 'dwarves', 'unit', 2, {
      attack: 2, health: 3, rarity: 'starter', art: '⛨⚒⛨',
      text: 'Le garde qui tient la ligne pendant que les autres bossent.'
    }),
    'forge-blessing': card('forge-blessing', 'Bénédiction de Forge', 'dwarves', 'spell', 2, {
      rarity: 'starter', art: '⚒🔥⚒',
      text: 'Donne +1/+2 à une unité alliée.', effect: 'buff', attackBuff: 1, healthBuff: 2
    }),
    'midas-musketeer': card('midas-musketeer', 'Mousquetaire de Midas', 'dwarves', 'unit', 3, {
      attack: 3, health: 2, rarity: 'starter', art: '⚔⚒⚔',
      text: 'Peut attaquer les unités immédiatement.', canAttackUnitsOnSummon: true
    }),
    'hall-defender': card('hall-defender', 'Défenseur du Hall', 'dwarves', 'unit', 4, {
      attack: 3, health: 5, rarity: 'starter', art: '🛡⚒🛡',
      text: 'Provocation. Il existe pour faire perdre du temps aux autres.', taunt: true
    }),
    'master-runesmith': card('master-runesmith', 'Maître Runeforge', 'dwarves', 'unit', 4, {
      attack: 3, health: 4, rarity: 'rare', art: 'ᚱ⚒ᚱ',
      text: 'Cri de guerre : pioche 1 carte et donne +1 attaque à une unité alliée.', battlecryDraw: 1, battlecryBuffAny: { attack: 1, health: 0 }
    }),
    'kings-bombard': card('kings-bombard', 'Bombarde Royale', 'dwarves', 'spell', 5, {
      rarity: 'rare', art: '💣⚒💣',
      text: 'Inflige 2 dégâts à tous les ennemis puis soigne ton héros de 2.', effect: 'aoeEnemyHealHero', amount: 2, healHero: 2
    }),
    'citadel-ram': card('citadel-ram', 'Bélier de Citadelle', 'dwarves', 'unit', 6, {
      attack: 6, health: 7, rarity: 'rare', art: '🐏⚒🐏',
      text: 'Provocation énorme. C’est un mur avec des jambes.', taunt: true
    }),

    // Ourakan
    'tusk-scout': card('tusk-scout', 'Éclaireur aux Défenses', 'ourakan', 'unit', 1, {
      attack: 2, health: 1, rarity: 'starter', art: '☠🗡☠',
      text: 'Charge complète : il vient piquer tout de suite.', charge: true
    }),
    'war-drum-chant': card('war-drum-chant', 'Chant du Tambour', 'ourakan', 'spell', 1, {
      rarity: 'starter', art: '🥁☠🥁',
      text: 'Donne +2 attaque à une unité alliée ce tour et soigne ton héros de 1.', effect: 'attackBuffHeroHeal', attackBuff: 2, healHero: 1
    }),
    'bonegrin-brute': card('bonegrin-brute', 'Brute Croc-Os', 'ourakan', 'unit', 2, {
      attack: 3, health: 2, rarity: 'starter', art: '🦴☠🦴',
      text: 'Statline sale et honnête. La diplomatie est morte.'
    }),
    'pit-healer': card('pit-healer', 'Soigneur de Fosse', 'ourakan', 'spell', 2, {
      rarity: 'starter', art: '🩸☠🩸',
      text: 'Pioche 1 carte et soigne ton héros de 2.', effect: 'healDraw'
    }),
    'ash-mauler': card('ash-mauler', 'Massacreur des Cendres', 'ourakan', 'unit', 3, {
      attack: 4, health: 2, rarity: 'starter', art: '🔥☠🔥',
      text: 'Peut attaquer les unités immédiatement.', canAttackUnitsOnSummon: true
    }),
    'clan-bulwark': card('clan-bulwark', 'Rempart de Clan', 'ourakan', 'unit', 4, {
      attack: 4, health: 4, rarity: 'starter', art: '🛡☠🛡',
      text: 'Provocation. Il hurle et ça suffit souvent.', taunt: true
    }),
    'skull-rain': card('skull-rain', 'Pluie de Crânes', 'ourakan', 'spell', 4, {
      rarity: 'rare', art: '☠💥☠',
      text: 'Inflige 2 dégâts à tous les ennemis.', effect: 'aoeEnemy', amount: 2
    }),
    'troll-breaker': card('troll-breaker', 'Brise-Troll', 'ourakan', 'unit', 5, {
      attack: 5, health: 5, rarity: 'rare', art: '🪓☠🪓',
      text: 'Charge complète. Il arrive pour finir la conversation.', charge: true
    }),
    'gore-titan': card('gore-titan', 'Titan de Carnage', 'ourakan', 'unit', 6, {
      attack: 6, health: 6, rarity: 'rare', art: '🩸☠🩸',
      text: 'Quand il attaque, il gagne +1 attaque ce tour.', onAttackSelfBuff: 1
    }),

    // Elfes
    'dawn-scout': card('dawn-scout', 'Éclaireuse de l’Aube', 'elves', 'unit', 1, {
      attack: 1, health: 2, rarity: 'starter', art: '✦🏹✦',
      text: 'Une petite présence propre pour ouvrir le tempo.',
      battlecryHealHero: 1
    }),
    'lifebloom-rite': card('lifebloom-rite', 'Rite de Floraison', 'elves', 'spell', 1, {
      rarity: 'starter', art: '🌸✦🌸',
      text: 'Soigne ton héros de 4 et une unité alliée de 2.', effect: 'heal'
    }),
    'grove-warden': card('grove-warden', 'Gardien du Bosquet', 'elves', 'unit', 2, {
      attack: 2, health: 3, rarity: 'starter', art: '🌿✦🌿',
      text: 'Une carte de table très propre. Tu poses, ça stabilise.'
    }),
    'grace-of-elm': card('grace-of-elm', 'Grâce de l’Orme', 'elves', 'spell', 2, {
      rarity: 'starter', art: '🍃✦🍃',
      text: 'Donne +1/+1 à une unité alliée et pioche 1 si elle survit.', effect: 'buffDraw', attackBuff: 1, healthBuff: 1
    }),
    'sunlance-archer': card('sunlance-archer', 'Archer Solariel', 'elves', 'unit', 3, {
      attack: 3, health: 2, rarity: 'starter', art: '☀🏹☀',
      text: 'Peut attaquer les unités immédiatement.', canAttackUnitsOnSummon: true
    }),
    'stag-sentinel': card('stag-sentinel', 'Sentinelle-Cerf', 'elves', 'unit', 4, {
      attack: 3, health: 5, rarity: 'starter', art: '🦌✦🦌',
      text: 'Provocation. Très noble, très pénible à passer.', taunt: true
    }),
    'priestess-lumen': card('priestess-lumen', 'Prêtresse Lumen', 'elves', 'unit', 4, {
      attack: 3, health: 4, rarity: 'rare', art: '👑✦👑',
      text: 'Cri de guerre : soigne ton héros de 3 et pioche 1.', battlecryHealHero: 3, battlecryDraw: 1
    }),
    'starfall-lance': card('starfall-lance', 'Lance d’Étoiles', 'elves', 'spell', 3, {
      rarity: 'rare', art: '✨✦✨',
      text: 'Inflige 4 dégâts à une cible.', effect: 'damage', amount: 4
    }),
    'ancient-hart': card('ancient-hart', 'Grand Cerf Ancien', 'elves', 'unit', 6, {
      attack: 5, health: 7, rarity: 'rare', art: '🌳✦🌳',
      text: 'Cri de guerre : soigne ton héros de 3.', battlecryHealHero: 3
    })
  };

  const CAMPAIGN_TEMPLATE = [
    {
      id: 'border-raiders',
      name: 'Raid sur les Frontières',
      enemyFaction: 'ourakan',
      reward: 90,
      enemyHpBonus: 0,
      text: 'Une escarmouche sale pour lancer la route.',
      modifier: 'Le héros ennemi commence avec +1 mana au tour 1.'
    },
    {
      id: 'glass-pass',
      name: 'Le Col de Verre',
      enemyFaction: 'dwarves',
      reward: 130,
      enemyHpBonus: 4,
      text: 'Un mur nain au milieu du chemin. Normal, tu veux passer.',
      modifier: 'Le héros ennemi commence avec 34 PV.'
    },
    {
      id: 'sun-court',
      name: 'Le Tribunal Solaire',
      enemyFaction: 'elves',
      reward: 180,
      enemyHpBonus: 6,
      text: 'Premier boss de route. Raffiné, agaçant, lumineux.',
      modifier: 'Le héros ennemi pioche 1 carte de plus en ouverture.'
    }
  ];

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
    message: 'Choisis une maison, affine ton deck, puis va chercher la couronne.',
    summonResult: [],
    deckbuilderFaction: null
  };

  let lastFxActionKey = null;
  let fxIdCounter = 0;

  document.addEventListener('DOMContentLoaded', () => {
    normalizeSave();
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
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function normalizeSave() {
    const unlocked = {};
    Object.keys(CARD_LIBRARY).forEach((id) => { unlocked[id] = false; });
    ['dwarves', 'ourakan', 'elves'].forEach((factionId) => defaultStarterIds(factionId).forEach((id) => { unlocked[id] = true; }));
    Object.assign(unlocked, state.save.unlocked || {});

    state.save = {
      wins: state.save.wins || 0,
      losses: state.save.losses || 0,
      gems: state.save.gems ?? 420,
      selectedFaction: state.save.selectedFaction || 'dwarves',
      unlocked,
      lastVersion: VERSION.number,
      lastSummon: state.save.lastSummon || [],
      decks: state.save.decks || {},
      campaign: state.save.campaign || defaultCampaignState()
    };

    Object.keys(FACTIONS).forEach((factionId) => {
      if (!state.save.decks[factionId]) {
        state.save.decks[factionId] = buildDefaultDeckConfig(factionId);
      }
    });

    state.deckbuilderFaction = state.save.selectedFaction;
    saveState();
  }

  function defaultCampaignState() {
    return {
      act: 1,
      currentNode: 0,
      completedRuns: 0,
      crownFragments: 0,
      lastClearedNode: null
    };
  }

  function defaultStarterIds(factionId) {
    return Object.values(CARD_LIBRARY)
      .filter((cardData) => cardData.faction === factionId && cardData.rarity === 'starter')
      .map((cardData) => cardData.id);
  }

  function buildDefaultDeckConfig(factionId) {
    const counts = {};
    const factionCards = getFactionCards(factionId);
    factionCards.forEach((cardData) => {
      if (!state.save?.unlocked?.[cardData.id]) return;
      if (cardData.rarity === 'starter') counts[cardData.id] = cardData.type === 'spell' ? 2 : 2;
      if (cardData.rarity === 'rare') counts[cardData.id] = 0;
    });
    trimDeckConfig(factionId, counts);
    return counts;
  }

  function trimDeckConfig(factionId, counts) {
    const factionCards = getFactionCards(factionId).filter((cardData) => state.save.unlocked[cardData.id]);
    let total = Object.values(counts).reduce((sum, value) => sum + value, 0);
    if (total < DECK_TARGET) {
      const fillers = factionCards.filter((cardData) => cardData.rarity === 'starter').sort((a, b) => a.cost - b.cost);
      let cursor = 0;
      while (total < DECK_TARGET && fillers.length) {
        const cardData = fillers[cursor % fillers.length];
        const max = maxCopies(cardData);
        const current = counts[cardData.id] || 0;
        if (current < max) {
          counts[cardData.id] = current + 1;
          total += 1;
        }
        cursor += 1;
        if (cursor > 100) break;
      }
    }
    if (total > DECK_TARGET) {
      const removable = factionCards.slice().sort((a, b) => b.cost - a.cost || (b.rarity === 'rare') - (a.rarity === 'rare'));
      removable.forEach((cardData) => {
        while (total > DECK_TARGET && (counts[cardData.id] || 0) > 0) {
          counts[cardData.id] -= 1;
          total -= 1;
        }
      });
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.save));
  }

  function getFactionCards(factionId) {
    return Object.values(CARD_LIBRARY)
      .filter((cardData) => cardData.faction === factionId)
      .sort((a, b) => a.cost - b.cost || a.name.localeCompare(b.name));
  }

  function getDeckConfig(factionId) {
    return state.save.decks[factionId] || (state.save.decks[factionId] = buildDefaultDeckConfig(factionId));
  }

  function buildDeckFromConfig(factionId) {
    const config = getDeckConfig(factionId);
    const deck = [];
    getFactionCards(factionId).forEach((cardData) => {
      const copies = config[cardData.id] || 0;
      for (let i = 0; i < copies; i += 1) deck.push(cardData.id);
    });
    return deck;
  }

  function maxCopies(cardData) {
    return cardData.rarity === 'rare' ? 1 : 2;
  }

  function totalDeckCards(factionId) {
    return Object.values(getDeckConfig(factionId)).reduce((sum, value) => sum + value, 0);
  }

  function deckReady(factionId) {
    const total = totalDeckCards(factionId);
    return total >= DECK_MIN && total <= DECK_MAX;
  }

  function manaCurve(factionId) {
    const curve = { 1: 0, 2: 0, 3: 0, 4: 0, '5+': 0 };
    buildDeckFromConfig(factionId).forEach((id) => {
      const cost = CARD_LIBRARY[id].cost;
      if (cost >= 5) curve['5+'] += 1;
      else curve[cost] += 1;
    });
    return curve;
  }

  function currentCampaignNode() {
    return CAMPAIGN_TEMPLATE[state.save.campaign.currentNode] || null;
  }

  function handleClick(event) {
    const target = event.target.closest('[data-action], [data-hand-index], [data-slot-side], [data-unit-id], [data-hero-side], [data-faction], [data-card-id], [data-deck-faction]');
    if (!target) return;
    const action = target.dataset.action;

    if (target.dataset.faction && !action) return selectFaction(target.dataset.faction);
    if (target.dataset.deckFaction) return switchDeckbuilderFaction(target.dataset.deckFaction);

    if (state.enemyActing && !['go-home'].includes(action)) return;

    if (action === 'open-home') return openScreen('home');
    if (action === 'open-campaign') return openScreen('campaign');
    if (action === 'open-summon') return openScreen('summon');
    if (action === 'open-collection') return openScreen('collection');
    if (action === 'open-deckbuilder') return openScreen('deckbuilder');
    if (action === 'start-campaign') return startCampaignBattle();
    if (action === 'start-skirmish') return startSkirmish();
    if (action === 'end-turn') return endPlayerTurn();
    if (action === 'restart-match') return startCampaignBattle();
    if (action === 'hero-power') return useHeroPower();
    if (action === 'confirm-mulligan') return confirmMulligan();
    if (action === 'summon-pack') return summonPack();
    if (action === 'go-home') return goHome();
    if (action === 'deck-add') return adjustDeckCard(target.dataset.cardId, 1);
    if (action === 'deck-remove') return adjustDeckCard(target.dataset.cardId, -1);
    if (action === 'deck-reset') return resetDeck(state.deckbuilderFaction);

    if (target.dataset.handIndex !== undefined) return onHandCardClick(Number(target.dataset.handIndex));
    if (target.dataset.slotSide) return onBoardSlotClick(target.dataset.slotSide, Number(target.dataset.slotIndex));
    if (target.dataset.unitId) return onUnitClick(target.dataset.unitId);
    if (target.dataset.heroSide) return onHeroClick(target.dataset.heroSide);
  }

  function handleDragStart(event) {
    const cardEl = event.target.closest('[data-hand-index]');
    if (!cardEl || state.screen !== 'match' || state.match?.activeSide !== 'player') return;
    const index = Number(cardEl.dataset.handIndex);
    const cardData = getPlayerCard(index);
    if (!cardData || cardData.type !== 'unit' || state.match.player.mana < cardData.cost) {
      event.preventDefault();
      return;
    }
    state.draggingHandIndex = index;
    state.selectedHandIndex = index;
    state.message = `Glisse ${cardData.name} sur un slot libre.`;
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
    const cardData = getPlayerCard(handIndex);
    state.draggingHandIndex = null;
    if (cardData?.type === 'unit') summonUnit(handIndex, Number(slot.dataset.slotIndex));
  }

  function openScreen(screen) {
    state.screen = screen;
    if (screen === 'deckbuilder') state.deckbuilderFaction = state.save.selectedFaction;
    state.message = {
      home: 'Le domaine est calme. Profites-en pour préparer la suite.',
      campaign: 'La route vers la couronne commence ici.',
      summon: 'Les gemmes servent à appeler de nouvelles cartes.',
      collection: 'Chaque carte débloquée nourrit tes options.',
      deckbuilder: 'Tu construis enfin un vrai deck, pas juste un tas de cartes.'
    }[screen] || state.message;
    render();
  }

  function selectFaction(factionId) {
    if (!FACTIONS[factionId]) return;
    state.save.selectedFaction = factionId;
    state.deckbuilderFaction = factionId;
    saveState();
    state.message = `${FACTIONS[factionId].name} sélectionnée.`;
    render();
  }

  function switchDeckbuilderFaction(factionId) {
    if (!FACTIONS[factionId]) return;
    state.deckbuilderFaction = factionId;
    state.message = `Deckbuilder sur ${FACTIONS[factionId].name}.`;
    render();
  }

  function adjustDeckCard(cardId, delta) {
    const factionId = state.deckbuilderFaction;
    const cardData = CARD_LIBRARY[cardId];
    if (!cardData || cardData.faction !== factionId || !state.save.unlocked[cardId]) return;
    const config = getDeckConfig(factionId);
    const current = config[cardId] || 0;
    const next = Math.max(0, Math.min(maxCopies(cardData), current + delta));
    if (next === current) return;

    const total = totalDeckCards(factionId) - current + next;
    if (total > DECK_MAX) {
      state.message = `Deck plein. Max ${DECK_MAX} cartes.`;
      return render();
    }

    config[cardId] = next;
    if (total < DECK_MIN) {
      state.message = `Deck en construction : ${total}/${DECK_TARGET}.`;
    } else {
      state.message = `Deck ${FACTIONS[factionId].short} mis à jour : ${total} cartes.`;
    }
    saveState();
    render();
  }

  function resetDeck(factionId) {
    state.save.decks[factionId] = buildDefaultDeckConfig(factionId);
    saveState();
    state.message = `Deck ${FACTIONS[factionId].short} réinitialisé.`;
    render();
  }

  function goHome() {
    state.screen = 'home';
    state.match = null;
    state.enemyActing = false;
    state.lastAction = null;
    state.message = 'Retour au domaine. On ajuste, puis on repart.';
    render();
  }

  function startSkirmish() {
    if (!deckReady(state.save.selectedFaction)) {
      state.message = 'Ton deck n’est pas prêt. Va voir le deckbuilder.';
      return render();
    }
    state.match = createMatch({
      mode: 'skirmish',
      enemyFactionId: randomEnemyFaction(state.save.selectedFaction),
      reward: 100,
      encounterName: 'Escarmouche libre',
      encounterText: 'Un duel hors campagne pour tester ton deck.'
    });
    enterMulligan();
  }

  function startCampaignBattle() {
    if (!deckReady(state.save.selectedFaction)) {
      state.message = 'Ton deck n’est pas prêt. Passe par le deckbuilder avant la campagne.';
      return render();
    }
    const node = currentCampaignNode();
    if (!node) {
      state.message = 'Acte terminé. La prochaine suite attend encore d’être écrite.';
      return render();
    }
    state.match = createMatch({
      mode: 'campaign',
      enemyFactionId: node.enemyFaction,
      reward: node.reward,
      encounterName: node.name,
      encounterText: node.text,
      enemyHpBonus: node.enemyHpBonus || 0,
      enemyBonusDraw: node.id === 'sun-court' ? 1 : 0,
      enemyBonusManaAtStart: node.id === 'border-raiders' ? 1 : 0,
      campaignNodeId: node.id
    });
    enterMulligan();
  }

  function enterMulligan() {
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

  function createMatch(options) {
    const playerFaction = FACTIONS[state.save.selectedFaction];
    const enemyFaction = FACTIONS[options.enemyFactionId];
    const player = createHero('player', playerFaction.hero, playerFaction.id, buildDeckFromConfig(playerFaction.id));
    const enemy = createHero('enemy', enemyFaction.hero, enemyFaction.id, buildEnemyDeck(enemyFaction.id));

    if (options.enemyHpBonus) {
      enemy.hp += options.enemyHpBonus;
      enemy.maxHp += options.enemyHpBonus;
    }

    drawCards(player, 4);
    drawCards(enemy, 4 + (options.enemyBonusDraw || 0));

    return {
      turn: 1,
      activeSide: 'player',
      player,
      enemy,
      over: false,
      winner: null,
      reward: options.reward,
      mode: options.mode,
      encounterName: options.encounterName,
      encounterText: options.encounterText,
      campaignNodeId: options.campaignNodeId || null,
      enemyBonusManaAtStart: options.enemyBonusManaAtStart || 0,
      log: [`${options.encounterName} — ${options.encounterText}`]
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
      deck: shuffle(deck.slice()),
      hand: [],
      discard: [],
      board: Array.from({ length: BOARD_SIZE }, () => null)
    };
  }

  function buildEnemyDeck(factionId) {
    const cards = getFactionCards(factionId);
    const deck = [];
    cards.forEach((cardData) => {
      const copies = cardData.rarity === 'rare' ? 1 : 2;
      for (let i = 0; i < copies; i += 1) deck.push(cardData.id);
    });
    return deck;
  }

  function randomEnemyFaction(exclude) {
    const pool = Object.keys(FACTIONS).filter((id) => id !== exclude);
    return pool[Math.floor(Math.random() * pool.length)] || 'ourakan';
  }

  function summonPack() {
    if (state.save.gems < SUMMON_COST) {
      state.message = 'Pas assez de gemmes. Va gagner une bataille.';
      return render();
    }

    const locked = Object.values(CARD_LIBRARY).filter((cardData) => !state.save.unlocked[cardData.id]);
    if (!locked.length) {
      state.message = 'Collection complète. Tu as déjà pillé la cave.';
      return render();
    }

    state.save.gems -= SUMMON_COST;
    const result = [];
    const pool = locked.slice();
    while (result.length < Math.min(3, pool.length)) {
      const weighted = [];
      pool.forEach((cardData) => {
        const weight = cardData.faction === state.save.selectedFaction ? 3 : 1;
        for (let i = 0; i < weight; i += 1) weighted.push(cardData);
      });
      const picked = weighted[Math.floor(Math.random() * weighted.length)];
      result.push(picked.id);
      state.save.unlocked[picked.id] = true;
      if ((getDeckConfig(picked.faction)[picked.id] || 0) === 0) {
        const currentTotal = totalDeckCards(picked.faction);
        if (currentTotal < DECK_TARGET) getDeckConfig(picked.faction)[picked.id] = 1;
      }
      const index = pool.findIndex((cardData) => cardData.id === picked.id);
      if (index !== -1) pool.splice(index, 1);
    }

    state.save.lastSummon = result;
    state.summonResult = result;
    saveState();
    state.message = `${result.length} carte(s) ont rejoint ta collection.`;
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
    const cardData = getPlayerCard(index);
    if (!cardData) return;
    if (match.player.mana < cardData.cost) {
      state.message = 'Pas assez de mana.';
      return render();
    }
    if (cardData.type === 'unit') {
      state.selectedHandIndex = state.selectedHandIndex === index ? null : index;
      state.selectedAttackerId = null;
      state.message = `Choisis un slot libre pour ${cardData.name}.`;
      return render();
    }
    state.selectedHandIndex = index;
    state.selectedAttackerId = null;
    return autoOrTargetedSpell(cardData);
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
    appendLog(`Adversaire : ${enemyRedraw} carte(s) remplacée(s).`);
    render();
  }

  function autoOrTargetedSpell(cardData) {
    const targetNeeded = ['damage', 'buff', 'heavyShot', 'buffDraw', 'attackBuffHeroHeal'].includes(cardData.effect);
    if (targetNeeded) {
      state.message = `Choisis une cible pour ${cardData.name}.`;
      return render();
    }
    castSpell(cardData, null);
  }

  function onBoardSlotClick(side, slotIndex) {
    if (!state.match || state.match.over || state.match.activeSide !== 'player') return;
    if (side === 'player' && state.selectedHandIndex != null) {
      const cardData = getPlayerCard(state.selectedHandIndex);
      if (cardData?.type === 'unit') return summonUnit(state.selectedHandIndex, slotIndex);
    }
  }

  function onUnitClick(unitId) {
    const match = state.match;
    if (!match || match.over) return;

    const playerUnit = findUnit(match.player, unitId);
    const enemyUnit = findUnit(match.enemy, unitId);

    if (state.selectedHandIndex != null) {
      const cardData = getPlayerCard(state.selectedHandIndex);
      if (cardData?.type === 'spell') {
        const target = playerUnit ? { kind: 'unit', side: 'player', slot: playerUnit.slot } : enemyUnit ? { kind: 'unit', side: 'enemy', slot: enemyUnit.slot } : null;
        if (target) return castSpell(cardData, target);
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
      const cardData = getPlayerCard(state.selectedHandIndex);
      if (cardData?.type === 'spell' && (cardData.effect === 'damage' || cardData.effect === 'heavyShot')) {
        return castSpell(cardData, { kind: 'hero', side });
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
    const cardData = CARD_LIBRARY[cardId];
    if (!cardData || cardData.type !== 'unit' || hero.mana < cardData.cost) return;

    hero.mana -= cardData.cost;
    hero.hand.splice(handIndex, 1);
    hero.board[slotIndex] = createUnitFromCard(cardData, 'player');
    const unit = hero.board[slotIndex];
    unit.canAttack = Boolean(cardData.canAttackUnitsOnSummon || cardData.charge);
    unit.sleeping = !(cardData.canAttackUnitsOnSummon || cardData.charge);
    unit.canHitHero = Boolean(cardData.charge);
    unit.justSummoned = true;

    appendLog(`${hero.name} invoque ${cardData.name}.`);
    setAction('summon', { side: 'player', slot: slotIndex, cardId: cardData.id });
    resolveBattlecry(hero, cardData);
    clearSelections();
    cleanupBoards();
    checkGameOver();
    render();
  }

  function resolveBattlecry(hero, cardData) {
    if (cardData.battlecryHealHero) hero.hp = Math.min(hero.maxHp, hero.hp + cardData.battlecryHealHero);
    if (cardData.battlecryDraw) drawCards(hero, cardData.battlecryDraw);
    if (cardData.battlecryBuffLowest) {
      const unit = lowestAttackUnit(hero);
      if (unit) {
        unit.attack += cardData.battlecryBuffLowest.attack;
        unit.health += cardData.battlecryBuffLowest.health;
        unit.maxHealth += cardData.battlecryBuffLowest.health;
      }
    }
    if (cardData.battlecryBuffAny) {
      const unit = firstOtherUnit(hero);
      if (unit) {
        unit.attack += cardData.battlecryBuffAny.attack;
        unit.health += cardData.battlecryBuffAny.health;
        unit.maxHealth += cardData.battlecryBuffAny.health;
      }
    }
  }

  function castSpell(cardData, target) {
    const hero = state.match.player;
    const handIndex = state.selectedHandIndex;
    if (handIndex == null || hero.mana < cardData.cost) return;

    if ((cardData.effect === 'damage' || cardData.effect === 'heavyShot') && !target) return;
    if (['buff', 'buffDraw', 'attackBuffHeroHeal'].includes(cardData.effect) && (!target || target.side !== 'player' || target.kind !== 'unit')) {
      state.message = 'Ce sort demande une unité alliée.';
      return render();
    }

    hero.mana -= cardData.cost;
    hero.hand.splice(handIndex, 1);
    hero.discard.push(cardData.id);
    resolveSpell(cardData, target, 'player');
    clearSelections();
    cleanupBoards();
    checkGameOver();
    render();
  }

  function resolveSpell(cardData, target, casterSide) {
    const caster = getSide(casterSide);
    const opponent = getSide(casterSide === 'player' ? 'enemy' : 'player');

    if (cardData.effect === 'heal') {
      caster.hp = Math.min(caster.maxHp, caster.hp + 4);
      const ally = firstDamagedUnit(caster);
      if (ally) ally.health = Math.min(ally.maxHealth, ally.health + 2);
      appendLog(`${cardData.name} stabilise ${casterSide === 'player' ? 'ton camp' : 'le camp ennemi'}.`);
      setAction('spell', { side: casterSide, cardId: cardData.id, targetSide: casterSide });
    }

    if (cardData.effect === 'healDraw') {
      caster.hp = Math.min(caster.maxHp, caster.hp + 2);
      drawCards(caster, 1);
      appendLog(`${cardData.name} donne un second souffle.`);
      setAction('spell', { side: casterSide, cardId: cardData.id, targetSide: casterSide });
    }

    if (cardData.effect === 'healDrawLite') {
      caster.hp = Math.min(caster.maxHp, caster.hp + 1);
      drawCards(caster, 1);
      appendLog(`${cardData.name} éclaire ta main.`);
      setAction('spell', { side: casterSide, cardId: cardData.id, targetSide: casterSide });
    }

    if (cardData.effect === 'damage') {
      dealSpellDamage(target, cardData.amount);
      appendLog(`${cardData.name} frappe pour ${cardData.amount}.`);
      setAction('spell', { side: casterSide, cardId: cardData.id, targetSide: target.side, targetKind: target.kind, targetSlot: target.slot ?? null, amount: cardData.amount });
    }

    if (cardData.effect === 'buff') {
      buffTargetUnit(target, cardData.attackBuff, cardData.healthBuff);
      appendLog(`${cardData.name} renforce ${targetUnitName(target)}.`);
      setAction('buff', { side: casterSide, targetSide: target.side, targetSlot: target.slot, cardId: cardData.id });
    }

    if (cardData.effect === 'buffDraw') {
      buffTargetUnit(target, cardData.attackBuff, cardData.healthBuff);
      drawCards(caster, 1);
      appendLog(`${cardData.name} sublime ${targetUnitName(target)} et remplace la carte.`);
      setAction('buff', { side: casterSide, targetSide: target.side, targetSlot: target.slot, cardId: cardData.id });
    }

    if (cardData.effect === 'attackBuffHeroHeal') {
      buffTargetUnit(target, cardData.attackBuff, 0);
      caster.hp = Math.min(caster.maxHp, caster.hp + (cardData.healHero || 0));
      appendLog(`${cardData.name} pousse l’assaut.`);
      setAction('buff', { side: casterSide, targetSide: target.side, targetSlot: target.slot, cardId: cardData.id });
    }

    if (cardData.effect === 'aoeEnemy') {
      opponent.board.forEach((unit, index) => {
        if (unit) damageUnit(opponent, index, cardData.amount);
      });
      appendLog(`${cardData.name} ratisse toute la ligne adverse.`);
      setAction('aoe', { side: casterSide, targetSide: opponent.side, cardId: cardData.id, amount: cardData.amount });
    }

    if (cardData.effect === 'aoeEnemyHealHero') {
      opponent.board.forEach((unit, index) => {
        if (unit) damageUnit(opponent, index, cardData.amount);
      });
      caster.hp = Math.min(caster.maxHp, caster.hp + (cardData.healHero || 0));
      appendLog(`${cardData.name} nettoie la table et redonne du souffle au héros.`);
      setAction('aoe', { side: casterSide, targetSide: opponent.side, cardId: cardData.id, amount: cardData.amount });
    }
  }

  function buffTargetUnit(target, attack, health) {
    const unit = getSide(target.side).board[target.slot];
    if (!unit) return;
    unit.attack += attack;
    unit.health += health;
    unit.maxHealth += health;
  }

  function targetUnitName(target) {
    const unit = getSide(target.side).board[target.slot];
    return unit ? unit.name : 'la cible';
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
        hero.board[slot].attack += 1;
        hero.board[slot].health += 1;
        hero.board[slot].maxHealth += 1;
        appendLog(`${FACTIONS[factionId].power} renforce ${hero.board[slot].name}.`);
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

    const enemyTaunts = match.enemy.board.filter((unit) => unit && unit.taunt);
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
    if (match.turn === 1 && match.enemyBonusManaAtStart) {
      enemy.mana = Math.min(MAX_MANA, enemy.mana + match.enemyBonusManaAtStart);
      appendLog('Bonus de rencontre : l’ennemi ouvre plus vite.');
    }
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
        resolveEnemySpell(play.card, play.target);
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
        if (target || ['heal', 'aoeEnemy', 'healDraw', 'healDrawLite', 'aoeEnemyHealHero'].includes(item.card.effect)) return { ...item, kind: 'spell', target };
      }
    }
    return null;
  }

  function scoreEnemyPlay(cardData, player) {
    let score = cardData.cost;
    if (cardData.type === 'unit') score += cardData.attack + cardData.health * 0.7 + (cardData.taunt ? 1.8 : 0) + (cardData.charge ? 2.5 : 0);
    if (cardData.effect === 'damage') score += player.hp <= cardData.amount ? 8 : 3;
    if (cardData.effect === 'aoeEnemy' || cardData.effect === 'aoeEnemyHealHero') score += state.match.player.board.filter(Boolean).length * 2;
    if (cardData.effect === 'healDraw' || cardData.effect === 'healDrawLite') score += 3;
    if (cardData.battlecryDraw) score += 2;
    if (cardData.battlecryHealHero && state.match.enemy.hp <= 20) score += 2;
    return score;
  }

  function chooseEnemySpellTarget(cardData) {
    const player = state.match.player;
    const enemy = state.match.enemy;

    if (cardData.effect === 'damage') {
      if (player.hp <= cardData.amount) return { kind: 'hero', side: 'player' };
      const lethalSlot = player.board.findIndex((unit) => unit && unit.health <= cardData.amount);
      if (lethalSlot !== -1) return { kind: 'unit', side: 'player', slot: lethalSlot };
      const targetUnitSlot = player.board.findIndex(Boolean);
      if (targetUnitSlot !== -1) return { kind: 'unit', side: 'player', slot: targetUnitSlot };
      return { kind: 'hero', side: 'player' };
    }

    if (['buff', 'buffDraw', 'attackBuffHeroHeal'].includes(cardData.effect)) {
      const slot = enemy.board.findIndex(Boolean);
      return slot !== -1 ? { kind: 'unit', side: 'enemy', slot } : null;
    }

    return null;
  }

  function resolveEnemySpell(cardData, target) {
    resolveSpell(cardData, target, 'enemy');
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

  function rewardCampaignProgress(match) {
    if (match.mode !== 'campaign') return;
    state.save.campaign.lastClearedNode = match.campaignNodeId;
    state.save.campaign.currentNode += 1;
    if (state.save.campaign.currentNode >= CAMPAIGN_TEMPLATE.length) {
      state.save.campaign.completedRuns += 1;
      state.save.campaign.crownFragments += 1;
      state.save.campaign.currentNode = 0;
      state.save.campaign.act = 2;
      state.save.gems += 80;
      state.message = 'Acte I terminé. Tu prends un fragment de couronne et 80 gemmes bonus.';
    }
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
      state.save.gems += Math.floor(match.reward * 0.5);
      saveState();
      state.screen = 'end';
      state.enemyActing = false;
      state.message = 'Double KO. Tu perds le duel, mais tu sauves quelques gemmes.';
      return true;
    }
    if (match.enemy.hp <= 0) {
      match.enemy.hp = 0;
      match.over = true;
      match.winner = 'player';
      state.save.wins += 1;
      state.save.gems += match.reward;
      rewardCampaignProgress(match);
      saveState();
      state.screen = 'end';
      state.enemyActing = false;
      if (match.mode !== 'campaign') state.message = 'Victoire. Le deck a fait le sale boulot.';
      return true;
    }
    if (match.player.hp <= 0) {
      match.player.hp = 0;
      match.over = true;
      match.winner = 'enemy';
      state.save.losses += 1;
      state.save.gems += Math.floor(match.reward * 0.5);
      saveState();
      state.screen = 'end';
      state.enemyActing = false;
      state.message = 'Défaite. Va refaire le deck ou la collection, il y a du taf.';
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

  function lowestAttackUnit(hero) {
    return hero.board.filter(Boolean).sort((a, b) => a.attack - b.attack)[0] || null;
  }

  function firstOtherUnit(hero) {
    return hero.board.find(Boolean) || null;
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
    state.match.log = state.match.log.slice(-18);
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
    return getFactionCards(factionId).filter((cardData) => state.save.unlocked[cardData.id]).length;
  }

  function factionMeta(factionId) {
    return FACTIONS[factionId] || FACTIONS.dwarves;
  }

  function rarityLabel(cardData) {
    return cardData.rarity === 'rare' ? 'Relique' : 'Base';
  }

  function actionSpotlight() {
    const action = state.lastAction;
    if (!action) return 'Aucune action marquante pour le moment.';
    const cardName = action.cardId && CARD_LIBRARY[action.cardId] ? CARD_LIBRARY[action.cardId].name : action.cardId === 'hero-power' ? 'Pouvoir de héros' : 'Action';
    const actor = action.side === 'player' ? 'Toi' : 'Ennemi';
    if (action.type === 'summon') return `${actor} invoque ${cardName}.`;
    if (action.type === 'attack') return `${actor} frappe pour ${action.amount ?? '?'} dégâts.`;
    if (action.type === 'buff') return `${actor} active ${cardName}.`;
    if (action.type === 'spell') return `${actor} lance ${cardName}.`;
    if (action.type === 'aoe') return `${actor} arrose toute la table avec ${cardName}.`;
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
    if (['buff', 'buffDraw', 'attackBuffHeroHeal'].includes(cardData.effect)) return side === 'player' && kind === 'unit';
    if (cardData.effect === 'damage') return side === 'enemy';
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
      return ['buff', 'buffDraw', 'attackBuffHeroHeal'].includes(cardData.effect) ? 'friendly-target' : 'targetable';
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
    if (cardData?.type === 'spell' && cardData.effect === 'damage' && side === 'enemy') return 'targetable';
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
        ${renderNav()}
        ${state.screen === 'home' ? renderHome() : ''}
        ${state.screen === 'campaign' ? renderCampaign() : ''}
        ${state.screen === 'summon' ? renderSummon() : ''}
        ${state.screen === 'collection' ? renderCollection() : ''}
        ${state.screen === 'deckbuilder' ? renderDeckbuilder() : ''}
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
          <div class="stat-pill">Fragments <strong>${state.save.campaign.crownFragments}</strong></div>
        </div>
      </header>
    `;
  }

  function renderNav() {
    return `
      <div class="nav-row">
        <button class="secondary" data-action="open-home">Domaine</button>
        <button class="secondary" data-action="open-campaign">Campagne</button>
        <button class="secondary" data-action="open-deckbuilder">Deckbuilder</button>
        <button class="secondary" data-action="open-summon">Invocation</button>
        <button class="secondary" data-action="open-collection">Collection</button>
        <button class="primary" data-action="start-skirmish">Escarmouche</button>
      </div>
    `;
  }

  function renderHome() {
    const faction = factionMeta(state.save.selectedFaction);
    return `
      <section class="start-grid">
        <div class="panel hero-panel ${faction.colorClass}">
          <h1>${GAME_NAME} devient enfin un vrai jeu de cartes.</h1>
          <p>Les cartes ont des rôles plus nets, le deckbuilder permet de choisir ce que tu joues, et la campagne commence à poser une vraie boucle : préparer, combattre, gagner, invoquer, recommencer.</p>
          <div class="version-box">
            <strong>Maison active</strong>
            <p>${faction.name} — ${faction.campaign}</p>
            <small>${faction.power} : ${faction.powerText}</small>
          </div>
          <div class="nav-row compact">
            <button class="primary" data-action="open-campaign">Voir la campagne</button>
            <button class="secondary" data-action="open-deckbuilder">Construire le deck</button>
          </div>
        </div>
        <div class="panel">
          <h2>Patch notes</h2>
          <ul>${VERSION.notes.map((note) => `<li>${note}</li>`).join('')}</ul>
        </div>
        <div class="panel">
          <h2>Choix de faction</h2>
          <div class="faction-select-grid">
            ${Object.values(FACTIONS).map((factionData) => renderFactionChoice(factionData)).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function renderCampaign() {
    const node = currentCampaignNode();
    const faction = factionMeta(state.save.selectedFaction);
    return `
      <section class="campaign-grid">
        <div class="panel hero-panel ${faction.colorClass}">
          <h1>Campagne — Acte ${state.save.campaign.act}</h1>
          <p>Le début de campagne est posé comme une route en 3 batailles. Ce n’est pas encore un mode gigantesque, mais la colonne vertébrale est là.</p>
          <div class="version-box">
            <strong>Progression actuelle</strong>
            <p>${node ? `Prochaine bataille : ${node.name}` : 'Route terminée pour l’instant.'}</p>
            <small>Fragments de couronne : ${state.save.campaign.crownFragments} • runs terminées : ${state.save.campaign.completedRuns}</small>
          </div>
          <button class="primary" data-action="start-campaign" ${!node ? 'disabled' : ''}>Lancer la prochaine bataille</button>
        </div>
        <div class="panel campaign-road-panel">
          <h2>Route du moment</h2>
          <div class="campaign-road">
            ${CAMPAIGN_TEMPLATE.map((entry, index) => renderCampaignNode(entry, index)).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function renderCampaignNode(entry, index) {
    const current = state.save.campaign.currentNode === index;
    const cleared = state.save.campaign.currentNode > index || (state.save.campaign.completedRuns > 0 && state.save.campaign.currentNode === 0);
    return `
      <div class="campaign-node ${current ? 'current' : ''} ${cleared ? 'cleared' : ''} ${factionMeta(entry.enemyFaction).colorClass}">
        <div class="campaign-node-top">
          <strong>${index + 1}. ${entry.name}</strong>
          <span>${entry.reward} gemmes</span>
        </div>
        <p>${entry.text}</p>
        <small>${entry.modifier}</small>
      </div>
    `;
  }

  function renderFactionChoice(factionData) {
    const selected = state.save.selectedFaction === factionData.id ? 'selected' : '';
    const total = totalUnlocked(factionData.id);
    return `
      <button class="faction-choice ${factionData.colorClass} ${selected}" data-faction="${factionData.id}">
        <div class="faction-choice-top"><span>${factionData.icon}</span><strong>${factionData.short}</strong></div>
        <p>${factionData.campaign}</p>
        <small>${total}/${getFactionCards(factionData.id).length} cartes débloquées</small>
      </button>
    `;
  }

  function renderSummon() {
    const cards = state.summonResult.length ? state.summonResult : state.save.lastSummon;
    const faction = factionMeta(state.save.selectedFaction);
    return `
      <section class="summon-grid">
        <div class="panel hero-panel ${faction.colorClass}">
          <h1>Rituel d’invocation</h1>
          <p>Tu dépenses des gemmes pour enrichir ta collection. Les cartes de la faction active sont favorisées, histoire d’éviter le gacha complètement alcoolisé.</p>
          <div class="version-box">
            <strong>Coût</strong>
            <p>${SUMMON_COST} gemmes pour révéler jusqu’à 3 cartes.</p>
            <small>Maison favorisée : ${faction.name}</small>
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
      <section class="collection-grid">
        ${Object.values(FACTIONS).map((factionData) => `
          <div class="panel collection-panel ${factionData.colorClass}">
            <div class="collection-header-line">
              <div>
                <h2>${factionData.icon} ${factionData.name}</h2>
                <p>${factionData.campaign}</p>
              </div>
              <div class="collection-progress">${totalUnlocked(factionData.id)}/${getFactionCards(factionData.id).length}</div>
            </div>
            <div class="card-catalog">${getFactionCards(factionData.id).map((cardData) => renderCollectionCard(cardData, state.save.unlocked[cardData.id])).join('')}</div>
          </div>
        `).join('')}
      </section>
    `;
  }

  function renderCollectionCard(cardData, unlocked) {
    return `
      <div class="catalog-card ${factionMeta(cardData.faction).colorClass} ${unlocked ? '' : 'locked'}">
        ${renderCardFace(cardData, { locked: !unlocked })}
      </div>
    `;
  }

  function renderDeckbuilder() {
    const factionId = state.deckbuilderFaction || state.save.selectedFaction;
    const faction = factionMeta(factionId);
    const config = getDeckConfig(factionId);
    const curve = manaCurve(factionId);
    const total = totalDeckCards(factionId);
    const deckCards = buildDeckFromConfig(factionId).map((id) => CARD_LIBRARY[id]);
    return `
      <section class="deckbuilder-grid">
        <div class="panel hero-panel ${faction.colorClass}">
          <h1>Deckbuilder</h1>
          <p>Tu peux maintenant monter un vrai deck par faction. Les relics sont limitées à 1 copie, les cartes de base à 2.</p>
          <div class="deck-tabs">
            ${Object.values(FACTIONS).map((factionData) => `<button class="secondary ${factionId === factionData.id ? 'active-tab' : ''}" data-deck-faction="${factionData.id}">${factionData.short}</button>`).join('')}
          </div>
          <div class="version-box">
            <strong>${faction.name}</strong>
            <p>${total} cartes dans le deck — cible ${DECK_TARGET} • min ${DECK_MIN} / max ${DECK_MAX}</p>
            <small>${deckReady(factionId) ? 'Deck jouable.' : 'Deck non jouable pour le moment.'}</small>
          </div>
          <div class="curve-box">
            <strong>Courbe de mana</strong>
            <div class="curve-row">
              <span>1: ${curve[1]}</span>
              <span>2: ${curve[2]}</span>
              <span>3: ${curve[3]}</span>
              <span>4: ${curve[4]}</span>
              <span>5+: ${curve['5+']}</span>
            </div>
          </div>
          <div class="nav-row compact">
            <button class="secondary" data-action="deck-reset">Réinitialiser</button>
            <button class="primary" data-action="start-campaign" ${!deckReady(factionId) ? 'disabled' : ''}>Lancer la campagne avec ce deck</button>
          </div>
        </div>
        <div class="panel deck-panel ${faction.colorClass}">
          <h2>Deck actuel</h2>
          <div class="deck-list">${deckCards.length ? renderDeckList(deckCards) : '<p class="empty-copy">Aucune carte dans ce deck. Là, c’est vraiment chaud.</p>'}</div>
        </div>
        <div class="panel collection-panel ${faction.colorClass}">
          <h2>Collection jouable</h2>
          <div class="deck-card-grid">
            ${getFactionCards(factionId).map((cardData) => renderDeckbuilderCard(cardData, config[cardData.id] || 0, state.save.unlocked[cardData.id])).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function renderDeckList(cards) {
    const grouped = {};
    cards.forEach((cardData) => { grouped[cardData.id] = (grouped[cardData.id] || 0) + 1; });
    return Object.entries(grouped)
      .map(([id, count]) => {
        const cardData = CARD_LIBRARY[id];
        return `<div class="deck-row"><span>${cardData.cost} · ${cardData.name}</span><strong>x${count}</strong></div>`;
      })
      .join('');
  }

  function renderDeckbuilderCard(cardData, count, unlocked) {
    const faction = factionMeta(cardData.faction);
    const max = maxCopies(cardData);
    return `
      <div class="deck-card-shell ${faction.colorClass} ${unlocked ? '' : 'locked'}">
        ${renderCardFace(cardData, { locked: !unlocked })}
        <div class="deck-controls">
          <button class="secondary tiny" data-action="deck-remove" data-card-id="${cardData.id}" ${!unlocked || count <= 0 ? 'disabled' : ''}>-</button>
          <span>${count}/${max}</span>
          <button class="secondary tiny" data-action="deck-add" data-card-id="${cardData.id}" ${!unlocked || count >= max || totalDeckCards(cardData.faction) >= DECK_MAX ? 'disabled' : ''}>+</button>
        </div>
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
          <h1>${state.match.encounterName}</h1>
          <p>${state.match.encounterText}</p>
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
          <h2>${state.match.encounterName}</h2>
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
              <div class="hint-chip">Mode : <strong>${state.match.mode === 'campaign' ? 'Campagne' : 'Escarmouche'}</strong></div>
              <div class="hint-chip">Récompense : <strong>${state.match.reward} gemmes</strong></div>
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
      'board-slot', 'filled', faction.colorClass,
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
        ${renderCardFace(cardData, { locked: false })}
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
    const campaignNode = currentCampaignNode();
    return `
      <section class="end-grid">
        <div class="panel hero-panel ${factionMeta(state.save.selectedFaction).colorClass}">
          <h1>${won ? 'Victoire' : 'Défaite'}</h1>
          <p>${state.message}</p>
          <div class="version-box">
            <strong>Récompense</strong>
            <p>${won ? '+' : '+'}${won ? state.match?.reward || 0 : Math.floor((state.match?.reward || 0) * 0.5)} gemmes</p>
            <small>Total actuel : ${state.save.gems}</small>
          </div>
          <div class="nav-row compact">
            <button class="primary" data-action="start-campaign" ${!campaignNode ? 'disabled' : ''}>Suite de campagne</button>
            <button class="secondary" data-action="open-summon">Dépenser les gemmes</button>
            <button class="secondary" data-action="open-deckbuilder">Retoucher le deck</button>
            <button class="secondary" data-action="go-home">Retour au domaine</button>
          </div>
        </div>
        <div class="panel">
          <h2>Bilan</h2>
          <ul>
            <li>Faction jouée : ${factionMeta(state.match.player.faction).name}</li>
            <li>Faction ennemie : ${factionMeta(state.match.enemy.faction).name}</li>
            <li>Mode : ${state.match.mode === 'campaign' ? 'Campagne' : 'Escarmouche'}</li>
            <li>Acte campagne : ${state.save.campaign.act}</li>
            <li>Version : ${VERSION.number}</li>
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
