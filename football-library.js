window.POV_FOOTBALL_LIBRARY = [
  {
    id: "helmet-catch",
    title: "Super Bowl XLII · The Helmet Catch",
    blurb: "New York trails by four with 1:15 left. On third-and-five, Eli Manning finds David Tyree for 32 yards.",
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
    blurb: "Philadelphia trails by three with 1:12 left and needs 26 yards to stay alive. Donovan McNabb finds Freddie Mitchell for 28.",
    source: "nflverse play-by-play: 2003_19_GB_PHI. Situation and result are historical; coverage and routes are reconstructed.",
    offenseCode: "PHI",
    defenseCode: "GB",
    homeCode: "PHI",
    awayCode: "GB",
    homeScore: 17,
    awayScore: 14,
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
    blurb: "Seattle trails by four with 26 seconds left, facing second-and-goal at New England's one. Russell Wilson has one snap to find the end zone.",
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
    blurb: "New England trails Atlanta 28–20 with 3:17 left. On third-and-ten, Tom Brady finds Chris Hogan for 16 yards.",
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
    blurb: "Minnesota trails New Orleans by one with ten seconds left. On third-and-ten, Case Keenum launches a 61-yard touchdown to Stefon Diggs.",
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
