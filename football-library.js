window.POV_FOOTBALL_LIBRARY = [
  {
    id: "helmet-catch",
    title: "Super Bowl XLII · The Helmet Catch",
    blurb: "New York trails by four with 2:39 left and the ball at its own 17. Play the whole game-winning drive; the Helmet Catch is the featured moment.",
    source: "nflverse play-by-play: 2007_21_NYG_NE. Situation and result are historical; coverage and routes are reconstructed.",
    offenseCode: "NYG",
    defenseCode: "NE",
    homeCode: "NE",
    awayCode: "NYG",
    homeScore: 14,
    awayScore: 10,
    offenseColor: "#0b2265",
    offenseAccent: "#c8c8c8",
    defenseColor: "#002244",
    players: {
      smith: ["Steve Smith", 12, "WR"],
      burress: ["Plaxico Burress", 17, "WR"],
      tyree: ["David Tyree", 85, "WR"],
      toomer: ["Amani Toomer", 81, "WR"],
      bradshaw: ["Ahmad Bradshaw", 44, "RB"]
    },
    drive: {
      start: { quarter: 4, clock: "2:39", down: 1, togo: 10, yl: 83 },
      featuredSnap: 7,
      finishType: "touchdown",
      postTouchdownPoints: 1,
      conversionNote: "The historical extra point is credited automatically.",
      goal: "Score the game-winning touchdown. The real Giants drive ended with a touchdown and extra point.",
      historicalOutcome: "Game-winning touchdown and extra point.",
      snaps: [
        { clock: "2:39", down: 1, togo: 10, yl: 83, result: "Amani Toomer caught an 11-yard pass." },
        { clock: "2:09", down: 1, togo: 10, yl: 72, result: "Plaxico Burress was targeted on an incomplete pass." },
        { clock: "2:04", down: 2, togo: 10, yl: 72, result: "Plaxico Burress was targeted on an incomplete pass." },
        { clock: "1:59", down: 3, togo: 10, yl: 72, result: "Amani Toomer caught a 9-yard pass." },
        { clock: "1:34", down: 4, togo: 1, yl: 63, result: "Brandon Jacobs ran for 2 yards and a first down." },
        { clock: "1:28", down: 1, togo: 10, yl: 61, result: "Eli Manning scrambled for 5 yards." },
        { clock: "1:20", down: 2, togo: 5, yl: 56, result: "David Tyree was targeted on an incomplete pass." },
        { clock: "1:15", down: 3, togo: 5, yl: 56, result: "David Tyree caught the 32-yard Helmet Catch.", featured: true },
        { clock: "0:59", down: 1, togo: 10, yl: 24, result: "Eli Manning was sacked for a 1-yard loss." },
        { clock: "0:51", down: 2, togo: 11, yl: 25, result: "David Tyree was targeted on an incomplete pass." },
        { clock: "0:45", down: 3, togo: 11, yl: 25, result: "Steve Smith caught a 12-yard pass and went out of bounds." },
        { clock: "0:39", down: 1, togo: 10, yl: 13, result: "Plaxico Burress caught a 13-yard touchdown pass." }
      ]
    },
    plays: [{
      quarter: 4, clock: "1:15", down: 3, togo: 5, yl: 56,
      cov: "COVER_3", rush: 4, press: false, ttt: 2.4, win: 2,
      historicalResult: "Eli Manning to David Tyree for 32 yards — the Helmet Catch.",
      def: [
        "DE Osi Umenyiora", "DE Justin Tuck", "DT Fred Robbins", "DT Barry Cofield",
        "LB Adalius Thomas", "LB Mike Vrabel", "LB Junior Seau",
        "CB Asante Samuel", "CB Ellis Hobbs", "CB Randall Gay",
        "S Rodney Harrison", "S James Sanders"
      ],
      off: [
        { k: "smith", x: -21, z: -0.6, r: "SLANT" },
        { k: "burress", x: -8, z: -1.2, r: "GO" },
        { k: "tyree", x: 4.4, z: -0.8, r: "POST", d: 24 },
        { k: "toomer", x: 20, z: -0.6, r: "CORNER" },
        { k: "bradshaw", x: 1.6, z: -5, r: "CHECK" }
      ]
    }]
  },
  {
    id: "fourth-and-26",
    title: "2003 NFC Divisional Playoff · Fourth-and-26",
    blurb: "Philadelphia trails by three with 2:21 left. Play the tying drive from its own 20; fourth-and-26 is the featured moment.",
    source: "nflverse play-by-play: 2003_19_GB_PHI. Situation and result are historical; coverage and routes are reconstructed.",
    offenseCode: "PHI",
    defenseCode: "GB",
    homeCode: "PHI",
    awayCode: "GB",
    homeScore: 14,
    awayScore: 17,
    offenseColor: "#004c54",
    offenseAccent: "#c0c0c0",
    defenseColor: "#203731",
    players: {
      mitchell: ["Freddie Mitchell", 84, "WR"],
      owens: ["Terrell Owens", 81, "WR"],
      pinkston: ["Todd Pinkston", 87, "WR"],
      lewis: ["Chad Lewis", 89, "TE"],
      westbrook: ["Brian Westbrook", 36, "RB"]
    },
    drive: {
      start: { quarter: 4, clock: "2:21", down: 1, togo: 10, yl: 80 },
      featuredSnap: 4,
      finishType: "fieldGoal",
      postTouchdownPoints: 1,
      conversionNote: "A standard extra point is assumed after a hypothetical touchdown.",
      goal: "Reach field-goal range to tie the game. The real Eagles drive ended with a 37-yard field goal.",
      historicalOutcome: "A 37-yard field goal tied the game and sent it to overtime.",
      snaps: [
        { clock: "2:21", down: 1, togo: 10, yl: 80, result: "Duce Staley ran for 22 yards." },
        { clock: "2:00", down: 1, togo: 10, yl: 58, result: "Donovan McNabb's pass was incomplete." },
        { clock: "1:57", down: 2, togo: 10, yl: 58, result: "Donovan McNabb was sacked for a 16-yard loss." },
        { clock: "1:18", down: 3, togo: 26, yl: 74, result: "Chris Lewis was targeted on an incomplete pass." },
        { clock: "1:12", down: 4, togo: 26, yl: 74, result: "Freddie Mitchell caught a 28-yard pass on fourth-and-26.", featured: true },
        { clock: "0:52", down: 1, togo: 5, yl: 41, result: "Freddie Mitchell caught a 9-yard pass." },
        { clock: "0:35", down: 1, togo: 10, yl: 32, result: "Donovan McNabb spiked the ball to stop the clock." },
        { clock: "0:34", down: 2, togo: 10, yl: 32, result: "Donovan McNabb scrambled for 3 yards." },
        { clock: "0:25", down: 3, togo: 7, yl: 29, result: "Todd Pinkston caught a 10-yard pass and went out of bounds." },
        { clock: "0:22", down: 1, togo: 10, yl: 19, result: "Todd Pinkston was targeted on an incomplete pass." },
        { clock: "0:17", down: 2, togo: 10, yl: 19, result: "James Thrash was targeted on an incomplete pass." }
      ]
    },
    plays: [{
      quarter: 4, clock: "1:12", down: 4, togo: 26, yl: 74,
      cov: "COVER_3", rush: 4, press: false, ttt: 2.3, win: 1,
      historicalResult: "Donovan McNabb to Freddie Mitchell for 28 yards on fourth-and-26.",
      def: [
        "DE Kabeer Gbaja-Biamila", "DE Aaron Kampman", "DT Grady Jackson", "DT Gilbert Brown",
        "LB Nick Barnett", "LB Na'il Diggs", "LB Hannibal Navies",
        "CB Al Harris", "CB Ahmad Carroll", "CB Mike McKenzie",
        "S Darren Sharper", "S Antuan Edwards"
      ],
      off: [
        { k: "pinkston", x: -21, z: -0.6, r: "GO" },
        { k: "owens", x: -8, z: -1.2, r: "POST", d: 20 },
        { k: "mitchell", x: 4.4, z: -0.8, r: "IN/DIG", d: 24 },
        { k: "lewis", x: 20, z: -0.6, r: "CORNER" },
        { k: "westbrook", x: 1.6, z: -5, r: "CHECK" }
      ]
    }]
  },
  {
    id: "goal-line-interception",
    title: "Super Bowl XLIX · The Goal-Line Interception",
    blurb: "Seattle trails by four with 2:02 left and the ball at its own 20. Play the drive to the goal line; the infamous interception is the featured moment.",
    source: "nflverse play-by-play: 2014_21_NE_SEA. Situation and interception are historical; coverage and routes are reconstructed.",
    offenseCode: "SEA",
    defenseCode: "NE",
    homeCode: "NE",
    awayCode: "SEA",
    homeScore: 28,
    awayScore: 24,
    offenseColor: "#002244",
    offenseAccent: "#69be28",
    defenseColor: "#002244",
    players: {
      kearse: ["Jermaine Kearse", 15, "WR"],
      baldwin: ["Doug Baldwin", 89, "WR"],
      lockette: ["Ricardo Lockette", 83, "WR"],
      willson: ["Luke Willson", 82, "TE"],
      lynch: ["Marshawn Lynch", 24, "RB"]
    },
    drive: {
      start: { quarter: 4, clock: "2:02", down: 1, togo: 10, yl: 80 },
      featuredSnap: 6,
      finishType: "interception",
      postTouchdownPoints: 1,
      conversionNote: "A standard extra point is assumed after a hypothetical touchdown.",
      goal: "Find the go-ahead touchdown. The real Seahawks drive ended with an interception at the 1-yard line.",
      historicalOutcome: "Seattle reached the 1-yard line, then threw the game-ending interception.",
      snaps: [
        { clock: "2:02", down: 1, togo: 10, yl: 80, result: "Marshawn Lynch caught a 31-yard pass." },
        { clock: "1:55", down: 1, togo: 10, yl: 49, result: "Jermaine Kearse was targeted on an incomplete pass." },
        { clock: "1:50", down: 2, togo: 10, yl: 49, result: "Chris Matthews was targeted on an incomplete pass." },
        { clock: "1:41", down: 3, togo: 10, yl: 49, result: "Ricardo Lockette caught an 11-yard pass." },
        { clock: "1:14", down: 1, togo: 10, yl: 38, result: "Jermaine Kearse caught a 33-yard pass to the 5." },
        { clock: "1:06", down: 1, togo: 5, yl: 5, result: "Marshawn Lynch ran for 4 yards to the 1." },
        { clock: "0:26", down: 2, togo: 1, yl: 1, result: "Russell Wilson's pass was intercepted by Malcolm Butler.", featured: true }
      ]
    },
    plays: [{
      quarter: 4, clock: "0:26", down: 2, togo: 1, yl: 1,
      cov: "COVER_1", rush: 4, press: false, ttt: 1.8, win: 3,
      historicalResult: "Russell Wilson's pass intended for Ricardo Lockette was intercepted by Malcolm Butler.",
      def: [
        "DE Chandler Jones", "DE Rob Ninkovich", "DT Vince Wilfork", "DT Sealver Siliga",
        "LB Jamie Collins", "LB Dont'a Hightower", "LB Akeem Ayers",
        "CB Darrelle Revis", "CB Brandon Browner", "CB Logan Ryan",
        "S Devin McCourty", "S Patrick Chung"
      ],
      off: [
        { k: "kearse", x: -21, z: -0.6, r: "SLANT" },
        { k: "baldwin", x: -8, z: -1.2, r: "QUICK OUT", d: 1 },
        { k: "lockette", x: 4.4, z: -0.8, r: "SLANT", d: 1 },
        { k: "willson", x: 20, z: -0.6, r: "SEAM" },
        { k: "lynch", x: 1.6, z: -5, r: "BLOCK" }
      ]
    }]
  },
  {
    id: "super-bowl-li-comeback",
    title: "Super Bowl LI · New England's comeback",
    blurb: "New England trails 28–20 with 3:30 left at its own 9. Play the tying drive; the third-and-10 completion to Chris Hogan is the featured moment.",
    source: "nflverse play-by-play: 2016_21_NE_ATL. Situation and result are historical; coverage and routes are reconstructed.",
    offenseCode: "NE",
    defenseCode: "ATL",
    homeCode: "ATL",
    awayCode: "NE",
    homeScore: 28,
    awayScore: 20,
    offenseColor: "#002244",
    offenseAccent: "#c60c30",
    defenseColor: "#a71930",
    players: {
      edelman: ["Julian Edelman", 11, "WR"],
      hogan: ["Chris Hogan", 15, "WR"],
      amendola: ["Danny Amendola", 80, "WR"],
      mitchell: ["Malcolm Mitchell", 19, "WR"],
      white: ["James White", 28, "RB"]
    },
    drive: {
      start: { quarter: 4, clock: "3:30", down: 1, togo: 10, yl: 91 },
      featuredSnap: 2,
      finishType: "touchdown",
      postTouchdownPoints: 2,
      conversionNote: "The historical successful two-point conversion is credited automatically.",
      goal: "Score the touchdown that tied the game. The historical two-point conversion is credited automatically after a touchdown.",
      historicalOutcome: "Touchdown plus a successful two-point conversion tied the game.",
      snaps: [
        { clock: "3:30", down: 1, togo: 10, yl: 91, result: "James White was targeted on an incomplete pass." },
        { clock: "3:24", down: 2, togo: 10, yl: 91, result: "Chris Hogan was targeted on an incomplete pass." },
        { clock: "3:17", down: 3, togo: 10, yl: 91, result: "Chris Hogan caught a 16-yard pass to keep the drive alive.", featured: true },
        { clock: "2:38", down: 1, togo: 10, yl: 75, result: "Julian Edelman was targeted on an incomplete pass." },
        { clock: "2:34", down: 2, togo: 10, yl: 75, result: "Malcolm Mitchell caught an 11-yard pass." },
        { clock: "2:28", down: 1, togo: 10, yl: 64, result: "Julian Edelman caught a 23-yard pass." },
        { clock: "2:03", down: 1, togo: 10, yl: 41, result: "Danny Amendola caught a 20-yard pass." },
        { clock: "1:57", down: 1, togo: 10, yl: 21, result: "James White caught a 13-yard pass." },
        { clock: "1:25", down: 1, togo: 8, yl: 8, result: "James White caught a 7-yard pass to the 1." },
        { clock: "1:00", down: 2, togo: 1, yl: 1, result: "James White ran for the tying touchdown." }
      ]
    },
    plays: [{
      quarter: 4, clock: "3:17", down: 3, togo: 10, yl: 91,
      cov: "COVER_3", rush: 4, press: false, ttt: 2.1, win: 2,
      historicalResult: "Tom Brady to Chris Hogan for 16 yards, keeping the comeback drive alive.",
      def: [
        "DE Vic Beasley", "DE Adrian Clayborn", "DT Grady Jarrett", "DT Jonathan Babineaux",
        "LB Deion Jones", "LB De'Vondre Campbell", "LB Paul Worrilow",
        "CB Robert Alford", "CB Jalen Collins", "CB Brian Poole",
        "S Keanu Neal", "S Ricardo Allen"
      ],
      off: [
        { k: "edelman", x: -21, z: -0.6, r: "SLANT" },
        { k: "mitchell", x: -8, z: -1.2, r: "CURL", d: 9 },
        { k: "hogan", x: 4.4, z: -0.8, r: "IN/DIG", d: 12 },
        { k: "amendola", x: 20, z: -0.6, r: "QUICK OUT", d: 7 },
        { k: "white", x: 1.6, z: -5, r: "TEXAS/ANGLE" }
      ]
    }]
  },
  {
    id: "minneapolis-miracle",
    title: "Minneapolis Miracle · Diggs walks it off",
    blurb: "Minnesota trails by one with 25 seconds left at its own 20. Play the final drive; the Minneapolis Miracle is the featured moment.",
    source: "nflverse play-by-play: 2017_19_NO_MIN. Situation and result are historical; coverage and routes are reconstructed.",
    offenseCode: "MIN",
    defenseCode: "NO",
    homeCode: "MIN",
    awayCode: "NO",
    homeScore: 23,
    awayScore: 24,
    offenseColor: "#4f2683",
    offenseAccent: "#ffc62f",
    defenseColor: "#d3bc8d",
    players: {
      diggs: ["Stefon Diggs", 14, "WR"],
      thielen: ["Adam Thielen", 19, "WR"],
      rudolph: ["Kyle Rudolph", 82, "TE"],
      wright: ["Jarius Wright", 17, "WR"],
      mckinnon: ["Jerick McKinnon", 21, "RB"]
    },
    drive: {
      start: { quarter: 4, clock: "0:25", down: 1, togo: 15, yl: 80 },
      featuredSnap: 3,
      finishType: "touchdown",
      postTouchdownPoints: 0,
      conversionNote: "The historical two-point try failed, so no conversion points are added.",
      goal: "Score the walk-off touchdown. The real Vikings touchdown won the game; their two-point try failed.",
      historicalOutcome: "Stefon Diggs scored a 61-yard walk-off touchdown; the two-point try failed.",
      snaps: [
        { clock: "0:25", down: 1, togo: 15, yl: 80, result: "Stefon Diggs caught a 19-yard pass to reach the Vikings' 39." },
        { clock: "0:18", down: 1, togo: 10, yl: 61, result: "Jarius Wright was targeted on an incomplete pass." },
        { clock: "0:14", down: 2, togo: 10, yl: 61, result: "Jerick McKinnon was targeted on an incomplete pass." },
        { clock: "0:10", down: 3, togo: 10, yl: 61, result: "Stefon Diggs caught a 61-yard walk-off touchdown.", featured: true }
      ]
    },
    plays: [{
      quarter: 4, clock: "0:10", down: 3, togo: 10, yl: 61,
      cov: "COVER_3", rush: 4, press: false, ttt: 2.0, win: 1,
      historicalResult: "Case Keenum to Stefon Diggs for a 61-yard walk-off touchdown.",
      def: [
        "DE Cameron Jordan", "DE Alex Okafor", "DT Sheldon Rankins", "DT David Onyemata",
        "LB Craig Robertson", "LB A.J. Klein", "LB Manti Te'o",
        "CB Marshon Lattimore", "CB Ken Crawley", "CB P.J. Williams",
        "S Marcus Williams", "S Vonn Bell"
      ],
      off: [
        { k: "wright", x: -21, z: -0.6, r: "GO" },
        { k: "thielen", x: -8, z: -1.2, r: "POST", d: 28 },
        { k: "diggs", x: 4.4, z: -0.8, r: "GO" },
        { k: "rudolph", x: 20, z: -0.6, r: "CORNER" },
        { k: "mckinnon", x: 1.6, z: -5, r: "CHECK" }
      ]
    }]
  }
];
