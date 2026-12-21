(function (root, factory) {
  const api = factory(root);
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.POV_LINEBACKER = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  const RECEIVER_LABELS = { A: 'Receiver A', B: 'Receiver B', C: 'Receiver C' };
  const GAP_LABELS = { left: 'Left gap', middle: 'Middle gap', right: 'Right gap' };
  const DIFFICULTIES = {
    rookie: { label: 'Rookie', help: 'Clear written clues and assignment hints.' },
    pro: { label: 'Pro', help: 'Written formation clues, but no assignment hints.' },
    allpro: { label: 'All-Pro', help: 'Read the formation and routes without written clues.' }
  };
  const RUN_PLAYS = [
    {
      id: 'strong-left',
      type: 'run',
      formation: 'heavyLeft',
      clue: 'A tight bunch is set left. The back is deep and shaded to that side.',
      target: 'left',
      assignmentHint: 'The back is pressing the left-side gap.'
    },
    {
      id: 'iso-middle',
      type: 'run',
      formation: 'twoBack',
      clue: 'A lead blocker stacks behind the quarterback, and the line crowds the middle.',
      target: 'middle',
      assignmentHint: 'The lead blocker is headed for the middle gap.'
    },
    {
      id: 'stretch-right',
      type: 'run',
      formation: 'heavyRight',
      clue: 'The tight end is attached right, with the running back aligned to the same side.',
      target: 'right',
      assignmentHint: 'The back is aiming for the right-side gap.'
    },
    {
      id: 'counter-left',
      type: 'run',
      formation: 'counter',
      clue: 'Two backs line up behind the quarterback. The tight end is attached on the right.',
      target: 'left',
      assignmentHint: 'Watch the back cross the formation toward the left gap.'
    },
    {
      id: 'inside-zone',
      type: 'run',
      formation: 'tightLeft',
      clue: 'The receivers are close to the formation and the back is set directly behind the quarterback.',
      target: 'middle',
      assignmentHint: 'The back is pressing the inside of the line.'
    }
  ];
  const PASS_PLAYS = [
    {
      id: 'spread-cross-left',
      type: 'pass',
      formation: 'spread',
      clue: 'The eligible receivers are spread across the field, with the back offset beside the quarterback.',
      target: 'A',
      targetRoute: 'crossRight',
      routes: { A: 'crossRight', B: 'go', C: 'outRight' },
      assignmentHint: 'Carry the receiver crossing the middle of the field.'
    },
    {
      id: 'trips-cross-middle',
      type: 'pass',
      formation: 'tripsRight',
      clue: 'Three receivers are aligned to one side while the back stays beside the quarterback.',
      target: 'B',
      targetRoute: 'crossLeft',
      routes: { A: 'go', B: 'crossLeft', C: 'outRight' },
      assignmentHint: 'Carry the receiver crossing the middle of the field.'
    },
    {
      id: 'slot-cross-right',
      type: 'pass',
      formation: 'tripsLeft',
      clue: 'The receivers are spread wide and the quarterback is alone in the backfield with the runner.',
      target: 'C',
      targetRoute: 'crossLeft',
      routes: { A: 'outLeft', B: 'go', C: 'crossLeft' },
      assignmentHint: 'Carry the receiver crossing the middle of the field.'
    },
    {
      id: 'tight-cross-middle',
      type: 'pass',
      formation: 'tightRight',
      clue: 'The back is beside the quarterback, and the receivers have space outside the tight formation.',
      target: 'A',
      targetRoute: 'crossRight',
      routes: { A: 'crossRight', B: 'go', C: 'outRight' },
      assignmentHint: 'Carry the receiver crossing the middle of the field.'
    },
    {
      id: 'empty-crossing-route',
      type: 'pass',
      formation: 'empty',
      clue: 'No running back is set behind the quarterback; the offense spreads its receivers wide.',
      target: 'B',
      targetRoute: 'crossRight',
      routes: { A: 'go', B: 'crossRight', C: 'outLeft' },
      assignmentHint: 'Carry the receiver crossing the middle of the field.'
    }
  ];
  const FORMATIONS = {
    heavyLeft: { receiverX: [12, 27, 86], rbX: 43, teX: 34 },
    twoBack: { receiverX: [11, 30, 88], rbX: 42, fbX: 57, teX: 74 },
    counter: { receiverX: [11, 30, 88], rbX: 60, fbX: 40, teX: 74 },
    heavyRight: { receiverX: [12, 73, 87], rbX: 58, teX: 72 },
    tightLeft: { receiverX: [16, 31, 84], rbX: 50, teX: 34 },
    spread: { receiverX: [10, 50, 90], rbX: 38 },
    tripsRight: { receiverX: [11, 72, 89], rbX: 39, teX: 62 },
    tripsLeft: { receiverX: [11, 29, 89], rbX: 62, teX: 38 },
    tightRight: { receiverX: [14, 69, 86], rbX: 61, teX: 69 },
    empty: { receiverX: [8, 29, 71], rbX: null }
  };
  const ROUTE_NAMES = {
    crossLeft: 'crossing route',
    crossRight: 'crossing route',
    go: 'go route',
    outLeft: 'out route',
    outRight: 'out route'
  };

  function shuffle(items, random) {
    const result = items.slice();
    for (let i = result.length - 1; i > 0; i--) {
      const value = Number(random());
      if (!Number.isFinite(value)) throw new TypeError('The series randomizer must return a finite number.');
      const index = Math.floor(Math.max(0, Math.min(0.999999999, value)) * (i + 1));
      [result[i], result[index]] = [result[index], result[i]];
    }
    return result;
  }

  function createSeries(random = Math.random) {
    if (typeof random !== 'function') throw new TypeError('The series randomizer must be a function.');
    const plays = [
      ...shuffle(RUN_PLAYS, random).slice(0, 3),
      ...shuffle(PASS_PLAYS, random).slice(0, 3)
    ];
    return shuffle(plays, random);
  }

  function resolveRead(play, choice) {
    if (!play || !['run', 'pass'].includes(play.type)) throw new TypeError('A valid simulated play is required.');
    if (!['run', 'pass'].includes(choice)) throw new TypeError('The read must be run or pass.');
    const correct = choice === play.type;
    return { correct, yards: correct ? 0 : 8 };
  }

  function resolveAssignment(play, choice) {
    if (!play || !['run', 'pass'].includes(play.type)) throw new TypeError('A valid simulated play is required.');
    const validChoices = play.type === 'run' ? Object.keys(GAP_LABELS) : Object.keys(RECEIVER_LABELS);
    if (!validChoices.includes(choice)) throw new TypeError('The assignment is not valid for this play.');
    const correct = choice === play.target;
    return { correct, yards: correct ? 0 : play.type === 'run' ? 5 : 6 };
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[char]);
  }

  function formationFor(play) {
    const formation = FORMATIONS[play.formation];
    if (!formation) throw new Error(`Unknown simulated formation: ${play.formation}`);
    return formation;
  }

  function receiverX(formation, id) {
    if (id === 'D') return formation.extraReceiverX;
    return formation.receiverX[['A', 'B', 'C'].indexOf(id)];
  }

  function playerToken(x, y, label, fill, extraClass = '') {
    if (x == null) return '';
    return `<g class="lb-token ${extraClass}"><circle cx="${x}" cy="${y}" r="5.1" fill="${fill}"/><text x="${x}" y="${y + 1.35}" text-anchor="middle" fill="#fff" font-size="3.3" font-weight="800">${label}</text></g>`;
  }

  function routePath(x, route) {
    if (route === 'crossLeft') return `M ${x} 64 C ${x} 57 53 57 39 44`;
    if (route === 'crossRight') return `M ${x} 64 C ${x} 57 47 57 61 44`;
    if (route === 'outLeft') return `M ${x} 64 C ${x} 58 ${x - 5} 54 ${x - 11} 51`;
    if (route === 'outRight') return `M ${x} 64 C ${x} 58 ${x + 5} 54 ${x + 11} 51`;
    return `M ${x} 64 L ${x} 34`;
  }

  function renderField(play, showAssignment, difficulty) {
    const formation = formationFor(play);
    const line = [];
    for (const y of [20, 40, 60, 80]) {
      line.push(`<line x1="2" y1="${y}" x2="98" y2="${y}" stroke="rgba(255,255,255,.32)" stroke-width=".45"/>`);
      line.push(`<text x="3" y="${y - 1.5}" fill="rgba(255,255,255,.7)" font-size="2.8">10</text>`);
    }
    const receivers = ['A', 'B', 'C', ...(formation.extraReceiverX == null ? [] : ['D'])];
    const tokens = receivers.map(id => playerToken(receiverX(formation, id), 66, id, '#c94a31')).join('');
    const linemen = [41, 45.5, 50, 54.5, 59].map((x, index) =>
      playerToken(x, 69, ['T', 'G', 'C', 'G', 'T'][index], '#e7dfc9')
    ).join('');
    const optionalPlayers = [
      playerToken(formation.teX, 66, 'TE', '#c94a31'),
      playerToken(formation.fbX, 79, 'FB', '#c94a31'),
      playerToken(formation.rbX, 83, 'RB', '#c94a31')
    ].join('');
    let action = '';
    if (showAssignment && play.type === 'run') {
      action = [30, 50, 70].map((x, index) =>
        `<circle cx="${x}" cy="59.5" r="4.3" fill="rgba(255,255,255,.13)" stroke="rgba(255,255,255,.8)" stroke-width=".65"/><text x="${x}" y="60.7" text-anchor="middle" fill="#fff" font-size="2.7" font-weight="800">${['L', 'M', 'R'][index]}</text>`
      ).join('');
    } else if (showAssignment && play.type === 'pass') {
      action = receivers.filter(id => id !== 'D').map(id => {
        const x = receiverX(formation, id);
        const route = play.routes[id];
        return `<path d="${routePath(x, route)}" fill="none" stroke="rgba(255,255,255,.85)" stroke-width=".9" stroke-dasharray="1.2 1.2" marker-end="url(#lbArrow)"/>`;
      }).join('');
    }
    const hint = difficulty === 'rookie' && showAssignment
      ? `<text x="50" y="12" text-anchor="middle" fill="#fff" font-size="3.2" font-weight="800">${play.type === 'run' ? 'FILL THE RUN TRACK' : 'CARRY THE CROSSING ROUTE'}</text>`
      : '';
    return `<svg viewBox="0 0 100 100" role="presentation" aria-hidden="true">
      <defs><marker id="lbArrow" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path d="M 0 0 L 5 2.5 L 0 5 z" fill="#fff"/></marker></defs>
      <rect width="100" height="100" fill="#246a3c"/>
      <rect y="0" width="100" height="50" fill="#1c5d34" opacity=".55"/>
      ${line.join('')}
      <text x="50" y="8" text-anchor="middle" fill="rgba(255,255,255,.76)" font-size="3.1" font-weight="800" letter-spacing=".8">DEFENSE</text>
      <text x="50" y="96" text-anchor="middle" fill="rgba(255,255,255,.76)" font-size="3.1" font-weight="800" letter-spacing=".8">OFFENSE</text>
      <line x1="4" y1="63" x2="96" y2="63" stroke="#ffcf4a" stroke-width="1" stroke-dasharray="3 1"/>
      <text x="5" y="61" text-anchor="start" fill="#fff" font-size="2.7" font-weight="800">LINE OF SCRIMMAGE</text>
      ${hint}
      ${action}
      ${playerToken(30, 45, 'EDGE', '#3b83c6')}
      ${playerToken(50, 43, 'MIKE', '#ff6a13', 'lb-you')}
      ${playerToken(70, 45, 'EDGE', '#3b83c6')}
      ${tokens}${linemen}${optionalPlayers}
      ${playerToken(50, 77, 'QB', '#c94a31')}
    </svg>`;
  }

  let elements = null;
  let difficulty = 'rookie';
  let series = [];
  let results = [];
  let index = 0;
  let phase = 'intro';
  let current = null;
  let totals = { stops: 0, yards: 0 };

  function readDifficulty() {
    try {
      const saved = root.localStorage && root.localStorage.getItem('pov:mikeDifficulty');
      return Object.hasOwn(DIFFICULTIES, saved) ? saved : 'rookie';
    } catch (error) {
      return 'rookie';
    }
  }

  function setDifficulty(value) {
    if (!Object.hasOwn(DIFFICULTIES, value)) throw new Error(`Unknown linebacker difficulty: ${value}`);
    difficulty = value;
    for (const button of elements.difficulty.querySelectorAll('[data-difficulty]')) {
      button.setAttribute('aria-pressed', String(button.dataset.difficulty === difficulty));
    }
    elements.difficultyHelp.textContent = DIFFICULTIES[difficulty].help;
    try {
      if (root.localStorage) root.localStorage.setItem('pov:mikeDifficulty', difficulty);
    } catch (error) {
      // The game remains playable when browser storage is unavailable.
    }
  }

  function init() {
    const required = [
      'lbIntro', 'lbGame', 'lbDifficulty', 'lbDifficultyHelp', 'lbStart', 'lbSnap',
      'lbTotals', 'lbField', 'lbQuestion', 'lbClue', 'lbChoices', 'lbFeedback',
      'lbNext', 'lbSummary', 'lbDecision'
    ];
    const found = Object.fromEntries(required.map(id => [id, root.document && root.document.getElementById(id)]));
    const missing = required.filter(id => !found[id]);
    if (missing.length) throw new Error(`The Mike Check UI is missing required elements: ${missing.join(', ')}`);
    elements = {
      ...found,
      difficulty: found.lbDifficulty,
      difficultyHelp: found.lbDifficultyHelp,
      intro: found.lbIntro,
      game: found.lbGame,
      snap: found.lbSnap,
      totals: found.lbTotals,
      field: found.lbField,
      question: found.lbQuestion,
      clue: found.lbClue,
      choices: found.lbChoices,
      feedback: found.lbFeedback,
      next: found.lbNext,
      summary: found.lbSummary
    };
    elements.decision = found.lbDecision;
    elements.question.tabIndex = -1;
    elements.feedback.tabIndex = -1;
    difficulty = readDifficulty();
    setDifficulty(difficulty);
    elements.difficulty.addEventListener('click', event => {
      const button = event.target.closest('[data-difficulty]');
      if (button) setDifficulty(button.dataset.difficulty);
    });
    elements.lbStart.addEventListener('click', startSeries);
    elements.choices.addEventListener('click', event => {
      const button = event.target.closest('[data-choice]');
      if (button) choose(button.dataset.choice);
    });
    elements.next.addEventListener('click', next);
    return api;
  }

  function enter() {
    if (!elements) init();
    phase = 'intro';
    elements.intro.hidden = false;
    elements.game.hidden = true;
    elements.decision.hidden = false;
    elements.summary.hidden = true;
  }

  function startSeries() {
    series = createSeries();
    results = [];
    index = 0;
    totals = { stops: 0, yards: 0 };
    elements.intro.hidden = true;
    elements.game.hidden = false;
    elements.summary.hidden = true;
    elements.field.hidden = false;
    elements.question.hidden = false;
    elements.clue.hidden = false;
    elements.choices.hidden = false;
    elements.feedback.hidden = true;
    elements.next.hidden = true;
    renderRound();
  }

  function renderRound() {
    const play = series[index];
    if (!play) throw new Error('The simulated defensive series is missing its next snap.');
    phase = 'read';
    current = { play, readChoice: null, assignmentChoice: null };
    elements.snap.textContent = `Snap ${index + 1} of ${series.length}`;
    elements.totals.textContent = `Stops ${totals.stops} · Yards allowed ${totals.yards}`;
    elements.field.hidden = false;
    elements.decision.hidden = false;
    elements.field.setAttribute('aria-label', `Overhead field diagram, simulated ${play.type} play formation.`);
    elements.field.innerHTML = renderField(play, false, difficulty);
    elements.question.textContent = 'Read the offense: run or pass?';
    elements.clue.textContent = difficulty === 'allpro' ? 'Study the formation before you make the call.' : play.clue;
    elements.clue.hidden = false;
    elements.choices.hidden = false;
    elements.choices.innerHTML = '<button class="lb-choice" data-choice="run">Run <kbd>1 / R</kbd></button><button class="lb-choice" data-choice="pass">Pass <kbd>2 / P</kbd></button>';
    elements.feedback.hidden = true;
    elements.next.hidden = true;
    elements.question.focus();
  }

  function choose(choice) {
    if (!elements || (phase !== 'read' && phase !== 'assignment')) return;
    if (phase === 'read') {
      const outcome = resolveRead(current.play, choice);
      current.readChoice = choice;
      if (outcome.correct) {
        renderAssignment();
        return;
      }
      finishPlay({ correct: false, yards: outcome.yards, readCorrect: false });
      return;
    }
    const outcome = resolveAssignment(current.play, choice);
    current.assignmentChoice = choice;
    finishPlay({ correct: outcome.correct, yards: outcome.yards, readCorrect: true });
  }

  function renderAssignment() {
    const play = current.play;
    phase = 'assignment';
    elements.field.innerHTML = renderField(play, true, difficulty);
    elements.field.setAttribute('aria-label', play.type === 'run'
      ? 'Run play diagram showing the backfield track and three gaps.'
      : 'Pass play diagram showing three receiver routes.');
    elements.question.textContent = play.type === 'run'
      ? 'Fill the correct run gap'
      : 'Which receiver is your man in coverage?';
    elements.clue.textContent = difficulty === 'rookie'
      ? play.assignmentHint
      : difficulty === 'pro'
        ? play.type === 'run' ? play.clue : 'Read the routes and carry the receiver crossing the middle.'
        : 'Make your assignment from the play diagram.';
    elements.choices.innerHTML = play.type === 'run'
      ? '<button class="lb-choice" data-choice="left">Left gap <kbd>A</kbd></button><button class="lb-choice" data-choice="middle">Middle gap <kbd>S</kbd></button><button class="lb-choice" data-choice="right">Right gap <kbd>D</kbd></button>'
      : '<button class="lb-choice" data-choice="A">Receiver A <kbd>1</kbd></button><button class="lb-choice" data-choice="B">Receiver B <kbd>2</kbd></button><button class="lb-choice" data-choice="C">Receiver C <kbd>3</kbd></button>';
    elements.question.focus();
  }

  function finishPlay(outcome) {
    const play = current.play;
    totals.stops += outcome.correct ? 1 : 0;
    totals.yards += outcome.yards;
    const result = {
      id: play.id,
      type: play.type,
      readChoice: current.readChoice,
      assignmentChoice: current.assignmentChoice,
      correct: outcome.correct,
      readCorrect: outcome.readCorrect,
      yards: outcome.yards,
      play
    };
    results.push(result);
    phase = 'feedback';
    elements.choices.hidden = true;
    elements.feedback.hidden = false;
    elements.feedback.classList.toggle('bad', !outcome.correct);
    if (!outcome.readCorrect) {
      elements.feedback.innerHTML = `<strong>Misread — it was a ${play.type}.</strong><p>The offense gains ${outcome.yards} simulated yards. ${escapeHtml(play.clue)}</p>`;
    } else if (outcome.correct) {
      elements.feedback.innerHTML = `<strong>Stuffed! No gain.</strong><p>Correct read and assignment: ${escapeHtml(assignmentText(play))}. You made the stop.</p>`;
    } else {
      elements.feedback.innerHTML = `<strong>Right read, wrong assignment.</strong><p>The offense gains ${outcome.yards} simulated yards. The correct assignment was ${escapeHtml(assignmentText(play))}.</p>`;
    }
    elements.totals.textContent = `Stops ${totals.stops} · Yards allowed ${totals.yards}`;
    elements.next.hidden = false;
    elements.next.textContent = index + 1 === series.length ? 'See series result' : 'Next snap';
    elements.feedback.focus();
  }

  function assignmentText(play) {
    if (play.type === 'run') return GAP_LABELS[play.target];
    const route = ROUTE_NAMES[play.targetRoute];
    return `${RECEIVER_LABELS[play.target]} on the ${route}`;
  }

  function next() {
    if (phase !== 'feedback') return;
    index++;
    if (index >= series.length) {
      renderSummary();
      return;
    }
    renderRound();
  }

  function renderSummary() {
    phase = 'summary';
    elements.field.hidden = true;
    elements.decision.hidden = true;
    elements.question.hidden = true;
    elements.clue.hidden = true;
    elements.choices.hidden = true;
    elements.feedback.hidden = true;
    elements.next.hidden = true;
    elements.snap.textContent = 'Series complete';
    elements.totals.textContent = `Stops ${totals.stops} · Yards allowed ${totals.yards}`;
    let headline = 'The offense won this round';
    let detail = 'Review the keys and run it back.';
    if (totals.stops === series.length) {
      headline = 'Perfect Mike Check!';
      detail = 'Six clean reads. The offense got nowhere.';
    } else if (totals.stops >= 4) {
      headline = 'You passed the Mike Check';
      detail = 'Strong instincts. A couple more stops would make it a shutout.';
    } else if (totals.stops >= 2) {
      headline = 'Keep studying the keys';
      detail = 'You found some plays. Sharpen the read and close the gaps.';
    }
    const recap = results.map((result, i) => {
      const correct = assignmentText(result.play);
      const answer = result.readCorrect
        ? result.assignmentChoice
          ? result.play.type === 'run'
            ? GAP_LABELS[result.assignmentChoice]
            : RECEIVER_LABELS[result.assignmentChoice]
          : 'No assignment'
        : `Read ${result.readChoice}`;
      const status = result.correct ? 'STOP · 0 yards' : `GAIN · ${result.yards} yards`;
      return `<div class="lb-recap-row"><span><strong>Snap ${i + 1} · ${result.type === 'run' ? 'Run' : 'Pass'}</strong><small>Your call: ${escapeHtml(answer)} · Correct: ${escapeHtml(correct)}</small></span><span>${status}</span></div>`;
    }).join('');
    elements.summary.innerHTML = `<p class="eyebrow">Six-snap series</p><h2>${headline}</h2><p>${detail}</p><div class="lb-summary-score"><div class="lb-stat"><strong>${totals.stops}/${series.length}</strong><span>Stops</span></div><div class="lb-stat"><strong>${totals.yards}</strong><span>Simulated yards allowed</span></div></div><h3>Play-by-play</h3><div class="lb-recap">${recap}</div><div class="btns"><button class="btn hot" id="lbRunItBack">Run it back</button><button class="btn alt" id="lbBackToIntro">Change difficulty</button></div>`;
    elements.summary.hidden = false;
    elements.summary.focus();
    elements.summary.querySelector('#lbRunItBack').addEventListener('click', startSeries);
    elements.summary.querySelector('#lbBackToIntro').addEventListener('click', enter);
  }

  function key(event) {
    if (!elements || elements.game.hidden || event.target.closest && event.target.closest('button,input,textarea')) return;
    const keyValue = event.key.toLowerCase();
    let choice = null;
    if (phase === 'read') {
      if (keyValue === '1' || keyValue === 'r') choice = 'run';
      if (keyValue === '2' || keyValue === 'p') choice = 'pass';
    } else if (phase === 'assignment' && current.play.type === 'run') {
      choice = { a: 'left', s: 'middle', d: 'right' }[keyValue] || null;
    } else if (phase === 'assignment') {
      choice = { '1': 'A', '2': 'B', '3': 'C' }[keyValue] || null;
    } else if (phase === 'feedback' && event.key === 'Enter') {
      elements.next.click();
      return;
    }
    if (choice) {
      event.preventDefault();
      choose(choice);
    }
  }

  const api = {
    createSeries,
    resolveRead,
    resolveAssignment,
    init,
    enter,
    key
  };
  return api;
});
