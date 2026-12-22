(function (root, factory) {
  const api = factory(root);
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.POV_LINEBACKER = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  const RECEIVER_LABELS = { A: 'Receiver A', B: 'Receiver B', C: 'Receiver C' };
  const GAP_LABELS = { left: 'Left gap', middle: 'Middle gap', right: 'Right gap' };
  const DIFFICULTIES = {
    rookie: { label: 'Rookie', help: 'The QB action unfolds more slowly.', seconds: 2.8 },
    pro: { label: 'Pro', help: 'Standard-speed QB action.', seconds: 2.0 },
    allpro: { label: 'All-Pro', help: 'The QB action unfolds quickly.', seconds: 1.35 }
  };
  const RUN_PLAYS = [
    {
      id: 'strong-left',
      type: 'run',
      formation: 'heavyLeft',
      action: 'handoff',
      clue: 'A tight bunch is set left. The back is deep and shaded to that side.',
      target: 'left',
      assignmentHint: 'The back is pressing the left-side gap.'
    },
    {
      id: 'iso-middle',
      type: 'run',
      formation: 'twoBack',
      action: 'inside',
      clue: 'A lead blocker stacks behind the quarterback, and the line crowds the middle.',
      target: 'middle',
      assignmentHint: 'The lead blocker is headed for the middle gap.'
    },
    {
      id: 'stretch-right',
      type: 'run',
      formation: 'heavyRight',
      action: 'handoff',
      clue: 'The tight end is attached right, with the running back aligned to the same side.',
      target: 'right',
      assignmentHint: 'The back is aiming for the right-side gap.'
    },
    {
      id: 'counter-left',
      type: 'run',
      formation: 'counter',
      action: 'counter',
      clue: 'Two backs line up behind the quarterback. The tight end is attached on the right.',
      target: 'left',
      assignmentHint: 'Watch the back cross the formation toward the left gap.'
    },
    {
      id: 'inside-zone',
      type: 'run',
      formation: 'tightLeft',
      action: 'inside',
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
      action: 'dropback',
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
      action: 'playAction',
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
      action: 'quick',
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
      action: 'dropback',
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
      action: 'quick',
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

  let runtime = null;
  let scene = null;
  let camera = null;
  let players = null;
  let football = null;
  let viewportObserver = null;
  let watchElapsed = 0;

  function makeFieldLine(points, material) {
    const T = runtime.THREE;
    const geometry = new T.BufferGeometry().setFromPoints(points.map(point => new T.Vector3(...point)));
    const line = new T.Line(geometry, material);
    scene.add(line);
  }

  function makeActor(options) {
    const actor = runtime.makePlayer(options);
    actor.g.scale.setScalar(1.05);
    scene.add(actor.g);
    return actor;
  }

  function addReceiverLabel(actor, id) {
    const T = runtime.THREE;
    const canvas = root.document.createElement('canvas');
    canvas.width = 96;
    canvas.height = 96;
    const context = canvas.getContext('2d');
    context.fillStyle = '#fff';
    context.font = 'bold 76px sans-serif';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(id, 48, 48);
    const texture = new T.CanvasTexture(canvas);
    const label = new T.Mesh(
      new T.PlaneGeometry(0.3, 0.3),
      new T.MeshBasicMaterial({ map: texture, transparent: true, side: T.DoubleSide })
    );
    label.position.set(0, 1.35, 0.245);
    actor.g.add(label);
  }

  function makeFootball() {
    const T = runtime.THREE;
    const group = new T.Group();
    const body = new T.Mesh(new T.SphereGeometry(0.2, 16, 12), new T.MeshLambertMaterial({ color: '#743c20' }));
    body.scale.set(0.62, 0.7, 1.35);
    group.add(body);
    const stripe = new T.Mesh(new T.BoxGeometry(0.13, 0.025, 0.08), new T.MeshBasicMaterial({ color: '#eee8d7' }));
    stripe.position.z = 0.13;
    group.add(stripe);
    const otherStripe = stripe.clone();
    otherStripe.position.z = -0.13;
    group.add(otherStripe);
    scene.add(group);
    return group;
  }

  function makeFirstPersonArms() {
    const T = runtime.THREE;
    const sleeve = new T.MeshLambertMaterial({ color: '#203731' });
    const glove = new T.MeshLambertMaterial({ color: '#ff6a13' });
    for (const side of [-1, 1]) {
      const arm = new T.Mesh(new T.CylinderGeometry(0.09, 0.16, 1.1, 12), sleeve);
      arm.position.set(side * 1.55, -2.05, -2.8);
      arm.rotation.z = side * -0.7;
      camera.add(arm);
      const hand = new T.Mesh(new T.SphereGeometry(0.12, 14, 12), glove);
      hand.scale.set(0.8, 1.25, 0.8);
      hand.position.set(side * 1.2, -1.6, -2.8);
      camera.add(hand);
    }
  }

  function buildScene() {
    const T = runtime.THREE;
    scene = new T.Scene();
    scene.background = new T.Color('#829cab');
    scene.fog = new T.Fog('#829cab', 75, 145);
    camera = new T.PerspectiveCamera(67, 16 / 9, 0.1, 220);
    camera.position.set(0, 1.9, 6.5);
    camera.lookAt(0, 1.25, 24);
    scene.add(camera);
    scene.add(new T.HemisphereLight('#e9f3ff', '#294a30', 1.0));
    const sun = new T.DirectionalLight('#fff4df', 0.8);
    sun.position.set(-25, 50, -10);
    scene.add(sun);

    const turf = runtime.makeGrass ? runtime.makeGrass() : new T.MeshLambertMaterial({ color: '#347c42' });
    const stripe = turf.clone();
    const ground = new T.Mesh(new T.PlaneGeometry(90, 200), turf);
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(0, -0.08, 52);
    scene.add(ground);
    // The grass textures arrive after the scene is built, so the mown bands are a light shade laid over them.
    stripe.dispose();
    const band = new T.MeshBasicMaterial({ color: '#0d2a12', transparent: true, opacity: 0.16, depthWrite: false });
    for (let z = -18; z < 120; z += 10) {
      const strip = new T.Mesh(new T.PlaneGeometry(52, 5), band);
      strip.rotation.x = -Math.PI / 2;
      strip.position.set(0, -0.06, z + 2.5);
      scene.add(strip);
    }
    if (runtime.setSky) runtime.setSky(scene);
    const chalk = new T.LineBasicMaterial({ color: '#e5e8d8', transparent: true, opacity: 0.62 });
    for (let z = -10; z <= 110; z += 5) {
      makeFieldLine([[-25, 0.01, z], [25, 0.01, z]], chalk);
      if (z % 10 === 0) {
        makeFieldLine([[-2.2, 0.012, z], [2.2, 0.012, z]], chalk);
        makeFieldLine([[-12.5, 0.012, z], [-11, 0.012, z]], chalk);
        makeFieldLine([[11, 0.012, z], [12.5, 0.012, z]], chalk);
      }
    }
    makeFieldLine([[-25, 0.02, -18], [-25, 0.02, 120]], chalk);
    makeFieldLine([[25, 0.02, -18], [25, 0.02, 120]], chalk);
    players = {
      linemen: [-2.4, -1.2, 0, 1.2, 2.4].map((x, index) => makeActor({
        jersey: '#b63e2c', pants: '#e5e2d9', helmet: '#20252b', mask: '#c4cbd0',
        num: String(60 + index)
      })),
      front: [-4.3, -1.5, 1.5, 4.3].map((x, index) => makeActor({
        jersey: '#315b89', pants: '#d9dce1', helmet: '#20314b', mask: '#c4cbd0',
        num: String(90 + index)
      })),
      qb: makeActor({ jersey: '#b63e2c', pants: '#e5e2d9', helmet: '#20252b', mask: '#c4cbd0', num: '12' }),
      rb: makeActor({ jersey: '#b63e2c', pants: '#e5e2d9', helmet: '#20252b', mask: '#c4cbd0', num: '28' }),
      fb: makeActor({ jersey: '#b63e2c', pants: '#e5e2d9', helmet: '#20252b', mask: '#c4cbd0', num: '40' }),
      te: makeActor({ jersey: '#b63e2c', pants: '#e5e2d9', helmet: '#20252b', mask: '#c4cbd0', num: 'TE' }),
      receivers: {
        A: makeActor({ jersey: '#b63e2c', pants: '#e5e2d9', helmet: '#20252b', mask: '#c4cbd0', num: 'A' }),
        B: makeActor({ jersey: '#b63e2c', pants: '#e5e2d9', helmet: '#20252b', mask: '#c4cbd0', num: 'B' }),
        C: makeActor({ jersey: '#b63e2c', pants: '#e5e2d9', helmet: '#20252b', mask: '#c4cbd0', num: 'C' })
      }
    };
    for (const [id, actor] of Object.entries(players.receivers)) addReceiverLabel(actor, id);
    for (const actor of [
      ...players.linemen, ...players.front, players.qb, players.rb, players.fb, players.te,
      ...Object.values(players.receivers)
    ]) actor.g.visible = false;
    football = makeFootball();
    football.visible = false;
    makeFirstPersonArms();
    runtime.renderer.render(scene, camera);
  }

  function resetActor(actor, x, z, visible = true) {
    actor.g.visible = visible;
    actor.g.position.set(x, 0, z);
    actor.g.rotation.set(0, 0, 0);
    for (const limb of [actor.legL, actor.legR, actor.armL, actor.armR]) limb.rotation.set(0, 0, 0);
  }

  function physicalX(value) {
    return (50 - value) * 0.18;
  }

  function setupSceneForPlay(play) {
    const formation = formationFor(play);
    players.linemen.forEach((actor, index) => resetActor(actor, [-2.4, -1.2, 0, 1.2, 2.4][index], 17.1));
    players.front.forEach((actor, index) => resetActor(actor, [-4.3, -1.5, 1.5, 4.3][index], 14.4));
    resetActor(players.qb, 0, 20.5);
    resetActor(players.rb, physicalX(formation.rbX ?? 50), 23.2, formation.rbX != null);
    resetActor(players.fb, physicalX(formation.fbX ?? 50), 22.8, formation.fbX != null);
    resetActor(players.te, physicalX(formation.teX ?? 50), 17.3, formation.teX != null);
    for (const id of ['A', 'B', 'C']) {
      const x = physicalX(receiverX(formation, id));
      resetActor(players.receivers[id], x, 17.3);
      players.receivers[id].g.rotation.y = Math.PI;
    }
    for (const actor of [...players.linemen, players.qb, players.rb, players.fb, players.te]) {
      actor.g.rotation.y = Math.PI;
    }
    players.qb.g.position.x = 0.65;
    football.visible = true;
    football.position.set(0, 1.08, 16.8);
    football.rotation.set(0.25, 0, 0.35);
  }

  function sizeViewport() {
    if (!runtime || runtime.renderer.domElement.parentElement !== elements.field) return;
    const rect = elements.field.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    runtime.renderer.setSize(rect.width, rect.height, false);
    camera.aspect = rect.width / rect.height;
    camera.updateProjectionMatrix();
  }

  function ease(value) {
    const t = Math.max(0, Math.min(1, value));
    return t * t * (3 - 2 * t);
  }

  function routeDestination(play, id) {
    const formation = formationFor(play);
    const startX = physicalX(receiverX(formation, id));
    const route = play.routes[id];
    if (route === 'crossLeft') return { x: 1.5, z: 4 };
    if (route === 'crossRight') return { x: -1.5, z: 4 };
    if (route === 'outLeft') return { x: startX + 3.8, z: 8 };
    if (route === 'outRight') return { x: startX - 3.8, z: 8 };
    return { x: startX, z: -4 };
  }

  function runCycle(actor, amount) {
    const swing = Math.sin(amount * Math.PI * 8) * 0.52;
    actor.legL.rotation.x = swing;
    actor.legR.rotation.x = -swing;
    actor.armL.rotation.x = -swing * 0.7;
    actor.armR.rotation.x = swing * 0.7;
  }

  function animateRun(play, u) {
    const qb = players.qb;
    const rb = players.rb;
    const formation = formationFor(play);
    const runStart = new runtime.THREE.Vector3(physicalX(formation.rbX ?? 50), 0, 23.2);
    const gapX = { left: 2.5, middle: 0, right: -2.5 }[play.target];
    const handoff = ease((u - 0.2) / 0.34);
    const drive = ease((u - 0.43) / 0.57);
    const counterFake = play.action === 'counter' ? (1 - ease(u / 0.46)) * 1.2 : 0;
    qb.g.position.x = 0.65 + (play.action === 'counter' ? counterFake : 0);
    qb.g.position.z = 20.5 - ease(u / 0.8) * 0.35;
    qb.g.rotation.y = Math.PI + Math.sin(u * Math.PI) * (play.target === 'left' ? -0.22 : 0.22);
    qb.armR.rotation.x = -0.25 - handoff * 1.1;
    qb.armL.rotation.x = -0.1 - handoff * 0.8;
    rb.g.position.set(
      runStart.x + (gapX - runStart.x) * drive - counterFake * 0.6,
      0,
      runStart.z + (10 - runStart.z) * drive
    );
    runCycle(rb, drive);
    const qbBall = new runtime.THREE.Vector3(qb.g.position.x, 1.55, qb.g.position.z - 0.18);
    const rbBall = new runtime.THREE.Vector3(rb.g.position.x, 1.55, rb.g.position.z - 0.18);
    if (u < 0.2) {
      football.position.lerpVectors(new runtime.THREE.Vector3(0, 1.08, 16.8), qbBall, ease(u / 0.2));
    } else if (u < 0.54) {
      football.position.lerpVectors(qbBall, rbBall, handoff);
    } else {
      football.position.copy(rbBall);
    }
  }

  function animatePass(play, u) {
    const qb = players.qb;
    const isPlayAction = play.action === 'playAction';
    const retreat = play.action === 'quick' ? 0.65 : 1.55;
    const drop = ease((u - (isPlayAction ? 0.3 : 0.05)) / (isPlayAction ? 0.45 : 0.48));
    const fakeHandoff = isPlayAction
      ? ease((u - 0.2) / 0.12) * (1 - ease((u - 0.33) / 0.14))
      : 0;
    qb.g.position.x = 0.65;
    qb.g.position.z = 20.5 + retreat * drop;
    qb.g.rotation.y = Math.PI + (isPlayAction ? Math.sin(Math.min(1, u / 0.34) * Math.PI) * 0.3 : 0);
    const cock = ease((u - 0.3) / 0.28);
    const release = ease((u - 0.58) / 0.12);
    qb.armR.rotation.x = -0.15 - fakeHandoff * 0.9 + cock * 1.5 + release * 1.0;
    qb.armR.rotation.z = -0.2 - release * 0.45;
    qb.armL.rotation.x = -0.15 - release * 0.25;

    const formation = formationFor(play);
    if (isPlayAction && players.rb.g.visible) {
      players.rb.g.position.x = physicalX(formation.rbX ?? 50) + (0.65 - physicalX(formation.rbX ?? 50)) * fakeHandoff * 0.45;
      players.rb.g.position.z = 23.2 - fakeHandoff * 1.6;
      runCycle(players.rb, fakeHandoff * 0.3);
    }
    for (const id of ['A', 'B', 'C']) {
      const actor = players.receivers[id];
      const startX = physicalX(receiverX(formation, id));
      const end = routeDestination(play, id);
      const routeU = ease(u / 0.92);
      actor.g.position.set(startX + (end.x - startX) * routeU, 0, 17.3 + (end.z - 17.3) * routeU);
      runCycle(actor, routeU);
    }
    if (players.rb.g.visible && !isPlayAction) {
      const block = ease(u / 0.25);
      players.rb.g.position.z = 23.2 - block * 0.65;
      runCycle(players.rb, block * 0.25);
    }

    const qbBall = new runtime.THREE.Vector3(qb.g.position.x, 1.62, qb.g.position.z - 0.12);
    const target = players.receivers[play.target].g.position;
    const fakeBall = new runtime.THREE.Vector3(
      players.rb.g.position.x,
      1.55,
      players.rb.g.position.z - 0.18
    );
    if (u < 0.2) {
      football.position.lerpVectors(new runtime.THREE.Vector3(0, 1.08, 16.8), qbBall, ease(u / 0.2));
    } else if (isPlayAction && u < 0.34) {
      football.position.lerpVectors(qbBall, fakeBall, ease((u - 0.2) / 0.14));
    } else if (isPlayAction && u < 0.48) {
      football.position.lerpVectors(fakeBall, qbBall, ease((u - 0.34) / 0.14));
    } else if (u < 0.6) {
      football.position.copy(qbBall);
    } else {
      const flight = ease((u - 0.6) / 0.4);
      football.position.set(
        qbBall.x + (target.x - qbBall.x) * flight,
        qbBall.y + (target.y + 1.35 - qbBall.y) * flight + Math.sin(flight * Math.PI) * 2.5,
        qbBall.z + (target.z - qbBall.z) * flight
      );
    }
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

  function init(options) {
    if (options) {
      if (!options.THREE || !options.renderer || !options.stage || !options.makePlayer) {
        throw new Error('The Mike Check needs the shared 3D renderer, stage, and player builder.');
      }
      runtime = options;
    }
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
    if (!runtime) throw new Error('The Mike Check 3D scene has not been connected to the shared renderer.');
    if (!scene) buildScene();
    if (!viewportObserver && root.ResizeObserver) {
      viewportObserver = new root.ResizeObserver(sizeViewport);
      viewportObserver.observe(elements.field);
    }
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
    if (runtime.renderer.domElement.parentElement !== elements.field) {
      elements.field.appendChild(runtime.renderer.domElement);
    }
    phase = 'intro';
    elements.intro.hidden = false;
    elements.game.hidden = true;
    elements.decision.hidden = false;
    elements.summary.hidden = true;
    root.requestAnimationFrame(sizeViewport);
  }

  function exit() {
    if (!runtime || !elements || runtime.renderer.domElement.parentElement === runtime.stage) return;
    runtime.stage.insertBefore(runtime.renderer.domElement, runtime.stage.firstChild);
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
    sizeViewport();
    renderRound();
  }

  function renderRound() {
    const play = series[index];
    if (!play) throw new Error('The simulated defensive series is missing its next snap.');
    phase = 'watch';
    watchElapsed = 0;
    current = { play, readChoice: null, assignmentChoice: null };
    elements.snap.textContent = `Snap ${index + 1} of ${series.length}`;
    elements.totals.textContent = `Stops ${totals.stops} · Yards allowed ${totals.yards}`;
    elements.field.hidden = false;
    elements.decision.hidden = false;
    elements.field.setAttribute('aria-label', 'First-person view from middle linebacker, watching the quarterback and offense.');
    setupSceneForPlay(play);
    elements.question.textContent = 'Watch the quarterback';
    elements.clue.textContent = 'Track the ball and the quarterback’s actions. The call appears after the play unfolds.';
    elements.clue.hidden = false;
    elements.choices.hidden = true;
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
    elements.field.setAttribute('aria-label', play.type === 'run'
      ? 'First-person view after a run, with the running back carrying the ball.'
      : 'First-person view after a pass, with receivers moving downfield.');
    elements.question.textContent = play.type === 'run'
      ? 'Fill the correct run gap'
      : 'Which receiver is your man in coverage?';
    elements.clue.textContent = difficulty === 'rookie'
      ? play.assignmentHint
      : difficulty === 'pro'
        ? play.type === 'run' ? 'Read the back’s path and fill the gap.' : 'Read the receiver routes and choose your coverage assignment.'
        : 'Make your assignment from what you saw.';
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

  function update(dt) {
    if (!runtime || !scene || !camera) return;
    if (phase === 'watch' && current) {
      watchElapsed += dt;
      const duration = DIFFICULTIES[difficulty].seconds;
      const progress = Math.min(1, watchElapsed / duration);
      if (current.play.type === 'run') animateRun(current.play, progress);
      else animatePass(current.play, progress);
      if (progress >= 1) {
        phase = 'read';
        elements.question.textContent = 'Run or pass?';
        elements.clue.textContent = 'What did the quarterback do with the ball?';
        elements.choices.hidden = false;
        elements.question.focus();
      }
    }
    syncPlayers();
    runtime.renderer.render(scene, camera);
  }

  function syncPlayers() {
    if (!players) return;
    const line = new Set([...players.linemen, ...players.front]);
    const stance = phase === 'watch' ? 1 - ease(watchElapsed / 0.45) : 0;
    for (const actor of [...line, players.qb, players.rb, players.fb, players.te, ...Object.values(players.receivers)]) {
      if (!actor.sync || !actor.g.visible) continue;
      const crouch = line.has(actor) ? 0.35 + 0.55 * stance : 0.18;
      actor.sync(line.has(actor) ? 0.25 + 0.6 * stance : 0.1, crouch);
    }
  }

  const api = {
    createSeries,
    resolveRead,
    resolveAssignment,
    init,
    enter,
    exit,
    update,
    key
  };
  return api;
});
