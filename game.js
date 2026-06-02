(() => {
  const VERSION = {
    number: '1.0.0',
    name: 'First Descent',
    notes: [
      'Prototype deckbuilder complet jouable en web.',
      'Run courte de 3 combats avec boss final.',
      'Instabilité au cœur du système : plus tu pousses, plus ça mord.'
    ]
  };

  const STORAGE_KEY = 'black_vault_save';

  const CARD_LIBRARY = {
    strike: { id: 'strike', name: 'Pulse Strike', type: 'attack', cost: 1, rarity: 'starter', text: 'Inflige 6 dégâts.', effect: { damage: 6 } },
    guard: { id: 'guard', name: 'Aegis Plate', type: 'skill', cost: 1, rarity: 'starter', text: 'Gagne 5 Block.', effect: { block: 5 } },
    overclock: { id: 'overclock', name: 'Overclock', type: 'skill', cost: 0, rarity: 'starter', text: 'Gagne 1 énergie. Ajoute 2 Instabilité.', effect: { energy: 1, instability: 2 } },
    vent: { id: 'vent', name: 'Coolant Vent', type: 'skill', cost: 1, rarity: 'starter', text: 'Réduit l’Instabilité de 3. Pioche 1 carte.', effect: { instability: -3, draw: 1 } },
    burst: { id: 'burst', name: 'Rail Burst', type: 'attack', cost: 2, rarity: 'starter', text: 'Inflige 11 dégâts. Ajoute 1 Instabilité.', effect: { damage: 11, instability: 1 } },
    patch: { id: 'patch', name: 'Patch Routine', type: 'skill', cost: 1, rarity: 'starter', text: 'Soigne 4 PV.', effect: { heal: 4 } },

    shard: { id: 'shard', name: 'Prism Shard', type: 'attack', cost: 1, rarity: 'common', text: 'Inflige 8 dégâts.', effect: { damage: 8 } },
    barrier: { id: 'barrier', name: 'Barrier Weave', type: 'skill', cost: 1, rarity: 'common', text: 'Gagne 8 Block.', effect: { block: 8 } },
    reroute: { id: 'reroute', name: 'Reroute', type: 'skill', cost: 0, rarity: 'common', text: 'Pioche 2 cartes, défausse-en 1 au hasard.', effect: { draw: 2, randomDiscard: 1 } },
    static: { id: 'static', name: 'Static Lash', type: 'attack', cost: 1, rarity: 'common', text: 'Inflige 5 dégâts. Faiblesse 1.', effect: { damage: 5, weak: 1 } },
    harden: { id: 'harden', name: 'Hull Seal', type: 'skill', cost: 1, rarity: 'common', text: 'Gagne 4 Block. Si Instabilité ≥ 6, gagne 4 Block de plus.', effect: { block: 4, conditionalBlock: { threshold: 6, amount: 4 } } },

    spike: { id: 'spike', name: 'Quantum Spike', type: 'attack', cost: 1, rarity: 'uncommon', text: 'Inflige 7 dégâts. +7 si la cible est Weak.', effect: { damage: 7, bonusVsWeak: 7 } },
    siphon: { id: 'siphon', name: 'Heat Siphon', type: 'skill', cost: 1, rarity: 'uncommon', text: 'Réduit l’Instabilité de 2 et gagne autant de Block.', effect: { siphonInstability: 2 } },
    glitch: { id: 'glitch', name: 'Glitch Echo', type: 'skill', cost: 1, rarity: 'uncommon', text: 'La prochaine attaque jouée ce tour inflige +6 dégâts.', effect: { nextAttackBonus: 6 } },
    surge: { id: 'surge', name: 'Ion Surge', type: 'attack', cost: 2, rarity: 'uncommon', text: 'Inflige 10 dégâts à tous les ennemis. Ajoute 2 Instabilité.', effect: { aoeDamage: 10, instability: 2 } },
    brace: { id: 'brace', name: 'Brace Protocol', type: 'skill', cost: 1, rarity: 'uncommon', text: 'Gagne 6 Block. Retire Weak et Vulnerable.', effect: { block: 6, cleanse: true } },

    meltdown: { id: 'meltdown', name: 'Meltdown', type: 'attack', cost: 3, rarity: 'rare', text: 'Inflige 22 dégâts. Ajoute 4 Instabilité.', effect: { damage: 22, instability: 4 } },
    freeze: { id: 'freeze', name: 'Zero Kelvin', type: 'skill', cost: 2, rarity: 'rare', text: 'Réduit l’Instabilité de 6. Gagne 10 Block.', effect: { instability: -6, block: 10 } },
    fracture: { id: 'fracture', name: 'Code Fracture', type: 'attack', cost: 2, rarity: 'rare', text: 'Inflige 14 dégâts. La cible devient Vulnerable 2.', effect: { damage: 14, vulnerable: 2 } },
    loop: { id: 'loop', name: 'Time Loop', type: 'power', cost: 2, rarity: 'rare', text: 'Au début de chaque tour, pioche 1 carte supplémentaire.', effect: { power: 'bonusDraw' } },
    purge: { id: 'purge', name: 'System Purge', type: 'skill', cost: 2, rarity: 'rare', text: 'Réduit l’Instabilité à 0. Termine ton tour.', effect: { purgeInstability: true, endTurn: true } }
  };

  const ENCOUNTERS = [
    {
      id: 'entry',
      name: 'Entry Firewall',
      enemies: [
        { id: 'warden', name: 'Sentinel Warden', hp: 34, intents: [
          { type: 'attack', value: 7, label: 'Pulse 7' },
          { type: 'block', value: 6, label: 'Plate +6' },
          { type: 'attack', value: 8, weak: 1, label: 'Jammer 8 + Weak' }
        ] },
        { id: 'mite', name: 'Data Mite', hp: 22, intents: [
          { type: 'attack', value: 5, label: 'Nibble 5' },
          { type: 'buff', strength: 2, label: 'Charge +2' },
          { type: 'attack', value: 6, label: 'Spit 6' }
        ] }
      ]
    },
    {
      id: 'mid',
      name: 'Cooling Rupture',
      enemies: [
        { id: 'watcher', name: 'Glass Watcher', hp: 38, intents: [
          { type: 'attack', value: 10, label: 'Beam 10' },
          { type: 'debuff', vulnerable: 1, label: 'Expose + Vulnerable' },
          { type: 'attack', value: 12, label: 'Crackshot 12' }
        ] },
        { id: 'drone', name: 'Repair Drone', hp: 28, intents: [
          { type: 'block', value: 7, healAlly: 4, label: 'Patch +7 / Heal 4' },
          { type: 'attack', value: 6, label: 'Arc 6' },
          { type: 'buff', strength: 1, blockAll: 4, label: '+1 Force / Team Block 4' }
        ] }
      ]
    },
    {
      id: 'boss',
      name: 'Vault Heart',
      enemies: [
        { id: 'boss', name: 'The Heart of Black Vault', hp: 92, intents: [
          { type: 'attack', value: 14, label: 'Sever 14' },
          { type: 'attack', value: 8, hits: 2, label: 'Twin Lash 8x2' },
          { type: 'buff', strength: 2, blockAll: 8, label: 'Core Overload' },
          { type: 'debuff', vulnerable: 2, weak: 2, label: 'Pulse Collapse' }
        ] }
      ]
    }
  ];

  const REWARD_POOLS = {
    common: ['shard', 'barrier', 'reroute', 'static', 'harden'],
    uncommon: ['spike', 'siphon', 'glitch', 'surge', 'brace'],
    rare: ['meltdown', 'freeze', 'fracture', 'loop', 'purge']
  };

  const state = {
    screen: 'start',
    selectedCardIndex: null,
    selectedTargetId: null,
    save: loadSave(),
    run: null,
    overlay: null,
    uiMessage: ''
  };

  document.addEventListener('DOMContentLoaded', init);

  function init() {
    render();
    document.body.addEventListener('click', onClick);
  }

  function loadSave() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      return {
        bestStage: parsed?.bestStage || 0,
        runsCompleted: parsed?.runsCompleted || 0,
        lastVersion: VERSION.number
      };
    } catch {
      return { bestStage: 0, runsCompleted: 0, lastVersion: VERSION.number };
    }
  }

  function persistSave() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.save));
  }

  function starterDeck() {
    return ['strike','strike','strike','strike','guard','guard','guard','guard','overclock','overclock','vent','vent','burst','burst','patch'];
  }

  function createRun() {
    const deck = starterDeck();
    const run = {
      player: {
        maxHp: 68,
        hp: 68,
        block: 0,
        energy: 3,
        instability: 0,
        strength: 0,
        weak: 0,
        vulnerable: 0,
        powers: { bonusDraw: 0, nextAttackBonus: 0 }
      },
      masterDeck: deck.slice(),
      stageIndex: 0,
      log: ['Connexion au Black Vault.'],
      combat: null,
      rewardChoices: [],
      pendingReward: false,
      gameOver: false,
      victory: false
    };
    startEncounter(run, 0);
    return run;
  }

  function startEncounter(run, stageIndex) {
    const encounter = ENCOUNTERS[stageIndex];
    const drawPile = shuffle(run.masterDeck.slice());
    const combat = {
      encounterId: encounter.id,
      encounterName: encounter.name,
      turn: 1,
      drawPile,
      discardPile: [],
      hand: [],
      exhausted: [],
      enemies: encounter.enemies.map(createEnemy),
      stagedAttackBonus: 0,
      playerBonusDraw: run.player.powers.bonusDraw,
      pendingDiscard: 0,
      lastCardPlayed: null
    };
    run.combat = combat;
    resetPlayerTurnState(run.player, true);
    drawCards(run, 5 + run.player.powers.bonusDraw);
    state.screen = 'combat';
    state.selectedCardIndex = null;
    state.selectedTargetId = null;
    pushLog(run, `${encounter.name} // intrusion active.`);
    updateEnemyIntents(run);
  }

  function createEnemy(def) {
    return {
      id: `${def.id}-${Math.random().toString(36).slice(2, 7)}`,
      templateId: def.id,
      name: def.name,
      maxHp: def.hp,
      hp: def.hp,
      block: 0,
      strength: 0,
      weak: 0,
      vulnerable: 0,
      intents: def.intents,
      intentIndex: 0,
      currentIntent: def.intents[0],
      alive: true
    };
  }

  function updateEnemyIntents(run) {
    const bonus = instabilityDanger(run.player.instability);
    run.combat.enemies.filter((enemy) => enemy.alive).forEach((enemy) => {
      const baseIntent = enemy.intents[enemy.intentIndex % enemy.intents.length];
      enemy.currentIntent = {
        ...baseIntent,
        value: baseIntent.value ? baseIntent.value + bonus.attack : undefined,
        blockAll: baseIntent.blockAll ? baseIntent.blockAll + bonus.block : undefined,
        strength: baseIntent.strength ? baseIntent.strength + bonus.strength : undefined,
        label: renderIntentLabel(baseIntent, bonus)
      };
    });
  }

  function renderIntentLabel(intent, bonus) {
    if (intent.type === 'attack') {
      const hits = intent.hits || 1;
      const total = (intent.value + bonus.attack) * hits;
      return `${intent.label} → ${total}`;
    }
    if (intent.type === 'block') {
      return `${intent.label}`;
    }
    if (intent.type === 'buff') {
      return `${intent.label}`;
    }
    if (intent.type === 'debuff') {
      return `${intent.label}`;
    }
    return intent.label;
  }

  function instabilityDanger(instability) {
    if (instability >= 10) return { attack: 4, block: 4, strength: 2, label: 'CRITICAL' };
    if (instability >= 6) return { attack: 2, block: 2, strength: 1, label: 'HIGH' };
    return { attack: 0, block: 0, strength: 0, label: 'STABLE' };
  }

  function resetPlayerTurnState(player, freshCombat = false) {
    player.energy = 3;
    player.block = freshCombat ? 0 : Math.floor(player.block * 0.25);
    player.powers.nextAttackBonus = 0;
  }

  function drawCards(run, amount) {
    const combat = run.combat;
    for (let i = 0; i < amount; i += 1) {
      if (!combat.drawPile.length) {
        if (!combat.discardPile.length) break;
        combat.drawPile = shuffle(combat.discardPile.splice(0));
      }
      const next = combat.drawPile.shift();
      if (next) combat.hand.push(next);
    }
  }

  function onClick(event) {
    const target = event.target.closest('[data-action], [data-card-index], [data-target], [data-reward-id]');
    if (!target) return;

    const action = target.dataset.action;
    if (action === 'start-run') return startRun();
    if (action === 'end-turn') return endTurn();
    if (action === 'restart-run') return startRun();
    if (action === 'close-overlay') return closeOverlay();
    if (action === 'skip-reward') return skipReward();

    if (target.dataset.cardIndex !== undefined) {
      return selectHandCard(Number(target.dataset.cardIndex));
    }

    if (target.dataset.target) {
      return chooseTarget(target.dataset.target);
    }

    if (target.dataset.rewardId) {
      return claimReward(target.dataset.rewardId);
    }
  }

  function startRun() {
    state.run = createRun();
    state.overlay = null;
    state.uiMessage = 'Première descente engagée.';
    render();
  }

  function selectHandCard(index) {
    const run = state.run;
    if (!run || run.pendingReward || run.gameOver) return;
    const card = getHandCard(index);
    if (!card) return;
    if (run.player.energy < card.cost) {
      state.uiMessage = 'Pas assez d’énergie.';
      return render();
    }
    state.selectedCardIndex = state.selectedCardIndex === index ? null : index;
    const needsTarget = card.effect.damage || card.effect.bonusVsWeak || card.effect.vulnerable || card.effect.weak || card.effect.aoeDamage === undefined && card.type === 'attack';
    state.selectedTargetId = needsTarget ? firstAliveEnemy()?.id || null : null;
    state.uiMessage = needsTarget ? 'Choisis une cible.' : `Carte prête : ${card.name}`;
    render();
  }

  function chooseTarget(enemyId) {
    const run = state.run;
    if (!run || state.selectedCardIndex == null) return;
    state.selectedTargetId = enemyId;
    playSelectedCard();
  }

  function playSelectedCard() {
    const run = state.run;
    const combat = run.combat;
    const cardId = combat.hand[state.selectedCardIndex];
    const card = CARD_LIBRARY[cardId];
    if (!card) return;
    if (run.player.energy < card.cost) {
      state.uiMessage = 'Énergie insuffisante.';
      return render();
    }

    const requiresTarget = card.type === 'attack' && !card.effect.aoeDamage;
    const target = requiresTarget ? getEnemyById(state.selectedTargetId) || firstAliveEnemy() : null;
    if (requiresTarget && !target) {
      state.uiMessage = 'Plus de cible. Bon signe.';
      return render();
    }

    run.player.energy -= card.cost;
    const resolution = resolveCard(card, target) || {};
    combat.lastCardPlayed = card.id;
    const played = combat.hand.splice(state.selectedCardIndex, 1)[0];
    combat.discardPile.push(played);
    state.selectedCardIndex = null;
    state.selectedTargetId = null;

    if (combat.pendingDiscard > 0) randomDiscard(run, combat.pendingDiscard);
    combat.pendingDiscard = 0;

    if (allEnemiesDead()) return handleVictory();
    if (resolution.endTurnNow) return endTurn(true);
    render();
  }

  function resolveCard(card, target) {
    const run = state.run;
    const player = run.player;
    const effect = card.effect;

    if (effect.damage && target) dealDamage(target, modifiedDamage(effect.damage, target));
    if (effect.aoeDamage) run.combat.enemies.filter((enemy) => enemy.alive).forEach((enemy) => dealDamage(enemy, modifiedDamage(effect.aoeDamage, enemy)));
    if (effect.block) gainBlock(player, effect.block);
    if (effect.heal) player.hp = Math.min(player.maxHp, player.hp + effect.heal);
    if (effect.draw) drawCards(run, effect.draw);
    if (effect.energy) player.energy += effect.energy;
    if (effect.instability) changeInstability(effect.instability);
    if (effect.conditionalBlock && player.instability >= effect.conditionalBlock.threshold) gainBlock(player, effect.conditionalBlock.amount);
    if (effect.randomDiscard) run.combat.pendingDiscard += effect.randomDiscard;
    if (effect.weak && target) target.weak += effect.weak;
    if (effect.vulnerable && target) target.vulnerable += effect.vulnerable;
    if (effect.bonusVsWeak && target?.weak > 0) dealDamage(target, effect.bonusVsWeak);
    if (effect.siphonInstability) {
      const drained = Math.min(effect.siphonInstability, player.instability);
      changeInstability(-drained);
      gainBlock(player, drained);
    }
    if (effect.nextAttackBonus) player.powers.nextAttackBonus += effect.nextAttackBonus;
    if (effect.cleanse) {
      player.weak = 0;
      player.vulnerable = 0;
    }
    if (effect.purgeInstability) player.instability = 0;
    if (effect.power === 'bonusDraw') player.powers.bonusDraw += 1;

    pushLog(run, `Tu joues ${card.name}.`);
    if (effect.endTurn) pushLog(run, `${card.name} purge le système. Fin de tour forcée.`);
    updateEnemyIntents(run);
    return { endTurnNow: Boolean(effect.endTurn) };
  }

  function modifiedDamage(base, target) {
    const player = state.run.player;
    let total = base + player.strength + player.powers.nextAttackBonus;
    player.powers.nextAttackBonus = 0;
    if (player.weak > 0) total = Math.floor(total * 0.75);
    if (target?.vulnerable > 0) total = Math.floor(total * 1.5);
    return Math.max(0, total);
  }

  function dealDamage(target, amount) {
    if (!target || !target.alive) return;
    let remaining = amount;
    if (target.block > 0) {
      const absorbed = Math.min(target.block, remaining);
      target.block -= absorbed;
      remaining -= absorbed;
    }
    target.hp -= remaining;
    pushLog(state.run, `${target.name} subit ${amount} dégâts.`);
    if (target.hp <= 0) {
      target.hp = 0;
      target.alive = false;
      pushLog(state.run, `${target.name} s’effondre.`);
    }
  }

  function gainBlock(target, amount) {
    target.block += amount;
    pushLog(state.run, `${target === state.run.player ? 'Tu' : target.name} gagnes ${amount} Block.`);
  }

  function changeInstability(delta) {
    const player = state.run.player;
    player.instability = Math.max(0, Math.min(12, player.instability + delta));
    const danger = instabilityDanger(player.instability);
    if (delta > 0) pushLog(state.run, `Instabilité +${delta} // ${danger.label}`);
    if (delta < 0) pushLog(state.run, `Instabilité ${delta}`);
  }

  function endTurn(forced = false) {
    const run = state.run;
    if (!run || run.pendingReward || run.gameOver) return;
    discardHand(run);
    enemyTurn(run);
    if (run.gameOver || run.pendingReward) return render();
    startNextPlayerTurn(run, forced);
    render();
  }

  function discardHand(run) {
    const combat = run.combat;
    combat.discardPile.push(...combat.hand);
    combat.hand = [];
    state.selectedCardIndex = null;
    state.selectedTargetId = null;
  }

  function enemyTurn(run) {
    const player = run.player;
    const enemies = run.combat.enemies.filter((enemy) => enemy.alive);
    enemies.forEach((enemy) => {
      const intent = enemy.currentIntent;
      if (!intent) return;
      if (intent.type === 'attack') {
        const hits = intent.hits || 1;
        for (let i = 0; i < hits; i += 1) {
          const amount = Math.max(0, (intent.value || 0) + enemy.strength);
          damagePlayer(player, amount);
        }
      }
      if (intent.type === 'block') {
        gainBlock(enemy, intent.value || 0);
        if (intent.healAlly) {
          const ally = lowestHpEnemy();
          if (ally) {
            ally.hp = Math.min(ally.maxHp, ally.hp + intent.healAlly);
            pushLog(run, `${enemy.name} répare ${ally.name} de ${intent.healAlly} PV.`);
          }
        }
      }
      if (intent.type === 'buff') {
        enemy.strength += intent.strength || 0;
        if (intent.blockAll) run.combat.enemies.filter((e) => e.alive).forEach((e) => gainBlock(e, intent.blockAll));
        pushLog(run, `${enemy.name} renforce ses sous-routines.`);
      }
      if (intent.type === 'debuff') {
        if (intent.vulnerable) player.vulnerable += intent.vulnerable;
        if (intent.weak) player.weak += intent.weak;
        pushLog(run, `${enemy.name} te corrompt.`);
      }
      enemy.intentIndex += 1;
    });

    if (player.hp <= 0) {
      player.hp = 0;
      run.gameOver = true;
      run.victory = false;
      state.screen = 'end';
      pushLog(run, 'Connexion perdue.');
      return;
    }

    decayStatuses(run);
    updateEnemyIntents(run);
  }

  function damagePlayer(player, amount) {
    let remaining = amount;
    if (player.block > 0) {
      const absorbed = Math.min(player.block, remaining);
      player.block -= absorbed;
      remaining -= absorbed;
    }
    let finalDamage = remaining;
    if (player.vulnerable > 0) finalDamage = Math.floor(finalDamage * 1.5);
    player.hp -= finalDamage;
    pushLog(state.run, `Tu subis ${amount} dégâts.`);
  }

  function decayStatuses(run) {
    const player = run.player;
    if (player.weak > 0) player.weak -= 1;
    if (player.vulnerable > 0) player.vulnerable -= 1;
    run.combat.enemies.filter((enemy) => enemy.alive).forEach((enemy) => {
      if (enemy.weak > 0) enemy.weak -= 1;
      if (enemy.vulnerable > 0) enemy.vulnerable -= 1;
      enemy.block = Math.floor(enemy.block * 0.25);
    });
  }

  function startNextPlayerTurn(run, forced) {
    run.combat.turn += 1;
    resetPlayerTurnState(run.player);
    drawCards(run, 5 + run.player.powers.bonusDraw);
    run.player.instability = Math.max(0, run.player.instability - 1);
    updateEnemyIntents(run);
    state.uiMessage = forced ? 'Tour relancé après purge.' : 'À toi.';
  }

  function handleVictory() {
    const run = state.run;
    if (run.stageIndex >= ENCOUNTERS.length - 1) {
      run.gameOver = true;
      run.victory = true;
      state.save.bestStage = ENCOUNTERS.length;
      state.save.runsCompleted += 1;
      persistSave();
      state.screen = 'end';
      pushLog(run, 'Le cœur du coffre s’éteint. Pour l’instant.');
      return render();
    }

    run.pendingReward = true;
    run.stageIndex += 1;
    state.save.bestStage = Math.max(state.save.bestStage, run.stageIndex);
    persistSave();
    run.rewardChoices = generateRewards();
    state.overlay = 'reward';
    render();
  }

  function generateRewards() {
    const bucket = [];
    bucket.push(randomFrom(REWARD_POOLS.common));
    bucket.push(randomFrom(REWARD_POOLS.uncommon));
    bucket.push(Math.random() < 0.35 ? randomFrom(REWARD_POOLS.rare) : randomFrom(REWARD_POOLS.uncommon));
    return bucket.map((id) => CARD_LIBRARY[id]);
  }

  function claimReward(cardId) {
    const run = state.run;
    run.masterDeck.push(cardId);
    pushLog(run, `Carte ajoutée au deck : ${CARD_LIBRARY[cardId].name}.`);
    resumeAfterReward();
  }

  function skipReward() {
    pushLog(state.run, 'Récompense ignorée. Discipline froide.');
    resumeAfterReward();
  }

  function resumeAfterReward() {
    const run = state.run;
    run.pendingReward = false;
    state.overlay = null;
    startEncounter(run, run.stageIndex);
    render();
  }

  function randomDiscard(run, amount) {
    for (let i = 0; i < amount; i += 1) {
      if (!run.combat.hand.length) return;
      const index = Math.floor(Math.random() * run.combat.hand.length);
      const [cardId] = run.combat.hand.splice(index, 1);
      run.combat.discardPile.push(cardId);
      pushLog(run, `${CARD_LIBRARY[cardId].name} est défaussée au hasard.`);
    }
  }

  function firstAliveEnemy() {
    return state.run?.combat?.enemies.find((enemy) => enemy.alive) || null;
  }

  function lowestHpEnemy() {
    return state.run?.combat?.enemies.filter((enemy) => enemy.alive).sort((a, b) => a.hp - b.hp)[0] || null;
  }

  function getEnemyById(id) {
    return state.run?.combat?.enemies.find((enemy) => enemy.id === id && enemy.alive) || null;
  }

  function getHandCard(index) {
    const cardId = state.run?.combat?.hand[index];
    return cardId ? CARD_LIBRARY[cardId] : null;
  }

  function allEnemiesDead() {
    return state.run?.combat?.enemies.every((enemy) => !enemy.alive);
  }

  function pushLog(run, message) {
    run.log.push(message);
    run.log = run.log.slice(-40);
  }

  function closeOverlay() {
    state.overlay = null;
    render();
  }

  function randomFrom(array) {
    return array[Math.floor(Math.random() * array.length)];
  }

  function shuffle(array) {
    const clone = array.slice();
    for (let i = clone.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [clone[i], clone[j]] = [clone[j], clone[i]];
    }
    return clone;
  }

  function render() {
    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="app-shell">
        ${renderTopbar()}
        ${state.screen === 'start' ? renderStart() : ''}
        ${state.screen === 'combat' ? renderCombat() : ''}
        ${state.screen === 'end' ? renderEnd() : ''}
        ${state.overlay === 'reward' ? renderRewardOverlay() : ''}
      </div>
    `;
  }

  function renderTopbar() {
    const player = state.run?.player;
    const combat = state.run?.combat;
    return `
      <header class="topbar">
        <div class="brand">
          <h1>Black Vault</h1>
          <p>v${VERSION.number} — ${VERSION.name}</p>
        </div>
        <div class="resource-strip">
          <div class="pill">Meilleure progression <strong>${state.save.bestStage}/${ENCOUNTERS.length}</strong></div>
          <div class="pill">Runs gagnées <strong>${state.save.runsCompleted}</strong></div>
          <div class="pill">${player ? `Énergie <strong>${player.energy}</strong>` : 'Prototype deckbuilder web'}</div>
          <div class="pill">${combat ? `Tour <strong>${combat.turn}</strong>` : 'Instabilité = danger'}</div>
        </div>
      </header>
    `;
  }

  function renderStart() {
    return `
      <section class="layout start-screen">
        <div class="panel">
          <div class="section-title"><h2>Pitch</h2></div>
          <p>Tu descends dans un coffre techno-ruiné. Ton deck tient la route. Le réacteur, beaucoup moins.</p>
          <div class="version-box">
            <strong>${VERSION.number} — ${VERSION.name}</strong>
            <ul class="small-list">${VERSION.notes.map((note) => `<li>${note}</li>`).join('')}</ul>
          </div>
          <p class="footer-note">Le hook du jeu : les cartes puissantes montent l’Instabilité. À 6 et 10, les ennemis deviennent nettement plus méchants.</p>
          <button class="primary" data-action="start-run">Lancer une run</button>
        </div>
        <div class="panel">
          <div class="section-title"><h2>Deck de départ</h2><span class="micro">15 cartes</span></div>
          <div class="deck-list">${starterDeck().map((id) => `<div class="deck-row"><span>${CARD_LIBRARY[id].name}</span><small>${CARD_LIBRARY[id].text}</small></div>`).join('')}</div>
        </div>
        <div class="panel">
          <div class="section-title"><h2>Règles</h2></div>
          <ul class="small-list">
            <li>3 combats par run, boss au bout.</li>
            <li>3 énergies par tour, 5 cartes piochées.</li>
            <li>Le Block fond presque entièrement entre les tours.</li>
            <li>L’Instabilité baisse de 1 en début de tour joueur.</li>
            <li>Si tu me dis « continue », j’empile les prochains patches.</li>
          </ul>
        </div>
      </section>
    `;
  }

  function renderCombat() {
    const run = state.run;
    const player = run.player;
    const combat = run.combat;
    const danger = instabilityDanger(player.instability);
    return `
      <section class="layout">
        <div class="left-col">
          <div class="panel">
            <div class="section-title"><h2>Operative</h2><span class="micro">Stage ${run.stageIndex + 1}/${ENCOUNTERS.length}</span></div>
            <div class="status-grid">
              <div class="stat">
                <small>PV</small>
                <strong>${player.hp}/${player.maxHp}</strong>
                <div class="hp-bar"><div class="fill hp" style="width:${(player.hp / player.maxHp) * 100}%"></div></div>
              </div>
              <div class="stat">
                <small>Block</small>
                <strong>${player.block}</strong>
                <div class="block-bar"><div class="fill block" style="width:${Math.min(100, player.block * 5)}%"></div></div>
              </div>
              <div class="stat">
                <small>Instabilité</small>
                <strong>${player.instability}/12 — ${danger.label}</strong>
                <div class="instability-bar"><div class="fill instability" style="width:${(player.instability / 12) * 100}%"></div></div>
                <div class="thresholds"><span>0</span><span>6</span><span>10</span><span>12</span></div>
              </div>
              <div class="stat"><small>Altérations</small><strong>${statusText(player)}</strong></div>
            </div>
          </div>
          <div class="panel">
            <div class="section-title"><h3>Progression</h3></div>
            <div class="stage-track">${ENCOUNTERS.map((enc, index) => `
              <div class="run-node ${index < run.stageIndex ? 'done' : ''} ${index === run.stageIndex ? 'active' : ''} ${enc.id === 'boss' ? 'boss' : ''}">
                <span>${enc.name}</span>
                <strong>${index + 1}</strong>
              </div>
            `).join('')}</div>
          </div>
        </div>
        <div class="center-col">
          <div class="panel arena">
            <div class="section-title"><h2>${combat.encounterName}</h2><span class="micro">${state.uiMessage || 'Choisis bien. Les bugs mordent.'}</span></div>
            <div class="enemy-row">${combat.enemies.map(renderEnemy).join('')}</div>
            <div class="combat-controls">
              <button class="primary" data-action="end-turn">Fin de tour</button>
              <button class="warning" data-action="restart-run">Recommencer la run</button>
            </div>
          </div>
          <div class="panel">
            <div class="section-title"><h2>Main</h2><span class="micro">Pioche ${combat.drawPile.length} • Défausse ${combat.discardPile.length}</span></div>
            <div class="card-grid">${combat.hand.map((cardId, index) => renderHandCard(cardId, index)).join('')}</div>
          </div>
        </div>
        <div class="right-col">
          <div class="panel">
            <div class="section-title"><h3>Deck</h3><span class="micro">${run.masterDeck.length} cartes</span></div>
            <div class="deck-list">${renderDeckBreakdown(run.masterDeck)}</div>
          </div>
          <div class="panel">
            <div class="section-title"><h3>Journal</h3></div>
            <div class="log">${run.log.slice().reverse().map((line) => `<p class="log-entry">${line}</p>`).join('')}</div>
          </div>
        </div>
      </section>
    `;
  }

  function renderEnemy(enemy) {
    const intent = enemy.currentIntent;
    return `
      <button class="enemy-card ${state.selectedTargetId === enemy.id ? 'targeted' : ''}" data-target="${enemy.id}" ${enemy.alive ? '' : 'disabled'}>
        <div class="enemy-top">
          <div>
            <div class="enemy-name">${enemy.name}</div>
            <div class="muted">${enemy.alive ? 'Hostile actif' : 'Neutralisé'}</div>
          </div>
          <div class="cost-orb">${enemy.hp}</div>
        </div>
        <div class="hp-bar"><div class="fill hp" style="width:${(enemy.hp / enemy.maxHp) * 100}%"></div></div>
        <div class="intent-box">
          <strong>Intent</strong>
          <div class="intent">${enemy.alive ? intent?.label || '—' : 'Aucun'}</div>
        </div>
        <div class="enemy-stats">
          <div>Block<br><strong>${enemy.block}</strong></div>
          <div>Force<br><strong>${enemy.strength}</strong></div>
          <div>Weak<br><strong>${enemy.weak}</strong></div>
          <div>Vulnerable<br><strong>${enemy.vulnerable}</strong></div>
        </div>
      </button>
    `;
  }

  function renderHandCard(cardId, index) {
    const card = CARD_LIBRARY[cardId];
    const selected = state.selectedCardIndex === index;
    const unplayable = state.run.player.energy < card.cost;
    return `
      <button class="card ${selected ? 'selected' : ''} ${unplayable ? 'unplayable' : ''}" data-card-index="${index}" data-rarity="${card.rarity}">
        <div class="card-head">
          <div>
            <div class="card-name">${card.name}</div>
            <div class="card-type">${cardTypeLabel(card.type)}</div>
          </div>
          <div class="cost-orb">${card.cost}</div>
        </div>
        <div class="badge ${card.type}">${rarityLabel(card.rarity)}</div>
        <div class="card-text">${card.text}</div>
        <div class="card-foot"><span class="micro">${card.effect.instability ? `${card.effect.instability > 0 ? '+' : ''}${card.effect.instability} Instabilité` : 'Système stable'}</span><span>${selected ? '✓' : ''}</span></div>
      </button>
    `;
  }

  function renderDeckBreakdown(deck) {
    const counts = deck.reduce((acc, id) => {
      acc[id] = (acc[id] || 0) + 1;
      return acc;
    }, {});
    return Object.entries(counts)
      .sort((a, b) => CARD_LIBRARY[a[0]].cost - CARD_LIBRARY[b[0]].cost || CARD_LIBRARY[a[0]].name.localeCompare(CARD_LIBRARY[b[0]].name))
      .map(([id, count]) => `<div class="deck-row"><span>${CARD_LIBRARY[id].name} ×${count}</span><small>${CARD_LIBRARY[id].text}</small></div>`)
      .join('');
  }

  function renderRewardOverlay() {
    const choices = state.run.rewardChoices;
    return `
      <div class="overlay">
        <div class="modal">
          <div class="section-title"><h2>Récompense</h2><button data-action="skip-reward">Passer</button></div>
          <p>Tu sors du combat avec trois fragments de code. Prends le plus sale.</p>
          <div class="reward-grid">${choices.map((card) => `
            <button class="reward-card" data-reward-id="${card.id}" data-rarity="${card.rarity}">
              <div class="reward-head"><div><strong>${card.name}</strong><div class="muted">${cardTypeLabel(card.type)} • ${rarityLabel(card.rarity)}</div></div><div class="cost-orb">${card.cost}</div></div>
              <div>${card.text}</div>
            </button>
          `).join('')}</div>
        </div>
      </div>
    `;
  }

  function renderEnd() {
    const run = state.run;
    return `
      <section class="layout end-screen">
        <div class="panel">
          <div class="section-title"><h2>${run.victory ? 'Run validée' : 'Run terminée'}</h2></div>
          <p>${run.victory ? 'Tu as arraché le cœur du Black Vault. Joli.' : 'Le coffre t’a remis à ta place. Ça arrive.'}</p>
          <button class="primary" data-action="restart-run">Relancer une run</button>
        </div>
        <div class="panel">
          <div class="section-title"><h2>Résumé</h2></div>
          <ul class="small-list">
            <li>Étape atteinte : ${run.stageIndex + (run.victory ? 1 : 0)}/${ENCOUNTERS.length}</li>
            <li>PV finaux : ${run.player.hp}/${run.player.maxHp}</li>
            <li>Taille du deck : ${run.masterDeck.length}</li>
            <li>Version : ${VERSION.number}</li>
          </ul>
        </div>
        <div class="panel">
          <div class="section-title"><h2>Log final</h2></div>
          <div class="log">${run.log.slice().reverse().map((line) => `<p class="log-entry">${line}</p>`).join('')}</div>
        </div>
      </section>
    `;
  }

  function statusText(entity) {
    const parts = [];
    if (entity.weak > 0) parts.push(`Weak ${entity.weak}`);
    if (entity.vulnerable > 0) parts.push(`Vulnerable ${entity.vulnerable}`);
    if (entity.powers?.bonusDraw) parts.push(`+${entity.powers.bonusDraw} pioche/tour`);
    return parts.length ? parts.join(' • ') : 'Aucune';
  }

  function cardTypeLabel(type) {
    return { attack: 'Attaque', skill: 'Skill', power: 'Power' }[type] || type;
  }

  function rarityLabel(rarity) {
    return { starter: 'Starter', common: 'Common', uncommon: 'Uncommon', rare: 'Rare' }[rarity] || rarity;
  }
})();
