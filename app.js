const STORAGE_KEY = "personal-productivity-v1";
const WEIGHT_SEED_VERSION = 2;

const categories = ["work", "personal", "spiritual", "social"];

const STARTING_WEIGHT_DATA = [
  ["2026-05-17", 187.8], ["2026-05-18", 186.8],
  ["2026-05-19", 184.2], ["2026-05-20", 185.6],
  ["2026-05-21", 186.0], ["2026-05-22", 187.0],
  ["2026-05-23", 187.6], ["2026-05-24", 188.6],
  ["2026-05-25", 189.6], ["2026-05-26", 188.0],
  ["2026-05-27", 188.0], ["2026-05-28", 188.0],
  ["2026-05-29", 189.0], ["2026-05-30", 190.0],
  ["2026-05-31", 190.0], ["2026-06-01", 190.0],
  ["2026-06-02", 190.0], ["2026-06-03", 189.0],
  ["2026-06-04", 189.0], ["2026-06-05", 190.0],
  ["2026-06-06", 190.0], ["2026-06-07", 191.0],
  ["2026-06-13", 189.0], ["2026-07-01", 192.0],
  ["2026-07-06", 191.0], ["2026-07-09", 188.0],
  ["2026-07-18", 190.0], ["2026-07-22", 186.0],
  ["2026-07-25", 188.0], ["2026-07-28", 192.0]
].map(([date, value]) => ({ date, value }));

const STARTING_WEIGHT_GOAL = {
  value: 179.0,
  date: "2026-08-18"
};

// Bible Timeline periods from the Bible in a Year reading plan.
// These colors are web-friendly approximations of the reading-plan colors.
const BIBLE_PERIODS = [
  { name: "Early World", graphLabel: "Early World", startDay: 1, endDay: 5, color: "#69B9C4" },
  { name: "Patriarchs", graphLabel: "Patriarchs", startDay: 6, endDay: 26, color: "#7D0F58" },
  { name: "Egypt and Exodus", graphLabel: "Egypt & Exodus", startDay: 27, endDay: 51, color: "#D64138" },
  { name: "Desert Wanderings", graphLabel: "Desert Wanderings", startDay: 52, endDay: 80, color: "#DCC07B" },
  { name: "Conquest and Judges", graphLabel: "Conquest & Judges", startDay: 81, endDay: 98, color: "#35A356" },
  { name: "Messianic Checkpoint", graphLabel: "Checkpoint", startDay: 99, endDay: 105, color: "#B99A2C" },
  { name: "Royal Kingdom", graphLabel: "Royal Kingdom", startDay: 106, endDay: 153, color: "#4E3A96" },
  { name: "Messianic Checkpoint", graphLabel: "Checkpoint", startDay: 154, endDay: 161, color: "#B99A2C" },
  { name: "Divided Kingdom", graphLabel: "Divided Kingdom", startDay: 162, endDay: 183, color: "#242223" },
  { name: "Exile", graphLabel: "Exile", startDay: 184, endDay: 257, color: "#8CB5DF" },
  { name: "Messianic Checkpoint", graphLabel: "Checkpoint", startDay: 258, endDay: 266, color: "#B99A2C" },
  { name: "Return", graphLabel: "Return", startDay: 267, endDay: 281, color: "#F7D326" },
  { name: "Maccabean Revolt", graphLabel: "Maccabean Revolt", startDay: 282, endDay: 312, color: "#DF7D29" },
  { name: "Messianic Fulfillment", graphLabel: "Fulfillment", startDay: 313, endDay: 321, color: "#B99A2C" },
  { name: "The Church", graphLabel: "The Church", startDay: 322, endDay: 365, color: "#E8E8E8" }
];

// Daily readings transcribed from the attached official Bible in a Year reading plan.
const BIBLE_READINGS = [{"day":1,"first":"Genesis 1-2","second":"","psalm":"Psalm 19"},{"day":2,"first":"Genesis 3-4","second":"","psalm":"Psalm 104"},{"day":3,"first":"Genesis 5-6","second":"","psalm":"Psalm 136"},{"day":4,"first":"Genesis 7-9","second":"","psalm":"Psalm 1"},{"day":5,"first":"Genesis 10-11","second":"","psalm":"Psalm 2"},{"day":6,"first":"Genesis 12-13","second":"Job 1-2","psalm":"Proverbs 1:1-7"},{"day":7,"first":"Genesis 14-15","second":"Job 3-4","psalm":"Proverbs 1:8-19"},{"day":8,"first":"Genesis 16-17","second":"Job 5-6","psalm":"Proverbs 1:20-33"},{"day":9,"first":"Genesis 18-19","second":"Job 7-8","psalm":"Proverbs 2:1-5"},{"day":10,"first":"Genesis 20-21","second":"Job 9-10","psalm":"Proverbs 2:6-8"},{"day":11,"first":"Genesis 22-23","second":"Job 11-12","psalm":"Proverbs 2:9-15"},{"day":12,"first":"Genesis 24","second":"Job 13-14","psalm":"Proverbs 2:16-19"},{"day":13,"first":"Genesis 25-26","second":"Job 15-16","psalm":"Proverbs 2:20-22"},{"day":14,"first":"Genesis 27-28","second":"Job 17-18","psalm":"Proverbs 3:1-4"},{"day":15,"first":"Genesis 29-30","second":"Job 19-20","psalm":"Proverbs 3:5-8"},{"day":16,"first":"Genesis 31-32","second":"Job 21-22","psalm":"Proverbs 3:9-12"},{"day":17,"first":"Genesis 33-34","second":"Job 23-24","psalm":"Proverbs 3:13-18"},{"day":18,"first":"Genesis 35-36","second":"Job 25-26","psalm":"Proverbs 3:19-24"},{"day":19,"first":"Genesis 37","second":"Job 27-28","psalm":"Proverbs 3:25-27"},{"day":20,"first":"Genesis 38","second":"Job 29-30","psalm":"Proverbs 3:28-32"},{"day":21,"first":"Genesis 39-40","second":"Job 31-32","psalm":"Proverbs 3:33-35"},{"day":22,"first":"Genesis 41-42","second":"Job 33-34","psalm":"Proverbs 4:1-9"},{"day":23,"first":"Genesis 43-44","second":"Job 35-36","psalm":"Proverbs 4:10-19"},{"day":24,"first":"Genesis 45-46","second":"Job 37-38","psalm":"Proverbs 4:20-27"},{"day":25,"first":"Genesis 47-48","second":"Job 39-40","psalm":"Psalm 16"},{"day":26,"first":"Genesis 49-50","second":"Job 41-42","psalm":"Psalm 17"},{"day":27,"first":"Exodus 1-2","second":"Leviticus 1","psalm":"Psalm 44"},{"day":28,"first":"Exodus 3","second":"Leviticus 2-3","psalm":"Psalm 45"},{"day":29,"first":"Exodus 4-5","second":"Leviticus 4","psalm":"Psalm 46"},{"day":30,"first":"Exodus 6-7","second":"Leviticus 5","psalm":"Psalm 47"},{"day":31,"first":"Exodus 8","second":"Leviticus 6","psalm":"Psalm 48"},{"day":32,"first":"Exodus 9","second":"Leviticus 7","psalm":"Psalm 49"},{"day":33,"first":"Exodus 10-11","second":"Leviticus 8","psalm":"Psalm 50"},{"day":34,"first":"Exodus 12","second":"Leviticus 9","psalm":"Psalm 114"},{"day":35,"first":"Exodus 13-14","second":"Leviticus 10","psalm":"Psalm 53"},{"day":36,"first":"Exodus 15-16","second":"Leviticus 11","psalm":"Psalm 71"},{"day":37,"first":"Exodus 17-18","second":"Leviticus 12","psalm":"Psalm 73"},{"day":38,"first":"Exodus 19-20","second":"Leviticus 13","psalm":"Psalm 74"},{"day":39,"first":"Exodus 21","second":"Leviticus 14","psalm":"Psalm 75"},{"day":40,"first":"Exodus 22","second":"Leviticus 15","psalm":"Psalm 76"},{"day":41,"first":"Exodus 23","second":"Leviticus 16","psalm":"Psalm 77"},{"day":42,"first":"Exodus 24","second":"Leviticus 17-18","psalm":"Psalm 78"},{"day":43,"first":"Exodus 25-26","second":"Leviticus 19","psalm":"Psalm 79"},{"day":44,"first":"Exodus 27-28","second":"Leviticus 20","psalm":"Psalm 119:1-88"},{"day":45,"first":"Exodus 29","second":"Leviticus 21","psalm":"Psalm 119:89-176"},{"day":46,"first":"Exodus 30-31","second":"Leviticus 22","psalm":"Psalm 115"},{"day":47,"first":"Exodus 32","second":"Leviticus 23","psalm":"Psalm 80"},{"day":48,"first":"Exodus 33-34","second":"Leviticus 24","psalm":"Psalm 81"},{"day":49,"first":"Exodus 35-36","second":"Leviticus 25","psalm":"Psalm 82"},{"day":50,"first":"Exodus 37-38","second":"Leviticus 26","psalm":"Psalm 83"},{"day":51,"first":"Exodus 39-40","second":"Leviticus 27","psalm":"Psalm 84"},{"day":52,"first":"Numbers 1","second":"Deuteronomy 1","psalm":"Psalm 85"},{"day":53,"first":"Numbers 2","second":"Deuteronomy 2","psalm":"Psalm 87"},{"day":54,"first":"Numbers 3","second":"Deuteronomy 3","psalm":"Psalm 88"},{"day":55,"first":"Numbers 4","second":"Deuteronomy 4","psalm":"Psalm 89"},{"day":56,"first":"Numbers 5","second":"Deuteronomy 5","psalm":"Psalm 90"},{"day":57,"first":"Numbers 6","second":"Deuteronomy 6","psalm":"Psalm 91"},{"day":58,"first":"Numbers 7","second":"Deuteronomy 7","psalm":"Psalm 92"},{"day":59,"first":"Numbers 8-9","second":"Deuteronomy 8","psalm":"Psalm 93"},{"day":60,"first":"Numbers 10","second":"Deuteronomy 9","psalm":"Psalm 10"},{"day":61,"first":"Numbers 11","second":"Deuteronomy 10","psalm":"Psalm 33"},{"day":62,"first":"Numbers 12-13","second":"Deuteronomy 11","psalm":"Psalm 94"},{"day":63,"first":"Numbers 14","second":"Deuteronomy 12","psalm":"Psalm 95"},{"day":64,"first":"Numbers 15","second":"Deuteronomy 13-14","psalm":"Psalm 96"},{"day":65,"first":"Numbers 16","second":"Deuteronomy 15-16","psalm":"Psalm 97"},{"day":66,"first":"Numbers 17","second":"Deuteronomy 17-18","psalm":"Psalm 98"},{"day":67,"first":"Numbers 18","second":"Deuteronomy 19-20","psalm":"Psalm 99"},{"day":68,"first":"Numbers 19-20","second":"Deuteronomy 21","psalm":"Psalm 100"},{"day":69,"first":"Numbers 21","second":"Deuteronomy 22","psalm":"Psalm 102"},{"day":70,"first":"Numbers 22","second":"Deuteronomy 23","psalm":"Psalm 105"},{"day":71,"first":"Numbers 23","second":"Deuteronomy 24-25","psalm":"Psalm 106"},{"day":72,"first":"Numbers 24-25","second":"Deuteronomy 26","psalm":"Psalm 107"},{"day":73,"first":"Numbers 26","second":"Deuteronomy 27","psalm":"Psalm 111"},{"day":74,"first":"Numbers 27-28","second":"Deuteronomy 28","psalm":"Psalm 112"},{"day":75,"first":"Numbers 29-30","second":"Deuteronomy 29","psalm":"Psalm 113"},{"day":76,"first":"Numbers 31","second":"Deuteronomy 30","psalm":"Psalm 116"},{"day":77,"first":"Numbers 32","second":"Deuteronomy 31","psalm":"Psalm 117"},{"day":78,"first":"Numbers 33","second":"Deuteronomy 32","psalm":"Psalm 118"},{"day":79,"first":"Numbers 34","second":"Deuteronomy 33","psalm":"Psalm 120"},{"day":80,"first":"Numbers 35-36","second":"Deuteronomy 34","psalm":"Psalm 121"},{"day":81,"first":"Joshua 1-4","second":"","psalm":"Psalm 123"},{"day":82,"first":"Joshua 5-7","second":"","psalm":"Psalm 125"},{"day":83,"first":"Joshua 8-9","second":"","psalm":"Psalm 126"},{"day":84,"first":"Joshua 10-11","second":"","psalm":"Psalm 128"},{"day":85,"first":"Joshua 12-14","second":"","psalm":"Psalm 129"},{"day":86,"first":"Joshua 15-18","second":"","psalm":"Psalm 130"},{"day":87,"first":"Joshua 19-21","second":"","psalm":"Psalm 131"},{"day":88,"first":"Joshua 22-24","second":"","psalm":"Psalm 132"},{"day":89,"first":"Judges 1-3","second":"Ruth 1","psalm":"Psalm 133"},{"day":90,"first":"Judges 4-5","second":"Ruth 2","psalm":"Psalm 134"},{"day":91,"first":"Judges 6-8","second":"Ruth 3","psalm":"Psalm 135"},{"day":92,"first":"Judges 9-11","second":"Ruth 4","psalm":"Psalm 137"},{"day":93,"first":"Judges 12-15","second":"","psalm":"Psalm 146"},{"day":94,"first":"Judges 16-18","second":"","psalm":"Psalm 147"},{"day":95,"first":"Judges 19-21","second":"","psalm":"Psalm 148"},{"day":96,"first":"1 Samuel 1-2","second":"","psalm":"Psalm 149"},{"day":97,"first":"1 Samuel 3-5","second":"","psalm":"Psalm 150"},{"day":98,"first":"1 Samuel 6-8","second":"","psalm":"Psalm 86"},{"day":99,"first":"John 1-3","second":"","psalm":"Proverbs 5:1-6"},{"day":100,"first":"John 4-6","second":"","psalm":"Proverbs 5:7-14"},{"day":101,"first":"John 7-9","second":"","psalm":"Proverbs 5:15-23"},{"day":102,"first":"John 10-12","second":"","psalm":"Proverbs 6:1-11"},{"day":103,"first":"John 13-15","second":"","psalm":"Proverbs 6:12-19"},{"day":104,"first":"John 16-18","second":"","psalm":"Proverbs 6:20-24"},{"day":105,"first":"John 19-21","second":"","psalm":"Proverbs 6:25-35"},{"day":106,"first":"1 Samuel 9-10","second":"","psalm":"Psalm 50"},{"day":107,"first":"1 Samuel 11-12","second":"","psalm":"Psalm 55"},{"day":108,"first":"1 Samuel 13-14","second":"","psalm":"Psalm 58"},{"day":109,"first":"1 Samuel 15-16","second":"","psalm":"Psalm 61"},{"day":110,"first":"1 Samuel 17","second":"","psalm":"Psalm 12"},{"day":111,"first":"1 Samuel 18-19","second":"","psalm":"Psalm 59"},{"day":112,"first":"1 Samuel 20","second":"","psalm":"Psalm 142"},{"day":113,"first":"1 Samuel 21-22","second":"","psalm":"Psalm 52"},{"day":114,"first":"1 Samuel 23","second":"","psalm":"Psalm 54"},{"day":115,"first":"1 Samuel 24","second":"","psalm":"Psalm 57"},{"day":116,"first":"1 Samuel 25","second":"","psalm":"Psalm 63"},{"day":117,"first":"1 Samuel 26","second":"","psalm":"Psalm 56"},{"day":118,"first":"1 Samuel 27-28","second":"","psalm":"Psalm 34"},{"day":119,"first":"1 Samuel 29-31","second":"","psalm":"Psalm 18"},{"day":120,"first":"2 Samuel 1","second":"1 Chronicles 1","psalm":"Psalm 13"},{"day":121,"first":"2 Samuel 2","second":"1 Chronicles 2","psalm":"Psalm 24"},{"day":122,"first":"2 Samuel 3","second":"1 Chronicles 3-4","psalm":"Psalm 25"},{"day":123,"first":"2 Samuel 4","second":"1 Chronicles 5-6","psalm":"Psalm 26"},{"day":124,"first":"2 Samuel 5","second":"1 Chronicles 7-8","psalm":"Psalm 27"},{"day":125,"first":"2 Samuel 6-7","second":"1 Chronicles 9","psalm":"Psalm 89"},{"day":126,"first":"2 Samuel 8","second":"1 Chronicles 10-11","psalm":"Psalm 60"},{"day":127,"first":"2 Samuel 9","second":"1 Chronicles 12","psalm":"Psalm 28"},{"day":128,"first":"2 Samuel 10","second":"1 Chronicles 13","psalm":"Psalm 31"},{"day":129,"first":"2 Samuel 11","second":"1 Chronicles 14-15","psalm":"Psalm 32"},{"day":130,"first":"2 Samuel 12","second":"1 Chronicles 16","psalm":"Psalm 51"},{"day":131,"first":"2 Samuel 13","second":"1 Chronicles 17","psalm":"Psalm 35"},{"day":132,"first":"2 Samuel 14","second":"1 Chronicles 18","psalm":"Psalm 14"},{"day":133,"first":"2 Samuel 15","second":"1 Chronicles 19-20","psalm":"Psalm 3"},{"day":134,"first":"2 Samuel 16","second":"1 Chronicles 21","psalm":"Psalm 15"},{"day":135,"first":"2 Samuel 17","second":"1 Chronicles 22","psalm":"Psalm 36"},{"day":136,"first":"2 Samuel 18","second":"1 Chronicles 23","psalm":"Psalm 37"},{"day":137,"first":"2 Samuel 19","second":"1 Chronicles 24","psalm":"Psalm 38"},{"day":138,"first":"2 Samuel 20","second":"1 Chronicles 25","psalm":"Psalm 39"},{"day":139,"first":"2 Samuel 21","second":"1 Chronicles 26","psalm":"Psalm 40"},{"day":140,"first":"2 Samuel 22","second":"1 Chronicles 27","psalm":"Psalm 41"},{"day":141,"first":"2 Samuel 23","second":"1 Chronicles 28","psalm":"Psalm 42"},{"day":142,"first":"2 Samuel 24","second":"1 Chronicles 29","psalm":"Psalm 30"},{"day":143,"first":"1 Kings 1","second":"2 Chronicles 1","psalm":"Psalm 43"},{"day":144,"first":"1 Kings 2","second":"2 Chronicles 2-3","psalm":"Psalm 62"},{"day":145,"first":"1 Kings 3","second":"2 Chronicles 4-5","psalm":"Psalm 64"},{"day":146,"first":"1 Kings 4","second":"2 Chronicles 6","psalm":"Psalm 65"},{"day":147,"first":"1 Kings 5","second":"2 Chronicles 7-8","psalm":"Psalm 66"},{"day":148,"first":"1 Kings 6","second":"2 Chronicles 9","psalm":"Psalm 4"},{"day":149,"first":"1 Kings 7","second":"Ecclesiastes 1-3","psalm":"Psalm 5"},{"day":150,"first":"1 Kings 8","second":"Ecclesiastes 4-6","psalm":"Psalm 6"},{"day":151,"first":"1 Kings 9","second":"Ecclesiastes 5-6","psalm":"Psalm 7"},{"day":152,"first":"1 Kings 10","second":"Ecclesiastes 7-9","psalm":"Psalm 8"},{"day":153,"first":"1 Kings 11","second":"Ecclesiastes 10-12","psalm":"Psalm 9"},{"day":154,"first":"Mark 1-2","second":"","psalm":"Psalm 11"},{"day":155,"first":"Mark 3-4","second":"","psalm":"Psalm 20"},{"day":156,"first":"Mark 5-6","second":"","psalm":"Psalm 21"},{"day":157,"first":"Mark 7-8","second":"","psalm":"Psalm 23"},{"day":158,"first":"Mark 9-10","second":"","psalm":"Psalm 29"},{"day":159,"first":"Mark 11-12","second":"","psalm":"Psalm 67"},{"day":160,"first":"Mark 13-14","second":"","psalm":"Psalm 68"},{"day":161,"first":"Mark 15-16","second":"","psalm":"Psalm 22"},{"day":162,"first":"1 Kings 12","second":"2 Chronicles 10-11","psalm":"Song of Solomon 1"},{"day":163,"first":"1 Kings 13","second":"2 Chronicles 12-13","psalm":"Song of Solomon 2"},{"day":164,"first":"1 Kings 14","second":"2 Chronicles 14-15","psalm":"Song of Solomon 3"},{"day":165,"first":"1 Kings 15-16","second":"2 Chronicles 16-17","psalm":"Song of Solomon 4"},{"day":166,"first":"1 Kings 17-18","second":"2 Chronicles 18-19","psalm":"Song of Solomon 5"},{"day":167,"first":"1 Kings 19-20","second":"2 Chronicles 20","psalm":"Song of Solomon 6"},{"day":168,"first":"1 Kings 21","second":"2 Chronicles 21-22","psalm":"Song of Solomon 7"},{"day":169,"first":"1 Kings 22","second":"2 Chronicles 23","psalm":"Song of Solomon 8"},{"day":170,"first":"2 Kings 1","second":"2 Chronicles 24","psalm":"Psalm 69"},{"day":171,"first":"2 Kings 2","second":"2 Chronicles 25","psalm":"Psalm 70"},{"day":172,"first":"2 Kings 3","second":"2 Chronicles 26-27","psalm":"Psalm 72"},{"day":173,"first":"2 Kings 4","second":"2 Chronicles 28","psalm":"Psalm 127"},{"day":174,"first":"2 Kings 5","second":"Hosea 1-3","psalm":"Psalm 101"},{"day":175,"first":"2 Kings 6-7","second":"Hosea 4-7","psalm":"Psalm 103"},{"day":176,"first":"2 Kings 8","second":"Hosea 8-10","psalm":"Psalm 108"},{"day":177,"first":"2 Kings 9","second":"Hosea 11-14","psalm":"Psalm 109"},{"day":178,"first":"2 Kings 10","second":"Amos 1-3","psalm":"Psalm 110"},{"day":179,"first":"2 Kings 11-12","second":"Amos 4-6","psalm":"Psalm 122"},{"day":180,"first":"2 Kings 13-14","second":"Amos 7-9","psalm":"Psalm 124"},{"day":181,"first":"2 Kings 15","second":"Jonah 1-4","psalm":"Psalm 138"},{"day":182,"first":"2 Kings 16","second":"Micah 1-4","psalm":"Psalm 139"},{"day":183,"first":"2 Kings 17","second":"Micah 5-7","psalm":"Psalm 140"},{"day":184,"first":"2 Kings 18","second":"2 Chronicles 29","psalm":"Psalm 141"},{"day":185,"first":"2 Kings 19","second":"2 Chronicles 30","psalm":"Psalm 143"},{"day":186,"first":"2 Kings 20","second":"2 Chronicles 31","psalm":"Psalm 144"},{"day":187,"first":"2 Kings 21","second":"2 Chronicles 32","psalm":"Psalm 145"},{"day":188,"first":"2 Kings 22","second":"2 Chronicles 33","psalm":"Proverbs 7"},{"day":189,"first":"2 Kings 23","second":"2 Chronicles 34","psalm":"Proverbs 8:1-21"},{"day":190,"first":"2 Kings 24","second":"2 Chronicles 35","psalm":"Proverbs 8:22-36"},{"day":191,"first":"2 Kings 25","second":"2 Chronicles 36","psalm":"Proverbs 9:1-6"},{"day":192,"first":"Isaiah 1-2","second":"Tobit 1-2","psalm":"Proverbs 9:7-12"},{"day":193,"first":"Isaiah 3-4","second":"Tobit 3-4","psalm":"Proverbs 9:13-18"},{"day":194,"first":"Isaiah 5-6","second":"Tobit 5-6","psalm":"Proverbs 10:1-4"},{"day":195,"first":"Isaiah 7-8","second":"Tobit 7-9","psalm":"Proverbs 10:5-8"},{"day":196,"first":"Isaiah 9-10","second":"Tobit 10-12","psalm":"Proverbs 10:9-12"},{"day":197,"first":"Isaiah 11-13","second":"Tobit 13-14","psalm":"Proverbs 10:13-16"},{"day":198,"first":"Isaiah 14-15","second":"Joel 1-2","psalm":"Proverbs 10:17-20"},{"day":199,"first":"Isaiah 16-17","second":"Joel 3","psalm":"Proverbs 10:21-24"},{"day":200,"first":"Isaiah 18-20","second":"Nahum 1-2","psalm":"Proverbs 10:25-28"},{"day":201,"first":"Isaiah 21-22","second":"Nahum 3","psalm":"Proverbs 10:29-32"},{"day":202,"first":"Isaiah 23-24","second":"Habakkuk 1-2","psalm":"Proverbs 11:1-4"},{"day":203,"first":"Isaiah 25-27","second":"Habakkuk 3","psalm":"Proverbs 11:5-8"},{"day":204,"first":"Isaiah 28-29","second":"Zephaniah 1-2","psalm":"Proverbs 11:9-12"},{"day":205,"first":"Isaiah 30-31","second":"Zephaniah 3","psalm":"Proverbs 11:13-16"},{"day":206,"first":"Isaiah 32-33","second":"Baruch 1-2","psalm":"Proverbs 11:17-20"},{"day":207,"first":"Isaiah 34-36","second":"Baruch 3-4","psalm":"Proverbs 11:21-24"},{"day":208,"first":"Isaiah 37-38","second":"Baruch 5-6","psalm":"Proverbs 11:25-28"},{"day":209,"first":"Isaiah 39-40","second":"Ezekiel 1","psalm":"Proverbs 11:29-31"},{"day":210,"first":"Isaiah 41-42","second":"Ezekiel 2-3","psalm":"Proverbs 12:1-4"},{"day":211,"first":"Isaiah 43-44","second":"Ezekiel 4-5","psalm":"Proverbs 12:5-8"},{"day":212,"first":"Isaiah 45-46","second":"Ezekiel 6-7","psalm":"Proverbs 12:9-12"},{"day":213,"first":"Isaiah 47-48","second":"Ezekiel 8-9","psalm":"Proverbs 12:13-16"},{"day":214,"first":"Isaiah 49-50","second":"Ezekiel 10-11","psalm":"Proverbs 12:17-20"},{"day":215,"first":"Isaiah 51-52","second":"Ezekiel 12-13","psalm":"Proverbs 12:21-24"},{"day":216,"first":"Isaiah 53-54","second":"Ezekiel 14-15","psalm":"Proverbs 12:25-28"},{"day":217,"first":"Isaiah 55-56","second":"Ezekiel 16","psalm":"Proverbs 13:1-4"},{"day":218,"first":"Isaiah 57-58","second":"Ezekiel 17-18","psalm":"Proverbs 13:5-8"},{"day":219,"first":"Isaiah 59-60","second":"Ezekiel 19","psalm":"Proverbs 13:9-12"},{"day":220,"first":"Isaiah 61-62","second":"Ezekiel 20","psalm":"Proverbs 13:13-16"},{"day":221,"first":"Isaiah 63-64","second":"Ezekiel 21-22","psalm":"Proverbs 13:17-20"},{"day":222,"first":"Isaiah 65","second":"Ezekiel 23-24","psalm":"Proverbs 13:21-25"},{"day":223,"first":"Isaiah 66","second":"Ezekiel 25-26","psalm":"Proverbs 14:1-4"},{"day":224,"first":"Jeremiah 1","second":"Ezekiel 27","psalm":"Proverbs 14:5-8"},{"day":225,"first":"Jeremiah 2","second":"Ezekiel 28","psalm":"Proverbs 14:9-12"},{"day":226,"first":"Jeremiah 3","second":"Ezekiel 29-30","psalm":"Proverbs 14:13-16"},{"day":227,"first":"Jeremiah 4","second":"Ezekiel 31-32","psalm":"Proverbs 14:17-20"},{"day":228,"first":"Jeremiah 5","second":"Ezekiel 33","psalm":"Proverbs 14:21-24"},{"day":229,"first":"Jeremiah 6","second":"Ezekiel 34-35","psalm":"Proverbs 14:25-28"},{"day":230,"first":"Jeremiah 7","second":"Ezekiel 36","psalm":"Proverbs 14:29-32"},{"day":231,"first":"Jeremiah 8","second":"Ezekiel 37-38","psalm":"Proverbs 14:33-35"},{"day":232,"first":"Jeremiah 9","second":"Ezekiel 39","psalm":"Proverbs 15:1-4"},{"day":233,"first":"Jeremiah 10-11","second":"Ezekiel 40","psalm":"Proverbs 15:5-8"},{"day":234,"first":"Jeremiah 12-13","second":"Ezekiel 41-42","psalm":"Proverbs 15:9-12"},{"day":235,"first":"Jeremiah 14-15","second":"Ezekiel 43-44","psalm":"Proverbs 15:13-16"},{"day":236,"first":"Jeremiah 16-17","second":"Ezekiel 45-46","psalm":"Proverbs 15:17-20"},{"day":237,"first":"Jeremiah 18-19","second":"Ezekiel 47-48","psalm":"Proverbs 15:21-24"},{"day":238,"first":"Jeremiah 20-21","second":"Daniel 1-2","psalm":"Proverbs 15:25-28"},{"day":239,"first":"Jeremiah 22","second":"Daniel 3","psalm":"Proverbs 15:29-33"},{"day":240,"first":"Jeremiah 23","second":"Daniel 4-5","psalm":"Proverbs 16:1-4"},{"day":241,"first":"Jeremiah 24-25","second":"Daniel 6-7","psalm":"Proverbs 16:5-8"},{"day":242,"first":"Jeremiah 26-27","second":"Daniel 8-9","psalm":"Proverbs 16:9-12"},{"day":243,"first":"Jeremiah 28-29","second":"Daniel 10-11","psalm":"Proverbs 16:13-16"},{"day":244,"first":"Jeremiah 30","second":"Daniel 12-13","psalm":"Proverbs 16:17-20"},{"day":245,"first":"Jeremiah 31","second":"Daniel 14","psalm":"Proverbs 16:21-24"},{"day":246,"first":"Jeremiah 32","second":"Judith 1-2","psalm":"Proverbs 16:25-28"},{"day":247,"first":"Jeremiah 33-34","second":"Judith 3-5","psalm":"Proverbs 16:29-33"},{"day":248,"first":"Jeremiah 35-36","second":"Judith 6-7","psalm":"Proverbs 17:1-4"},{"day":249,"first":"Jeremiah 37-38","second":"Judith 8-9","psalm":"Proverbs 17:5-8"},{"day":250,"first":"Jeremiah 39-40","second":"Judith 10-11","psalm":"Proverbs 17:9-12"},{"day":251,"first":"Jeremiah 41-42","second":"Judith 12-14","psalm":"Proverbs 17:13-16"},{"day":252,"first":"Jeremiah 43-44","second":"Judith 15-16","psalm":"Proverbs 17:17-20"},{"day":253,"first":"Jeremiah 45-46","second":"Lamentations 1","psalm":"Proverbs 17:21-24"},{"day":254,"first":"Jeremiah 47-48","second":"Lamentations 2","psalm":"Proverbs 18:1-4"},{"day":255,"first":"Jeremiah 49-50","second":"Lamentations 3","psalm":"Proverbs 18:5-8"},{"day":256,"first":"Jeremiah 51","second":"Lamentations 4-5","psalm":"Proverbs 18:9-12"},{"day":257,"first":"Jeremiah 52","second":"Obadiah 1","psalm":"Proverbs 18:13-16"},{"day":258,"first":"Matthew 1-4","second":"","psalm":"Proverbs 18:17-20"},{"day":259,"first":"Matthew 5-7","second":"","psalm":"Proverbs 18:21-24"},{"day":260,"first":"Matthew 8-10","second":"","psalm":"Proverbs 19:1-4"},{"day":261,"first":"Matthew 11-13","second":"","psalm":"Proverbs 19:5-8"},{"day":262,"first":"Matthew 14-17","second":"","psalm":"Proverbs 19:9-12"},{"day":263,"first":"Matthew 18-21","second":"","psalm":"Proverbs 19:13-16"},{"day":264,"first":"Matthew 22-24","second":"","psalm":"Proverbs 19:17-20"},{"day":265,"first":"Matthew 25-26","second":"","psalm":"Proverbs 19:21-24"},{"day":266,"first":"Matthew 27-28","second":"","psalm":"Proverbs 19:25-29"},{"day":267,"first":"Ezra 1-2","second":"Haggai 1-2","psalm":"Proverbs 20:1-3"},{"day":268,"first":"Ezra 3-4","second":"Zechariah 1-3","psalm":"Proverbs 20:4-7"},{"day":269,"first":"Ezra 5-6","second":"Zechariah 4-6","psalm":"Proverbs 20:8-11"},{"day":270,"first":"Ezra 7-8","second":"Zechariah 7-8","psalm":"Proverbs 20:12-15"},{"day":271,"first":"Ezra 9-10","second":"Zechariah 9-11","psalm":"Proverbs 20:16-19"},{"day":272,"first":"Nehemiah 1-2","second":"Zechariah 12-13","psalm":"Proverbs 20:20-22"},{"day":273,"first":"Nehemiah 3","second":"Zechariah 14","psalm":"Proverbs 20:23-26"},{"day":274,"first":"Nehemiah 4-5","second":"Esther 1-2","psalm":"Proverbs 20:27-30"},{"day":275,"first":"Nehemiah 6-7","second":"Esther 3, 13","psalm":"Proverbs 21:1-4"},{"day":276,"first":"Nehemiah 8","second":"Esther 4, 14","psalm":"Proverbs 21:5-8"},{"day":277,"first":"Nehemiah 9","second":"Esther 15, 6-7","psalm":"Proverbs 21:9-12"},{"day":278,"first":"Nehemiah 10","second":"Esther 8, 16","psalm":"Proverbs 21:13-16"},{"day":279,"first":"Nehemiah 11","second":"Esther 9-11","psalm":"Proverbs 21:17-20"},{"day":280,"first":"Nehemiah 12","second":"Esther 10-12","psalm":"Proverbs 21:21-24"},{"day":281,"first":"Nehemiah 13","second":"Malachi 1-4","psalm":"Proverbs 21:25-28"},{"day":282,"first":"1 Maccabees 1","second":"Sirach 1-3","psalm":"Proverbs 21:29-31"},{"day":283,"first":"1 Maccabees 2","second":"Sirach 4-6","psalm":"Proverbs 22:1-4"},{"day":284,"first":"1 Maccabees 3","second":"Sirach 7-9","psalm":"Proverbs 22:5-8"},{"day":285,"first":"1 Maccabees 4","second":"Sirach 10-12","psalm":"Proverbs 22:9-12"},{"day":286,"first":"1 Maccabees 5","second":"Sirach 13-15","psalm":"Proverbs 22:13-16"},{"day":287,"first":"1 Maccabees 6","second":"Sirach 16-18","psalm":"Proverbs 22:17-21"},{"day":288,"first":"1 Maccabees 7","second":"Sirach 19-21","psalm":"Proverbs 22:22-25"},{"day":289,"first":"1 Maccabees 8","second":"Sirach 22-23","psalm":"Proverbs 22:26-29"},{"day":290,"first":"1 Maccabees 9","second":"Sirach 24-25","psalm":"Proverbs 23:1-4"},{"day":291,"first":"1 Maccabees 10","second":"Sirach 26-27","psalm":"Proverbs 23:5-8"},{"day":292,"first":"1 Maccabees 11","second":"Sirach 28-29","psalm":"Proverbs 23:9-12"},{"day":293,"first":"1 Maccabees 12","second":"Sirach 30-31","psalm":"Proverbs 23:13-16"},{"day":294,"first":"1 Maccabees 13","second":"Sirach 32-33","psalm":"Proverbs 23:17-21"},{"day":295,"first":"1 Maccabees 14","second":"Sirach 34-35","psalm":"Proverbs 23:22-25"},{"day":296,"first":"1 Maccabees 15","second":"Sirach 36-37","psalm":"Proverbs 23:26-28"},{"day":297,"first":"1 Maccabees 16","second":"Sirach 38-39","psalm":"Proverbs 23:29-35"},{"day":298,"first":"2 Maccabees 1","second":"Sirach 40-41","psalm":"Proverbs 24:1-7"},{"day":299,"first":"2 Maccabees 2","second":"Sirach 42-44","psalm":"Proverbs 24:8-9"},{"day":300,"first":"2 Maccabees 3","second":"Sirach 45-46","psalm":"Proverbs 24:10-12"},{"day":301,"first":"2 Maccabees 4","second":"Sirach 47-49","psalm":"Proverbs 24:13-16"},{"day":302,"first":"2 Maccabees 5","second":"Sirach 50-51","psalm":"Proverbs 24:17-20"},{"day":303,"first":"2 Maccabees 6","second":"Wisdom 1-2","psalm":"Proverbs 24:21-26"},{"day":304,"first":"2 Maccabees 7","second":"Wisdom 3-4","psalm":"Proverbs 24:27-29"},{"day":305,"first":"2 Maccabees 8","second":"Wisdom 5-6","psalm":"Proverbs 24:30-34"},{"day":306,"first":"2 Maccabees 9","second":"Wisdom 7-8","psalm":"Proverbs 25:1-3"},{"day":307,"first":"2 Maccabees 10","second":"Wisdom 9-10","psalm":"Proverbs 25:4-7"},{"day":308,"first":"2 Maccabees 11","second":"Wisdom 11-12","psalm":"Proverbs 25:8-10"},{"day":309,"first":"2 Maccabees 12","second":"Wisdom 13-14","psalm":"Proverbs 25:11-14"},{"day":310,"first":"2 Maccabees 13","second":"Wisdom 15-16","psalm":"Proverbs 25:15-17"},{"day":311,"first":"2 Maccabees 14","second":"Wisdom 17-18","psalm":"Proverbs 25:18-20"},{"day":312,"first":"2 Maccabees 15","second":"Wisdom 19","psalm":"Proverbs 25:21-23"},{"day":313,"first":"Luke 1-2","second":"","psalm":"Proverbs 25:24-26"},{"day":314,"first":"Luke 3-5","second":"","psalm":"Proverbs 25:27-28"},{"day":315,"first":"Luke 6-8","second":"","psalm":"Proverbs 26:1-3"},{"day":316,"first":"Luke 9-10","second":"","psalm":"Proverbs 26:4-6"},{"day":317,"first":"Luke 11-12","second":"","psalm":"Proverbs 26:7-9"},{"day":318,"first":"Luke 13-16","second":"","psalm":"Proverbs 26:10-12"},{"day":319,"first":"Luke 17-19","second":"","psalm":"Proverbs 26:13-16"},{"day":320,"first":"Luke 20-22:38","second":"","psalm":"Proverbs 26:17-19"},{"day":321,"first":"Luke 22:39-24","second":"","psalm":"Proverbs 26:20-23"},{"day":322,"first":"Acts 1","second":"Romans 1","psalm":"Proverbs 26:24-26"},{"day":323,"first":"Acts 2","second":"Romans 2-3","psalm":"Proverbs 26:27-28"},{"day":324,"first":"Acts 3","second":"Romans 4-5","psalm":"Proverbs 27:1-3"},{"day":325,"first":"Acts 4","second":"Romans 6-7","psalm":"Proverbs 27:4-6"},{"day":326,"first":"Acts 5","second":"Romans 8","psalm":"Proverbs 27:7-9"},{"day":327,"first":"Acts 6","second":"Romans 9-10","psalm":"Proverbs 27:10-12"},{"day":328,"first":"Acts 7","second":"Romans 11-12","psalm":"Proverbs 27:13-14"},{"day":329,"first":"Acts 8","second":"Romans 13-14","psalm":"Proverbs 27:15-17"},{"day":330,"first":"Acts 9","second":"Romans 15-16","psalm":"Proverbs 27:18-20"},{"day":331,"first":"Acts 10","second":"1 Corinthians 1-2","psalm":"Proverbs 27:21-22"},{"day":332,"first":"Acts 11","second":"1 Corinthians 3-4","psalm":"Proverbs 27:23-27"},{"day":333,"first":"Acts 12","second":"1 Corinthians 5-6","psalm":"Proverbs 28:1-3"},{"day":334,"first":"Acts 13","second":"1 Corinthians 7-8","psalm":"Proverbs 28:4-6"},{"day":335,"first":"Acts 14","second":"1 Corinthians 9-10","psalm":"Proverbs 28:7-9"},{"day":336,"first":"Acts 15","second":"1 Corinthians 11-12","psalm":"Proverbs 28:10-12"},{"day":337,"first":"Acts 16","second":"1 Corinthians 13-14","psalm":"Proverbs 28:13-15"},{"day":338,"first":"Acts 17","second":"1 Corinthians 15","psalm":"Proverbs 28:16-18"},{"day":339,"first":"Acts 18","second":"1 Corinthians 16","psalm":"Proverbs 28:19-21"},{"day":340,"first":"Acts 19","second":"2 Corinthians 1-2","psalm":"Proverbs 28:22-24"},{"day":341,"first":"Acts 20","second":"2 Corinthians 3-5","psalm":"Proverbs 28:25-28"},{"day":342,"first":"Acts 21","second":"2 Corinthians 6-8","psalm":"Proverbs 29:1-4"},{"day":343,"first":"Acts 22","second":"2 Corinthians 9-11","psalm":"Proverbs 29:5-7"},{"day":344,"first":"Acts 23","second":"2 Corinthians 12-13","psalm":"Proverbs 29:8-11"},{"day":345,"first":"Acts 24","second":"Galatians 1-3","psalm":"Proverbs 29:12-14"},{"day":346,"first":"Acts 25","second":"Galatians 4-6","psalm":"Proverbs 29:15-17"},{"day":347,"first":"Acts 26","second":"Ephesians 1-3","psalm":"Proverbs 29:18-21"},{"day":348,"first":"Acts 27","second":"Ephesians 4-6","psalm":"Proverbs 29:22-24"},{"day":349,"first":"Acts 28","second":"Philippians 1-2","psalm":"Proverbs 29:25-27"},{"day":350,"first":"James 1-2","second":"Philippians 3-4","psalm":"Proverbs 30: 1-6"},{"day":351,"first":"James 3-5","second":"Colossians 1-2","psalm":"Proverbs 30:7-9"},{"day":352,"first":"1 Peter 1-2","second":"Colossians 3-4","psalm":"Proverbs 30:10-14"},{"day":353,"first":"1 Peter 3-5","second":"1 Thessalonians 1-3","psalm":"Proverbs 30:15-16"},{"day":354,"first":"2 Peter 1-3","second":"1 Thessalonians 4-5","psalm":"Proverbs 30:17-19"},{"day":355,"first":"1 John 1-3","second":"2 Thessalonians 1-3","psalm":"Proverbs 30:20-23"},{"day":356,"first":"1 John 4-5","second":"1 Timothy 1-3","psalm":"Proverbs 30:24-28"},{"day":357,"first":"2 John, 3 John","second":"1 Timothy 4-6","psalm":"Proverbs 30:29-33"},{"day":358,"first":"Jude","second":"2 Timothy 1-2","psalm":"Proverbs 31: 1-7"},{"day":359,"first":"Revelation 1-3","second":"2 Timothy 3-4","psalm":"Proverbs 31:8-9"},{"day":360,"first":"Revelation 4-7","second":"Titus 1-3","psalm":"Proverbs 31:10-15"},{"day":361,"first":"Revelation 8-11","second":"Philemon","psalm":"Proverbs 31:16-18"},{"day":362,"first":"Revelation 12-14","second":"Hebrews 1-4","psalm":"Proverbs 31:19-22"},{"day":363,"first":"Revelation 15-17","second":"Hebrews 5-8","psalm":"Proverbs 31:23-25"},{"day":364,"first":"Revelation 18-20","second":"Hebrews 9-10","psalm":"Proverbs 31:26-29"},{"day":365,"first":"Revelation 21-22","second":"Hebrews 11-13","psalm":"Proverbs 31:30-31"}];



function makeId() {
  return globalThis.crypto?.randomUUID?.() ??
    `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function dateKeyFromDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function todayKey() {
  return dateKeyFromDate(new Date());
}

function endOfCurrentMonthKey() {
  const now = new Date();
  return dateKeyFromDate(new Date(now.getFullYear(), now.getMonth() + 1, 0));
}

function createDefaultData() {
  return {
    goals: [],
    schoolAssignments: [],
    emailReminders: {
      enabled: false,
      endpoint: "",
      token: "",
      recipient: "amcooney@asu.edu",
      timeLabel: "8:00 AM Arizona time",
      lastSyncAt: null
    },
    workClockIns: [],
    workSettings: { clockInGoalMinutes: 540 },
    weights: [],
    weightGoal: { ...STARTING_WEIGHT_GOAL },
    weightSeedVersion: 0,
    book: {
      title: "",
      startPage: 0,
      currentPage: 0,
      totalPages: 0,
      startDate: todayKey(),
      deadline: endOfCurrentMonthKey(),
      history: []
    },
    bible: {
      title: "The Bible in a Year with Fr. Mike Schmitz",
      startDay: 163,
      currentDay: 163,
      totalDays: 365,
      startDate: "2026-07-29",
      deadline: "2027-02-10",
      history: [
        { date: "2026-07-29", day: 163 }
      ]
    },
    dailyLogs: {},
    workouts: [],
    cardioLogs: [],
    updatedAt: null,
    settings: { screenTargetMinutes: 120, weeklyWorkoutGoal: 4 }
  };
}

function loadData() {
  const defaults = createDefaultData();
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return defaults;

  try {
    const parsed = JSON.parse(stored);
    const book = {
      ...defaults.book,
      ...(parsed.book || {}),
      history: Array.isArray(parsed.book?.history) ? parsed.book.history : []
    };

    if (book.history.length === 0 && Number(book.currentPage) > 0) {
      book.history.push({ date: todayKey(), page: Number(book.currentPage) });
    }

    const parsedBible = parsed.bible || {};
    const bible = {
      ...defaults.bible,
      ...parsedBible,
      history: Array.isArray(parsedBible.history)
        ? parsedBible.history
        : [...defaults.bible.history]
    };

    return {
      ...defaults,
      ...parsed,
      goals: Array.isArray(parsed.goals) ? parsed.goals : [],
      schoolAssignments:
      Array.isArray(parsed.schoolAssignments)? parsed.schoolAssignments: [],
      emailReminders: {
        ...defaults.emailReminders,
        ...(parsed.emailReminders || {})
      },
      workClockIns: Array.isArray(parsed.workClockIns) ? parsed.workClockIns : [],
      workSettings: { ...defaults.workSettings, ...(parsed.workSettings || {}) },
      weights: Array.isArray(parsed.weights) ? parsed.weights : [],
      weightGoal: { ...defaults.weightGoal, ...(parsed.weightGoal || {}) },
      book,
      bible,
      dailyLogs: parsed.dailyLogs || {},
      workouts: Array.isArray(parsed.workouts) ? parsed.workouts : [],
      cardioLogs: Array.isArray(parsed.cardioLogs) ? parsed.cardioLogs : [],
      updatedAt: parsed.updatedAt || null,
      settings: { ...defaults.settings, ...(parsed.settings || {}) }
    };
  } catch (error) {
    console.error("Could not read saved data:", error);
    return defaults;
  }
}

let data = loadData();

function saveData() {
  data.updatedAt = new Date().toISOString();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  window.__dialedQueueAutoSync?.();
}

function migrateGoalsToTodos() {
  const existingGoals = Array.isArray(data.goals) ? data.goals : [];

  data.goals = existingGoals
    .filter((goal) =>
      String(goal.title || "").trim().toLowerCase() !==
      "read one book this month"
    )
    .map((goal) => {
      const oldCurrent = Number(goal.current);
      const oldTarget = Number(goal.target);
      const oldGoalWasComplete =
        Number.isFinite(oldCurrent) &&
        Number.isFinite(oldTarget) &&
        oldTarget > 0 &&
        oldCurrent >= oldTarget;

      const completed =
        typeof goal.completed === "boolean"
          ? goal.completed
          : oldGoalWasComplete;

      return {
        id: goal.id || makeId(),
        category: categories.includes(goal.category)
          ? goal.category
          : "personal",
        title: String(goal.title || "Untitled task").trim(),
        deadline: goal.deadline || todayKey(),
        completed,
        completedAt:
          goal.completedAt ||
          (completed ? new Date().toISOString() : null)
      };
    });

  saveData();
}

function migrateWorkClockInData() {
  if (!Array.isArray(data.workClockIns)) {
    data.workClockIns = [];
  }

  data.workClockIns = data.workClockIns
    .filter((entry) =>
      /^\d{4}-\d{2}-\d{2}$/.test(String(entry.date || "")) &&
      Number.isFinite(Number(entry.minutes)) &&
      Number(entry.minutes) >= 0 &&
      Number(entry.minutes) < 1440
    )
    .map((entry) => ({
      date: entry.date,
      minutes: Number(entry.minutes),
      recordedAt: entry.recordedAt || null
    }))
    .sort((a, b) => a.date.localeCompare(b.date));

  if (!data.workSettings || typeof data.workSettings !== "object") {
    data.workSettings = {};
  }

  if (!Number.isFinite(Number(data.workSettings.clockInGoalMinutes))) {
    data.workSettings.clockInGoalMinutes = 540;
  }

  saveData();
}

migrateGoalsToTodos();
migrateWorkClockInData();

function seedWeightData() {
  if (!Array.isArray(data.weights)) data.weights = [];

  // Remove invalid values left by earlier graph versions.
  data.weights = data.weights
    .filter((entry) =>
      /^\d{4}-\d{2}-\d{2}$/.test(entry.date) &&
      Number.isFinite(Number(entry.value)) &&
      Number(entry.value) > 0
    )
    .map((entry) => ({ date: entry.date, value: Number(entry.value) }));

  if (data.weightSeedVersion !== WEIGHT_SEED_VERSION) {
    const existingDates = new Set(data.weights.map((entry) => entry.date));
    for (const entry of STARTING_WEIGHT_DATA) {
      if (!existingDates.has(entry.date)) {
        data.weights.push({ ...entry });
      }
    }
    data.weightSeedVersion = WEIGHT_SEED_VERSION;
  }

  data.weights.sort((a, b) => a.date.localeCompare(b.date));

  if (!Number.isFinite(Number(data.weightGoal?.value)) || !data.weightGoal?.date) {
    data.weightGoal = { ...STARTING_WEIGHT_GOAL };
  }

  saveData();
}

seedWeightData();

function clamp(value, minimum, maximum) {
  return Math.min(Math.max(value, minimum), maximum);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function parseDateKey(dateKey) {
  if (!dateKey) return null;
  const parts = dateKey.split("-").map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
  const [year, month, day] = parts;
  const result = new Date(year, month - 1, day, 12, 0, 0);
  return Number.isNaN(result.getTime()) ? null : result;
}

function createDateRange(startKey, endKey) {
  const start = parseDateKey(startKey);
  const end = parseDateKey(endKey);
  if (!start || !end || end < start) return [];

  const dates = [];
  const current = new Date(start);
  while (current <= end && dates.length < 2000) {
    dates.push(dateKeyFromDate(current));
    current.setDate(current.getDate() + 1);
  }
  return dates;
}

function latestDateKey(...dateKeys) {
  return dateKeys.filter(Boolean).sort().at(-1);
}

function formatChartDate(dateKey) {
  const date = parseDateKey(dateKey);
  if (!date) return dateKey;
  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric"
  }).format(date);
}

function formatLongDate(dateKey) {
  const date = parseDateKey(dateKey);
  if (!date) return dateKey;
  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(date);
}

function plannedValueForDate({
  startValue,
  goalValue,
  startDate,
  goalDate,
  currentDate
}) {
  const start = parseDateKey(startDate);
  const goal = parseDateKey(goalDate);
  const current = parseDateKey(currentDate);
  if (!start || !goal || !current) return startValue;

  const totalTime = goal.getTime() - start.getTime();
  if (totalTime <= 0) return goalValue;

  const elapsed = current.getTime() - start.getTime();
  const progress = clamp(elapsed / totalTime, 0, 1);
  return startValue + (goalValue - startValue) * progress;
}

function upsertHistoryEntry(history, entry, valueProperty) {
  const existing = history.find((item) => item.date === entry.date);
  if (existing) existing[valueProperty] = entry[valueProperty];
  else history.push(entry);
  history.sort((a, b) => a.date.localeCompare(b.date));
}

function getWeekStartKey(dateKey) {
  const date = parseDateKey(dateKey);
  if (!date) return null;
  const daysSinceMonday = (date.getDay() + 6) % 7;
  date.setDate(date.getDate() - daysSinceMonday);
  return dateKeyFromDate(date);
}

function getWeeklyAveragePoints(weights) {
  const groups = new Map();

  [...weights]
    .sort((a, b) => a.date.localeCompare(b.date))
    .forEach((entry) => {
      const weekStart = getWeekStartKey(entry.date);
      if (!weekStart) return;
      if (!groups.has(weekStart)) groups.set(weekStart, []);
      groups.get(weekStart).push(entry);
    });

  return [...groups.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([weekStart, entries]) => ({
      weekStart,
      // Put each weekly-average point on the last recorded date in that week.
      date: entries.at(-1).date,
      value: entries.reduce((sum, entry) => sum + Number(entry.value), 0) / entries.length,
      count: entries.length
    }));
}

/* ---------------- Canvas charts ---------------- */

function workTabIsVisible() {
  return document.querySelector('[data-panel="work"]')?.classList.contains("active");
}

function personalTabIsVisible() {
  return document.querySelector('[data-panel="personal"]')?.classList.contains("active");
}

function spiritualTabIsVisible() {
  return document.querySelector('[data-panel="spiritual"]')?.classList.contains("active");
}

function prepareCanvas(canvas) {
  const rect = canvas.getBoundingClientRect();
  const width = Math.max(320, Math.round(rect.width || canvas.parentElement?.clientWidth || 600));
  const height = Math.max(260, Math.round(rect.height || canvas.parentElement?.clientHeight || 300));
  const ratio = window.devicePixelRatio || 1;

  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  const context = canvas.getContext("2d");
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  return { context, width, height };
}

function clearChart(selector) {
  const canvas = document.querySelector(selector);
  if (!canvas) return;
  const { context, width, height } = prepareCanvas(canvas);
  context.clearRect(0, 0, width, height);
}

function drawLineChart(canvas, {
  labels,
  datasets,
  title,
  yTitle,
  verticalBands = [],
  valueFormatter = (value) => Number(value).toFixed(1)
}) {
  const { context: ctx, width, height } = prepareCanvas(canvas);
  ctx.clearRect(0, 0, width, height);

  const isDark = document.documentElement.classList.contains("dark");
  const titleColor = isDark ? "#f2f2f7" : "#1c1c1e";
  const legendTextColor = isDark ? "#d1d1d6" : "#4b4b50";
  const axisTextColor = isDark ? "#98989d" : "#6e6e73";
  const gridColor = isDark ? "#2c2c2e" : "#dedee3";

  const isChartNumber = (value) =>
    value !== null &&
    value !== undefined &&
    value !== "" &&
    Number.isFinite(Number(value));

  const allValues = datasets.flatMap((dataset) =>
    dataset.data.filter(isChartNumber).map(Number)
  );

  if (labels.length === 0 || allValues.length === 0) return;

  const colors = ["#78a9ff", "#3478f6", "#ff7a00", "#34c759"];

  // Pre-compute value range & left padding so Y-axis title never overlaps tick labels.
  let minimum = Math.min(...allValues);
  let maximum = Math.max(...allValues);
  const rawRange = Math.max(maximum - minimum, 1);
  const margin = Math.max(rawRange * 0.12, 1);
  minimum -= margin;
  maximum += margin;

  ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
  const sampleLabels = [0, 1, 2, 3, 4].map((step) =>
    valueFormatter(maximum - ((maximum - minimum) * step) / 4)
  );
  const maxLabelW = Math.max(...sampleLabels.map((lbl) => ctx.measureText(lbl).width));
  const leftPad = Math.max(60, Math.ceil(maxLabelW + 34));

  // Pre-wrap legend onto multiple rows so it never clips on 390px mobile screens.
  ctx.font = "12px -apple-system, BlinkMacSystemFont, sans-serif";
  const legendRows = [];
  let currentRow = [];
  let rowW = 0;
  const maxLegendW = Math.max(180, width - 28);
  datasets.forEach((dataset, index) => {
    const itemW = 24 + ctx.measureText(dataset.label).width + 16;
    if (currentRow.length > 0 && rowW + itemW > maxLegendW) {
      legendRows.push(currentRow);
      currentRow = [];
      rowW = 0;
    }
    currentRow.push({ dataset, index, itemW });
    rowW += itemW;
  });
  if (currentRow.length) legendRows.push(currentRow);

  const legendStartY = 44;
  const legendRowH = 18;
  const padding = {
    top: legendStartY + legendRows.length * legendRowH + 14,
    right: 20,
    bottom: 50,
    left: leftPad
  };
  const plotWidth = width - padding.left - padding.right;
  const plotHeight = height - padding.top - padding.bottom;

  const xForIndex = (index) =>
    padding.left + (labels.length === 1 ? plotWidth / 2 : (index / (labels.length - 1)) * plotWidth);

  const yForValue = (value) =>
    padding.top + ((maximum - value) / (maximum - minimum)) * plotHeight;

  if (verticalBands.length > 0 && labels.length > 0) {
    const dayWidth = labels.length > 1
      ? plotWidth / (labels.length - 1)
      : plotWidth;

    verticalBands.forEach((band) => {
      if (!Number.isFinite(band.startIndex) || !Number.isFinite(band.endIndex)) return;
      const startIndex = clamp(band.startIndex, 0, labels.length - 1);
      const endIndex = clamp(band.endIndex, 0, labels.length - 1);
      if (endIndex < startIndex) return;

      let left = Math.max(padding.left, xForIndex(startIndex) - dayWidth / 2);
      let right = Math.min(width - padding.right, xForIndex(endIndex) + dayWidth / 2);
      if (right <= left) return;

      ctx.save();
      ctx.globalAlpha = band.opacity ?? 0.22;
      ctx.fillStyle = band.color;
      ctx.fillRect(left, padding.top, right - left, plotHeight);
      ctx.restore();

      if (band.label && right - left >= 42) {
        ctx.save();
        ctx.fillStyle = band.textColor || titleColor;
        ctx.globalAlpha = 0.78;
        ctx.font = "600 10px -apple-system, BlinkMacSystemFont, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        ctx.fillText(band.label, left + (right - left) / 2, padding.top + 7, Math.max(36, right - left - 8));
        ctx.restore();
      }
    });
  }

  // Title
  ctx.font = "600 16px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillStyle = titleColor;
  ctx.textAlign = "center";
  ctx.fillText(title, width / 2, 24);

  // Wrapped centered legend
  ctx.font = "12px -apple-system, BlinkMacSystemFont, sans-serif";
  legendRows.forEach((row, rIdx) => {
    const totalRowW = row.reduce((sum, item) => sum + item.itemW, 0) - 16;
    let legendX = Math.max(14, (width - totalRowW) / 2);
    const y = legendStartY + rIdx * legendRowH;
    row.forEach(({ dataset, index, itemW }) => {
      const color = dataset.color || colors[index % colors.length];
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 2;
      ctx.setLineDash(dataset.dash || []);
      ctx.beginPath();
      ctx.moveTo(legendX, y);
      ctx.lineTo(legendX + 18, y);
      ctx.stroke();
      ctx.setLineDash([]);
      if ((dataset.pointRadius ?? 0) > 0) {
        ctx.beginPath();
        ctx.arc(legendX + 9, y, Math.min(dataset.pointRadius, 3), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = legendTextColor;
      ctx.textAlign = "left";
      ctx.fillText(dataset.label, legendX + 24, y + 4);
      legendX += itemW;
    });
  });

  // Grid & deduplicated Y labels
  ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
  const seenYLabels = new Set();
  for (let step = 0; step <= 4; step += 1) {
    const value = maximum - ((maximum - minimum) * step) / 4;
    const label = valueFormatter(value);
    const y = padding.top + (plotHeight * step) / 4;
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padding.left, y);
    ctx.lineTo(width - padding.right, y);
    ctx.stroke();
    if (!seenYLabels.has(label)) {
      seenYLabels.add(label);
      ctx.fillStyle = axisTextColor;
      ctx.textAlign = "right";
      ctx.fillText(label, padding.left - 8, y + 4);
    }
  }

  // X labels
  const tickCount = Math.min(5, labels.length);
  for (let tick = 0; tick < tickCount; tick += 1) {
    const index = Math.round((tick / Math.max(tickCount - 1, 1)) * (labels.length - 1));
    ctx.fillStyle = axisTextColor;
    ctx.textAlign = "center";
    ctx.fillText(formatChartDate(labels[index]), xForIndex(index), height - 22);
  }

  // Y-axis title positioned cleanly away from tick labels
  ctx.save();
  ctx.translate(13, padding.top + plotHeight / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = axisTextColor;
  ctx.textAlign = "center";
  ctx.fillText(yTitle, 0, 0);
  ctx.restore();

  datasets.forEach((dataset, datasetIndex) => {
    const color = dataset.color || colors[datasetIndex % colors.length];
    const points = dataset.data.map((value, index) => ({
      index,
      value: isChartNumber(value) ? Number(value) : null
    }));

    if (dataset.showLine !== false) {
      ctx.beginPath();
      ctx.strokeStyle = color;
      ctx.lineWidth = dataset.lineWidth ?? 2;
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      ctx.setLineDash(dataset.dash || []);

      let started = false;
      points.forEach((point) => {
        if (point.value === null) return;
        const x = xForIndex(point.index);
        const y = yForValue(point.value);
        if (!started) {
          ctx.moveTo(x, y);
          started = true;
        } else {
          ctx.lineTo(x, y);
        }
      });
      ctx.stroke();
      ctx.setLineDash([]);
    }

    const radius = dataset.pointRadius ?? 0;
    if (radius > 0) {
      ctx.fillStyle = color;
      points.forEach((point) => {
        if (point.value === null) return;
        ctx.beginPath();
        ctx.arc(xForIndex(point.index), yForValue(point.value), radius, 0, Math.PI * 2);
        ctx.fill();
      });
    }
  });
}

/* ---------------- Tabs ---------------- */

const TAB_TITLES = {
  home: "Home",
  tasks: "Tasks",
  work: "Work",
  personal: "Personal",
  training: "Training",
  spiritual: "Faith"
};

const CATEGORY_LABELS = {
  work: "Work",
  personal: "Personal",
  spiritual: "Faith",
  social: "Social"
};

let activeTaskFilter = "all";

const tabButtons = document.querySelectorAll(".tab-button");
const tabPanels = document.querySelectorAll(".tab-panel");
const pageTitle = document.querySelector("#page-title");

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedTab = button.dataset.tab;

    tabButtons.forEach((item) => {
      item.classList.toggle("active", item.dataset.tab === selectedTab);
    });

    tabPanels.forEach((panel) => {
      panel.classList.toggle("active", panel.dataset.panel === selectedTab);
    });

    if (pageTitle) {
      pageTitle.textContent =
        TAB_TITLES[selectedTab] ||
        (selectedTab[0].toUpperCase() + selectedTab.slice(1));
    }

    if (selectedTab === "home") {
      window.setTimeout(() => window.__dialedResizeMorningGlory?.(), 0);
    }

    if (selectedTab === "tasks") {
      renderGoals();
    }

    if (selectedTab === "work") {
      window.setTimeout(renderWorkClockInChart, 0);
    }

    if (selectedTab === "personal") {
      window.setTimeout(() => {
        renderWeightChart();
        renderBookChart();
      }, 0);
    }

    if (selectedTab === "training") {
      window.__dialedRenderTraining?.();
    }

    if (selectedTab === "spiritual") {
      window.setTimeout(renderBibleChart, 0);
    }
  });
});

/* ---------------- Goals / To-do lists ---------------- */

const goalDialog = document.querySelector("#goal-dialog");
const goalForm = document.querySelector("#goal-form");
const goalCategoryHidden = document.querySelector("#goal-category");
const goalCategorySelect = document.querySelector("#goal-category-select");
const taskFilterPills = document.querySelectorAll("#task-filter-pills .filter-pill");

taskFilterPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    activeTaskFilter = pill.dataset.filter || "all";
    taskFilterPills.forEach((item) => {
      const isActive = item === pill;
      item.classList.toggle("active", isActive);
      item.setAttribute("aria-selected", String(isActive));
    });
    renderGoals();
  });
});

goalCategorySelect?.addEventListener("change", () => {
  if (goalCategoryHidden) goalCategoryHidden.value = goalCategorySelect.value;
});

function openGoalDialog(defaultCategory) {
  if (!goalForm || !goalDialog) return;

  goalForm.reset();

  const resolvedCategory = categories.includes(defaultCategory)
    ? defaultCategory
    : "work";

  if (goalCategorySelect) goalCategorySelect.value = resolvedCategory;
  if (goalCategoryHidden) goalCategoryHidden.value = resolvedCategory;

  const deadlineInput = document.querySelector("#goal-deadline");
  if (deadlineInput) deadlineInput.value = todayKey();

  if (!goalDialog.open) {
    goalDialog.showModal();
  }

  window.setTimeout(() => {
    document.querySelector("#goal-title")?.focus();
  }, 0);
}

document.querySelectorAll(".add-goal-button").forEach((button) => {
  button.addEventListener("click", () => {
    const requested =
      button.dataset.category ||
      (activeTaskFilter === "all" ? "work" : activeTaskFilter);
    openGoalDialog(requested);
  });
});

document.querySelector("#cancel-goal")?.addEventListener("click", () => {
  goalDialog?.close();
});

goalForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const category =
    goalCategorySelect?.value ||
    goalCategoryHidden?.value ||
    "work";
  const title = document.querySelector("#goal-title")?.value.trim() || "";
  const deadline = document.querySelector("#goal-deadline")?.value || "";

  if (!categories.includes(category) || !title || !deadline) return;

  data.goals.push({
    id: makeId(),
    category,
    title,
    deadline,
    completed: false,
    completedAt: null
  });

  saveData();
  goalDialog?.close();
  renderGoals();
  renderScore();
});

function toggleGoal(goalId) {
  const goal = data.goals.find((item) => item.id === goalId);
  if (!goal) return;

  goal.completed = !goal.completed;
  goal.completedAt = goal.completed ? new Date().toISOString() : null;

  saveData();
  renderGoals();
  renderScore();
}

function removeGoal(goalId) {
  data.goals = data.goals.filter((item) => item.id !== goalId);
  saveData();
  renderGoals();
  renderScore();
}

function getGoalDueState(goal) {
  if (goal.completed) {
    return { className: "todo-completed", label: "Completed" };
  }

  const daysRemaining = daysBetween(todayKey(), goal.deadline);

  if (daysRemaining < 0) {
    const overdueDays = Math.abs(daysRemaining);
    return {
      className: "todo-overdue",
      label: `${overdueDays} ${overdueDays === 1 ? "day" : "days"} overdue`
    };
  }

  if (daysRemaining === 0) {
    return { className: "todo-today", label: "Due today" };
  }

  if (daysRemaining === 1) {
    return { className: "todo-soon", label: "Due tomorrow" };
  }

  if (daysRemaining <= 3) {
    return { className: "todo-soon", label: `${daysRemaining} days left` };
  }

  if (daysRemaining <= 7) {
    return { className: "todo-week", label: `${daysRemaining} days left` };
  }

  return { className: "todo-later", label: `${daysRemaining} days left` };
}

function buildGoalCardHtml(goal) {
  const state = getGoalDueState(goal);
  const categoryLabel = CATEGORY_LABELS[goal.category] || goal.category;

  return `
    <article class="todo-card ${state.className}">
      <button
        class="todo-toggle"
        data-toggle-goal="${escapeHtml(goal.id)}"
        type="button"
        aria-pressed="${goal.completed}"
        aria-label="${goal.completed ? "Mark incomplete" : "Mark complete"}: ${escapeHtml(goal.title)}"
      >
        <span class="todo-check" aria-hidden="true">
          ${goal.completed ? "✓" : ""}
        </span>

        <span class="todo-copy">
          <strong class="todo-title">${escapeHtml(goal.title)}</strong>

          <span class="todo-details">
            <span class="category-badge">${escapeHtml(categoryLabel)}</span>

            <span class="todo-date">
              Due ${escapeHtml(formatLongDate(goal.deadline))}
            </span>

            <span class="todo-badge">${escapeHtml(state.label)}</span>
          </span>
        </span>
      </button>

      <button
        class="todo-delete"
        data-delete-goal="${escapeHtml(goal.id)}"
        type="button"
        aria-label="Delete ${escapeHtml(goal.title)}"
        title="Delete"
      >
        ×
      </button>
    </article>
  `;
}

function sortGoals(list) {
  return [...list].sort((a, b) => {
    if (Boolean(a.completed) !== Boolean(b.completed)) {
      return Number(Boolean(a.completed)) - Number(Boolean(b.completed));
    }

    const dateComparison = String(a.deadline || "").localeCompare(String(b.deadline || ""));
    return dateComparison !== 0
      ? dateComparison
      : String(a.title || "").localeCompare(String(b.title || ""));
  });
}

function renderGoals() {
  const allGoals = Array.isArray(data.goals) ? data.goals : [];

  const unifiedContainer = document.querySelector("#unified-goals");
  if (unifiedContainer) {
    const filtered = activeTaskFilter === "all"
      ? allGoals
      : allGoals.filter((goal) => goal.category === activeTaskFilter);
    const sorted = sortGoals(filtered);

    if (sorted.length === 0) {
      const label = activeTaskFilter === "all"
        ? "No to-dos yet. Click \"Add to-do\" to create one."
        : `No ${CATEGORY_LABELS[activeTaskFilter] || activeTaskFilter} to-dos yet.`;
      unifiedContainer.innerHTML = `
        <article class="card empty-todo-list">
          ${escapeHtml(label)}
        </article>
      `;
    } else {
      unifiedContainer.innerHTML = sorted.map(buildGoalCardHtml).join("");
    }
  }

  document.querySelectorAll("[data-toggle-goal]").forEach((button) => {
    button.addEventListener("click", () => {
      toggleGoal(button.dataset.toggleGoal);
    });
  });

  document.querySelectorAll("[data-delete-goal]").forEach((button) => {
    button.addEventListener("click", () => {
      removeGoal(button.dataset.deleteGoal);
    });
  });
}

/* ---------------- Work clock-in tracker ---------------- */

const clockInButton = document.querySelector("#clock-in-button");

function clockMinutesFromDate(date) {
  return date.getHours() * 60 + date.getMinutes();
}

function clockMinutesToLabel(minutes) {
  if (!Number.isFinite(Number(minutes))) return "-";

  const safeMinutes = Math.round(clamp(Number(minutes), 0, 1439));
  const hour = Math.floor(safeMinutes / 60);
  const minute = safeMinutes % 60;
  const date = new Date(2000, 0, 1, hour, minute);

  return new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit"
  }).format(date);
}

function formatClockDifference(difference) {
  const roundedDifference = Math.round(difference);

  if (roundedDifference === 0) return "On time";

  const amount = Math.abs(roundedDifference);
  return `${amount} ${amount === 1 ? "minute" : "minutes"} ${
    roundedDifference < 0 ? "early" : "late"
  }`;
}

function averageNumbers(values) {
  if (values.length === 0) return null;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function isWorkday(date = new Date()) {
  const weekday = date.getDay();
  return weekday >= 1 && weekday <= 5;
}

function getCurrentWeekDateKeys(anchorDateKey = todayKey()) {
  const anchor = parseDateKey(anchorDateKey);
  if (!anchor) return [];

  const daysSinceMonday = (anchor.getDay() + 6) % 7;
  anchor.setDate(anchor.getDate() - daysSinceMonday);

  const workdayKeys = [];

  for (let dayIndex = 0; dayIndex < 5; dayIndex += 1) {
    const date = new Date(anchor);
    date.setDate(anchor.getDate() + dayIndex);
    workdayKeys.push(dateKeyFromDate(date));
  }

  return workdayKeys;
}

function getCurrentWeekClockIns() {
  const weekDates = new Set(getCurrentWeekDateKeys());

  return data.workClockIns
    .filter((entry) => weekDates.has(entry.date))
    .sort((a, b) => a.date.localeCompare(b.date));
}

function saveClockInNow() {
  const now = new Date();

  if (!isWorkday(now)) {
    alert("Clock-ins are only tracked Monday through Friday.");
    return;
  }

  const date = todayKey();
  const minutes = clockMinutesFromDate(now);
  const existingEntry = data.workClockIns.find((entry) => entry.date === date);

  if (existingEntry) {
    const shouldReplace = window.confirm(
      `Today's clock-in is currently ${clockMinutesToLabel(existingEntry.minutes)}. ` +
      `Replace it with ${clockMinutesToLabel(minutes)}?`
    );

    if (!shouldReplace) return;

    existingEntry.minutes = minutes;
    existingEntry.recordedAt = now.toISOString();
  } else {
    data.workClockIns.push({
      date,
      minutes,
      recordedAt: now.toISOString()
    });
  }

  data.workClockIns.sort((a, b) => a.date.localeCompare(b.date));
  saveData();
  renderWorkClockIn();
}

function renderWorkClockIn() {
  const todayMessage = document.querySelector("#clock-in-today");
  const summary = document.querySelector("#clock-in-summary");

  if (!todayMessage || !summary) return;

  const goalMinutes = Number(data.workSettings.clockInGoalMinutes);
  const todayEntry = data.workClockIns.find((entry) => entry.date === todayKey());

  if (todayEntry) {
    const todayDifference = todayEntry.minutes - goalMinutes;

    todayMessage.innerHTML = `
      Clocked in today at
      <strong>${clockMinutesToLabel(todayEntry.minutes)}</strong>
      — ${escapeHtml(formatClockDifference(todayDifference))}.
    `;

    if (clockInButton) clockInButton.textContent = "Update time";
  } else {
    todayMessage.textContent = isWorkday()
      ? "You have not clocked in today."
      : "Clock-ins are tracked Monday through Friday.";

    if (clockInButton) clockInButton.textContent = "Clock in";
  }

  const weekEntries = getCurrentWeekClockIns();

  if (weekEntries.length === 0) {
    summary.innerHTML = `
      <p class="secondary-text">
        No Monday–Friday clock-in times have been recorded this week.
        The red line shows your 9:00 AM goal.
      </p>
    `;

    renderWorkClockInChart();
    return;
  }

  const differences = weekEntries.map((entry) => entry.minutes - goalMinutes);
  const earlyEntries = differences.filter((difference) => difference < 0);
  const onTimeEntries = differences.filter((difference) => difference === 0);
  const lateEntries = differences.filter((difference) => difference > 0);
  const earlyOrOnTimeCount = earlyEntries.length + onTimeEntries.length;
  const averageEarly = averageNumbers(earlyEntries.map(Math.abs));
  const averageLate = averageNumbers(lateEntries);

  summary.innerHTML = `
    <div class="clockin-summary-grid">
      <div class="clockin-stat">
        <strong>${earlyOrOnTimeCount}/${weekEntries.length}</strong>
        <small>Early or on time</small>
      </div>

      <div class="clockin-stat">
        <strong>${lateEntries.length}/${weekEntries.length}</strong>
        <small>Late</small>
      </div>

      <div class="clockin-stat">
        <strong>${averageEarly === null ? "-" : `${Math.round(averageEarly)} min`}</strong>
        <small>Average early</small>
      </div>

      <div class="clockin-stat">
        <strong>${averageLate === null ? "-" : `${Math.round(averageLate)} min`}</strong>
        <small>Average late</small>
      </div>
    </div>

    <p class="clockin-week-note">
      Based on ${weekEntries.length} of 5 workdays this week.
    </p>
  `;

  renderWorkClockInChart();
}

function renderWorkClockInChart() {
  if (!workTabIsVisible()) return;

  const canvas = document.querySelector("#clock-in-chart");
  if (!canvas) return;

  const weekDateKeys = getCurrentWeekDateKeys();
  const clockInByDate = new Map(
    data.workClockIns.map((entry) => [entry.date, entry.minutes])
  );
  const goalMinutes = Number(data.workSettings.clockInGoalMinutes);

  drawLineChart(canvas, {
    labels: weekDateKeys,
    datasets: [
      {
        label: "Clock-in time",
        data: weekDateKeys.map((date) => clockInByDate.get(date) ?? null),
        pointRadius: 5,
        lineWidth: 2.5,
        color: "#3478f6"
      },
      {
        label: "9:00 AM goal",
        data: weekDateKeys.map(() => goalMinutes),
        pointRadius: 0,
        lineWidth: 2,
        dash: [7, 5],
        color: "#ff3b30"
      }
    ],
    title: "Monday–Friday clock-in times",
    yTitle: "Arrival time",
    valueFormatter: clockMinutesToLabel
  });
}

clockInButton?.addEventListener("click", saveClockInNow);

/* ---------------- Weight ---------------- */

const weightForm = document.querySelector("#weight-form");

weightForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const entryDate = document.querySelector("#weight-date").value;
  const weight = Number(document.querySelector("#weight-input").value);
  const goalText = document.querySelector("#weight-goal-input").value.trim();
  const goalDate = document.querySelector("#weight-goal-date").value;

  if (!entryDate || !Number.isFinite(weight) || weight <= 0) {
    alert("Enter a valid date and weight.");
    return;
  }

  upsertHistoryEntry(data.weights, { date: entryDate, value: weight }, "value");
  data.weightGoal = {
    value: goalText ? Number(goalText) : null,
    date: goalDate
  };

  saveData();
  renderWeight();
  renderScore();
});

function renderWeight() {
  const summary = document.querySelector("#weight-summary");
  document.querySelector("#weight-date").value ||= todayKey();
  document.querySelector("#weight-goal-input").value = data.weightGoal.value ?? "";
  document.querySelector("#weight-goal-date").value = data.weightGoal.date || "";

  if (data.weights.length === 0) {
    summary.innerHTML = `<p class="secondary-text">No weight entries yet.</p>`;
    clearChart("#weight-chart");
    return;
  }

  data.weights.sort((a, b) => a.date.localeCompare(b.date));
  const first = data.weights[0];
  const latest = data.weights.at(-1);
  const weeklyAverages = getWeeklyAveragePoints(data.weights);
  const latestWeekly = weeklyAverages.at(-1);
  const hasGoal = Number.isFinite(Number(data.weightGoal.value)) && data.weightGoal.date;

  if (document.querySelector("#weight-date").value === latest.date) {
    document.querySelector("#weight-input").value = latest.value;
  }

  if (hasGoal) {
    const goalValue = Number(data.weightGoal.value);
    const plannedToday = plannedValueForDate({
      startValue: first.value,
      goalValue,
      startDate: first.date,
      goalDate: data.weightGoal.date,
      currentDate: latest.date
    });

    const difference = latestWeekly.value - plannedToday;
    const goalIsLower = goalValue < first.value;
    const onTrack = goalIsLower
      ? latestWeekly.value <= plannedToday
      : latestWeekly.value >= plannedToday;

    summary.innerHTML = `
      <div class="status-grid">
        <div class="status-item"><strong>${latest.value.toFixed(1)}</strong><small>Latest daily</small></div>
        <div class="status-item"><strong>${latestWeekly.value.toFixed(1)}</strong><small>Weekly average</small></div>
        <div class="status-item"><strong>${goalValue.toFixed(1)}</strong><small>Goal</small></div>
      </div>
      <p class="tracking-status">
        <strong>${onTrack ? "On or ahead of the planned path" : "Behind the planned path"}</strong><br>
        Planned value for ${formatLongDate(latest.date)}: ${plannedToday.toFixed(1)}.<br>
        The weekly average is ${Math.abs(difference).toFixed(1)} ${difference >= 0 ? "above" : "below"} the planned value.
      </p>
    `;
  } else {
    summary.innerHTML = `
      <div class="status-grid">
        <div class="status-item"><strong>${latest.value.toFixed(1)}</strong><small>Latest daily</small></div>
        <div class="status-item"><strong>${latestWeekly.value.toFixed(1)}</strong><small>Weekly average</small></div>
        <div class="status-item"><strong>-</strong><small>No goal set</small></div>
      </div>
    `;
  }

  renderWeightChart();
}

function renderWeightChart() {
  if (!personalTabIsVisible()) return;

  const canvas = document.querySelector("#weight-chart");
  if (!canvas || data.weights.length === 0) return;

  const sortedWeights = [...data.weights].sort((a, b) => a.date.localeCompare(b.date));
  const first = sortedWeights[0];
  const latest = sortedWeights.at(-1);
  const hasGoal = Number.isFinite(Number(data.weightGoal.value)) && data.weightGoal.date;
  const endDate = latestDateKey(latest.date, hasGoal ? data.weightGoal.date : latest.date);
  const dateKeys = createDateRange(first.date, endDate);

  const dailyByDate = new Map(sortedWeights.map((entry) => [entry.date, entry.value]));
  const weeklyByDate = new Map(
    getWeeklyAveragePoints(sortedWeights).map((entry) => [entry.date, entry.value])
  );

  const datasets = [
    {
      label: "Daily weight",
      data: dateKeys.map((date) => dailyByDate.get(date) ?? null),
      showLine: false,
      pointRadius: 2,
      color: "#78a9ff"
    },
    {
      label: "Weekly average",
      data: dateKeys.map((date) => weeklyByDate.get(date) ?? null),
      pointRadius: 3,
      lineWidth: 3,
      color: "#3478f6"
    }
  ];

  if (hasGoal) {
    const goalValue = Number(data.weightGoal.value);
    datasets.push({
      label: "Planned path",
      data: dateKeys.map((date) => plannedValueForDate({
        startValue: first.value,
        goalValue,
        startDate: first.date,
        goalDate: data.weightGoal.date,
        currentDate: date
      })),
      pointRadius: 0,
      lineWidth: 2,
      dash: [7, 5],
      color: "#ff7a00"
    });

    datasets.push({
      label: "Goal",
      data: dateKeys.map(() => goalValue),
      pointRadius: 0,
      lineWidth: 1.5,
      dash: [2, 5],
      color: "#34c759"
    });
  }

  drawLineChart(canvas, {
    labels: dateKeys,
    datasets,
    title: "Weekly weight average",
    yTitle: "Weight (lb)",
    valueFormatter: (value) => value.toFixed(1)
  });
}

/* ---------------- Book ---------------- */

const bookForm = document.querySelector("#book-form");

bookForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = document.querySelector("#book-title").value.trim();
  const startPage = Math.max(0, Number(document.querySelector("#book-start-page").value));
  const currentPage = Number(document.querySelector("#current-page").value);
  const totalPages = Number(document.querySelector("#total-pages").value);
  const startDate = document.querySelector("#book-start-date").value;
  const deadline = document.querySelector("#book-deadline").value;

  if (!title || !startDate || !deadline) {
    alert("Enter the title, start date, and finish date.");
    return;
  }

  if (!Number.isFinite(totalPages) || totalPages <= startPage) {
    alert("Total pages must be greater than the starting page.");
    return;
  }

  if (!Number.isFinite(currentPage) || deadline < startDate) {
    alert("Check the current page and finish date.");
    return;
  }

  const changingBooks =
    data.book.title && data.book.title.trim().toLowerCase() !== title.toLowerCase();

  const history = changingBooks ? [] : (Array.isArray(data.book.history) ? data.book.history : []);
  const safeCurrentPage = clamp(currentPage, startPage, totalPages);

  data.book = {
    title,
    startPage,
    currentPage: safeCurrentPage,
    totalPages,
    startDate,
    deadline,
    history
  };

  upsertHistoryEntry(data.book.history, {
    date: todayKey(),
    page: safeCurrentPage
  }, "page");

  saveData();
  renderBook();
});

function renderBook() {
  const container = document.querySelector("#book-summary");
  const book = data.book;

  document.querySelector("#book-title").value = book.title || "";
  document.querySelector("#book-start-page").value = Number(book.startPage) || 0;
  document.querySelector("#current-page").value = Number(book.currentPage) || 0;
  document.querySelector("#total-pages").value = Number(book.totalPages) || "";
  document.querySelector("#book-start-date").value = book.startDate || todayKey();
  document.querySelector("#book-deadline").value = book.deadline || endOfCurrentMonthKey();

  const bookChartContainer = document.querySelector("#book-chart-container");
  if (!book.title || !Number(book.totalPages) || !book.startDate || !book.deadline) {
    container.innerHTML = `<p class="secondary-text">Add your book, current page, start date, and finish date.</p>`;
    if (bookChartContainer) bookChartContainer.hidden = true;
    clearChart("#book-chart");
    return;
  }
  if (bookChartContainer) bookChartContainer.hidden = false;

  const startPage = Number(book.startPage) || 0;
  const currentPage = Number(book.currentPage) || 0;
  const totalPages = Number(book.totalPages);
  const percentage = clamp(((currentPage - startPage) / (totalPages - startPage)) * 100, 0, 100);
  const plannedToday = plannedValueForDate({
    startValue: startPage,
    goalValue: totalPages,
    startDate: book.startDate,
    goalDate: book.deadline,
    currentDate: todayKey()
  });
  const plannedRounded = Math.round(plannedToday);
  const difference = currentPage - plannedRounded;
  const status = difference > 0
    ? `${difference} pages ahead of schedule`
    : difference < 0
      ? `${Math.abs(difference)} pages behind schedule`
      : "Exactly on schedule";

  container.innerHTML = `
    <div class="status-grid">
      <div class="status-item"><strong>${currentPage}</strong><small>Current page</small></div>
      <div class="status-item"><strong>${plannedRounded}</strong><small>Planned today</small></div>
      <div class="status-item"><strong>${totalPages}</strong><small>Goal page</small></div>
    </div>
    <div class="progress-track"><div class="progress-fill" style="width: ${percentage}%"></div></div>
    <p class="tracking-status"><strong>${escapeHtml(status)}</strong><br>${Math.round(percentage)}% complete</p>
  `;

  renderBookChart();
}

function renderBookChart() {
  if (!personalTabIsVisible()) return;

  const canvas = document.querySelector("#book-chart");
  const book = data.book;
  if (!canvas || !book.title || !Number(book.totalPages) || !book.startDate || !book.deadline) return;

  const endDate = latestDateKey(book.deadline, todayKey());
  const dateKeys = createDateRange(book.startDate, endDate);
  const historyByDate = new Map((book.history || []).map((entry) => [entry.date, entry.page]));
  const startPage = Number(book.startPage) || 0;
  const totalPages = Number(book.totalPages);

  drawLineChart(canvas, {
    labels: dateKeys,
    datasets: [
      {
        label: "Actual page",
        data: dateKeys.map((date) => historyByDate.get(date) ?? null),
        pointRadius: 3,
        lineWidth: 3,
        color: "#3478f6"
      },
      {
        label: "Planned page",
        data: dateKeys.map((date) => plannedValueForDate({
          startValue: startPage,
          goalValue: totalPages,
          startDate: book.startDate,
          goalDate: book.deadline,
          currentDate: date
        })),
        pointRadius: 0,
        lineWidth: 2,
        dash: [7, 5],
        color: "#ff7a00"
      },
      {
        label: "Goal",
        data: dateKeys.map(() => totalPages),
        pointRadius: 0,
        lineWidth: 1.5,
        dash: [2, 5],
        color: "#34c759"
      }
    ],
    title: "Reading progress",
    yTitle: "Page",
    valueFormatter: (value) => Math.round(value).toString()
  });
}


/* ---------------- Bible chart interaction ---------------- */

const bibleChartView = {
  mode: "30",
  windowOffset: 0,
  selectedDate: null
};

function addDaysToDateKey(dateKey, amount) {
  const date = parseDateKey(dateKey);
  if (!date) return dateKey;
  date.setDate(date.getDate() + amount);
  return dateKeyFromDate(date);
}

function getBiblePeriodForDay(day) {
  return BIBLE_PERIODS.find((period) => day >= period.startDay && day <= period.endDay) || null;
}

function getBibleReadingForDay(day) {
  return BIBLE_READINGS[day - 1] || null;
}

function getBibleScheduledDayForDate(dateKey, bible) {
  return getBibleOnePerDayTarget(dateKey, bible.deadline, bible.totalDays);
}

function getBibleViewDateKeys(bible) {
  const planStart = bibleDayToScheduleDate(1, bible);
  const planEnd = bibleDayToScheduleDate(bible.totalDays, bible);
  if (!planStart || !planEnd) return [];

  if (bibleChartView.mode === "full") {
    return createDateRange(planStart, planEnd);
  }

  const span = bibleChartView.mode === "90" ? 90 : 30;
  const baseStart = addDaysToDateKey(todayKey(), -7 + bibleChartView.windowOffset * span);
  const baseEnd = addDaysToDateKey(baseStart, span - 1);
  const start = baseStart < planStart ? planStart : baseStart;
  const end = baseEnd > planEnd ? planEnd : baseEnd;
  return createDateRange(start, end);
}

function formatBibleWindowLabel(dateKeys) {
  if (!dateKeys.length) return "";
  return `${formatLongDate(dateKeys[0])} – ${formatLongDate(dateKeys.at(-1))}`;
}

function renderBibleReadingDetails(dateKey) {
  const container = document.querySelector("#bible-reading-details");
  if (!container || !dateKey) return;

  const bible = data.bible;
  const day = getBibleScheduledDayForDate(dateKey, bible);
  const reading = getBibleReadingForDay(day);
  const period = getBiblePeriodForDay(day);
  const actualEntry = bible.history.find((entry) => entry.date === dateKey);

  if (!reading) {
    container.innerHTML = `<p class="secondary-text">No reading-plan entry for this date.</p>`;
    return;
  }

  const secondReading = reading.second
    ? `<div class="bible-reading-item"><small>Second reading</small><strong>${escapeHtml(reading.second)}</strong></div>`
    : "";

  container.innerHTML = `
    <div class="bible-reading-card-header">
      <div>
        <small>${escapeHtml(formatLongDate(dateKey))}</small>
        <h4>Day ${day}</h4>
      </div>
      <span class="bible-period-pill" style="--period-color:${period?.color || '#e5e5ea'}">
        ${escapeHtml(period?.name || "Reading plan")}
      </span>
    </div>
    <div class="bible-reading-grid">
      <div class="bible-reading-item"><small>First reading</small><strong>${escapeHtml(reading.first)}</strong></div>
      ${secondReading}
      <div class="bible-reading-item"><small>Psalm / Proverbs</small><strong>${escapeHtml(reading.psalm)}</strong></div>
    </div>
    <p class="bible-reading-note">
      Scheduled podcast day: <strong>${day}</strong>${actualEntry ? ` • You recorded Day ${Number(actualEntry.day)} on this date.` : ""}
    </p>
  `;
}

function renderBibleUpcomingReadings() {
  const container = document.querySelector("#bible-upcoming-readings");
  if (!container) return;
  const bible = data.bible;
  const dates = createDateRange(todayKey(), addDaysToDateKey(todayKey(), 6));
  container.innerHTML = dates.map((dateKey) => {
    const day = getBibleScheduledDayForDate(dateKey, bible);
    const reading = getBibleReadingForDay(day);
    const period = getBiblePeriodForDay(day);
    if (!reading) return "";
    const readings = [reading.first, reading.second, reading.psalm].filter(Boolean).join(" • ");
    return `
      <button class="bible-upcoming-row" type="button" data-bible-reading-date="${dateKey}">
        <span class="bible-upcoming-date"><strong>${formatChartDate(dateKey)}</strong><small>Day ${day}</small></span>
        <span class="bible-upcoming-copy"><strong>${escapeHtml(period?.name || "")}</strong><small>${escapeHtml(readings)}</small></span>
        <span aria-hidden="true">›</span>
      </button>
    `;
  }).join("");

  container.querySelectorAll("[data-bible-reading-date]").forEach((button) => {
    button.addEventListener("click", () => {
      bibleChartView.selectedDate = button.dataset.bibleReadingDate;
      renderBibleReadingDetails(bibleChartView.selectedDate);
      renderBibleChart();
    });
  });
}

function drawBibleChart(canvas, dateKeys, bible) {
  const { context: ctx, width, height } = prepareCanvas(canvas);
  ctx.clearRect(0, 0, width, height);
  if (!dateKeys.length) return;

  const isDark = document.documentElement.classList.contains("dark");
  const titleColor = isDark ? "#f2f2f7" : "#1c1c1e";
  const axisColor = isDark ? "#98989d" : "#6e6e73";
  const gridColor = isDark ? "rgba(152,152,157,.24)" : "rgba(110,110,115,.22)";
  const todayLineColor = isDark ? "rgba(242,242,247,.55)" : "rgba(28,28,30,.55)";

  const padding = { top: 64, right: 18, bottom: 52, left: 54 };
  const plotWidth = width - padding.left - padding.right;
  const plotHeight = height - padding.top - padding.bottom;
  const yMin = 0;
  const yMax = 365;
  const xForIndex = (index) => padding.left + (dateKeys.length === 1 ? plotWidth / 2 : (index / (dateKeys.length - 1)) * plotWidth);
  const yForValue = (value) => padding.top + ((yMax - value) / (yMax - yMin)) * plotHeight;
  const dayWidth = dateKeys.length > 1 ? plotWidth / (dateKeys.length - 1) : plotWidth;

  // Period bands from the official timeline, mapped onto scheduled calendar dates.
  getBibleTimelineVerticalBands(dateKeys, bible).forEach((band) => {
    let left = xForIndex(band.startIndex) - dayWidth / 2;
    let right = xForIndex(band.endIndex) + dayWidth / 2;
    left = Math.max(padding.left, left);
    right = Math.min(width - padding.right, right);
    ctx.save();
    ctx.globalAlpha = band.fullLabel === "The Church" ? 0.5 : 0.28;
    ctx.fillStyle = band.color;
    ctx.fillRect(left, padding.top, right - left, plotHeight);
    ctx.restore();

    if (right - left > 48) {
      ctx.save();
      ctx.fillStyle = (band.fullLabel === "Divided Kingdom" || isDark) ? "#f2f2f7" : "#1c1c1e";
      ctx.globalAlpha = 0.86;
      ctx.font = "700 10px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText(band.label, left + (right - left) / 2, padding.top + 7, Math.max(40, right - left - 8));
      ctx.restore();
    }
  });

  // Fixed podcast-day axis: 0 to 365.
  const yTicks = [0, 50, 100, 150, 200, 250, 300, 365];
  ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
  yTicks.forEach((tick) => {
    const y = yForValue(tick);
    ctx.strokeStyle = tick === 365 ? "rgba(52,199,89,.6)" : gridColor;
    ctx.lineWidth = tick === 365 ? 1.5 : 1;
    ctx.beginPath();
    ctx.moveTo(padding.left, y);
    ctx.lineTo(width - padding.right, y);
    ctx.stroke();
    ctx.fillStyle = axisColor;
    ctx.textAlign = "right";
    ctx.fillText(String(tick), padding.left - 8, y + 4);
  });

  // X-axis date labels.
  const tickCount = Math.min(bibleChartView.mode === "full" ? 7 : 6, dateKeys.length);
  for (let tick = 0; tick < tickCount; tick += 1) {
    const index = Math.round((tick / Math.max(tickCount - 1, 1)) * (dateKeys.length - 1));
    ctx.fillStyle = axisColor;
    ctx.textAlign = "center";
    ctx.fillText(formatChartDate(dateKeys[index]), xForIndex(index), height - 24);
  }

  // Axis title and chart title.
  ctx.save();
  ctx.translate(15, padding.top + plotHeight / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = "#6e6e73";
  ctx.textAlign = "center";
  ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText("Podcast day", 0, 0);
  ctx.restore();

  ctx.fillStyle = titleColor;
  ctx.font = "700 15px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("Bible in a Year schedule", padding.left, 24);
  ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillStyle = "#6e6e73";
  ctx.fillText("Tap or hover a date to see its readings", padding.left, 42);

  // Planned one-a-day line.
  ctx.strokeStyle = "#ff7a00";
  ctx.lineWidth = 2.25;
  ctx.setLineDash([7, 5]);
  ctx.beginPath();
  dateKeys.forEach((dateKey, index) => {
    const value = getBibleScheduledDayForDate(dateKey, bible);
    const x = xForIndex(index);
    const y = yForValue(value);
    if (index === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.stroke();
  ctx.setLineDash([]);

  // Actual progress history.
  const historyByDate = new Map(bible.history.map((entry) => [entry.date, Number(entry.day)]));
  const actualPoints = dateKeys.map((dateKey, index) => ({ dateKey, index, value: historyByDate.get(dateKey) ?? null })).filter((point) => point.value !== null);
  if (actualPoints.length) {
    ctx.strokeStyle = "#3478f6";
    ctx.lineWidth = 3;
    ctx.beginPath();
    actualPoints.forEach((point, i) => {
      const x = xForIndex(point.index);
      const y = yForValue(point.value);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.fillStyle = "#3478f6";
    actualPoints.forEach((point) => {
      ctx.beginPath();
      ctx.arc(xForIndex(point.index), yForValue(point.value), 4, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  // Today marker.
  const todayIndex = dateKeys.indexOf(todayKey());
  if (todayIndex >= 0) {
    const x = xForIndex(todayIndex);
    ctx.strokeStyle = todayLineColor;
    ctx.lineWidth = 1.25;
    ctx.setLineDash([3, 4]);
    ctx.beginPath();
    ctx.moveTo(x, padding.top);
    ctx.lineTo(x, padding.top + plotHeight);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = titleColor;
    ctx.font = "700 10px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Today", x, padding.top + plotHeight + 18);
  }

  // Selected-date marker and planned-day dot.
  const selectedDate = bibleChartView.selectedDate || todayKey();
  const selectedIndex = dateKeys.indexOf(selectedDate);
  if (selectedIndex >= 0) {
    const x = xForIndex(selectedIndex);
    const plannedDay = getBibleScheduledDayForDate(selectedDate, bible);
    const y = yForValue(plannedDay);
    ctx.strokeStyle = "#5856d6";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([2, 3]);
    ctx.beginPath();
    ctx.moveTo(x, padding.top);
    ctx.lineTo(x, padding.top + plotHeight);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "#5856d6";
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Compact legend.
  const legendY = height - 7;
  ctx.font = "10px -apple-system, BlinkMacSystemFont, sans-serif";
  const legend = [
    ["#3478f6", "Actual"],
    ["#ff7a00", "Schedule"],
    ["#5856d6", "Selected"]
  ];
  let legendX = padding.left;
  legend.forEach(([color, label]) => {
    ctx.fillStyle = color;
    ctx.fillRect(legendX, legendY - 7, 10, 3);
    ctx.fillStyle = "#6e6e73";
    ctx.textAlign = "left";
    ctx.fillText(label, legendX + 14, legendY);
    legendX += 14 + ctx.measureText(label).width + 18;
  });

  canvas.__bibleChartMeta = { dateKeys, padding, plotWidth, plotHeight, xForIndex };
}

function selectBibleChartDateFromPointer(event) {
  const canvas = document.querySelector("#bible-chart");
  const meta = canvas?.__bibleChartMeta;
  if (!canvas || !meta || !meta.dateKeys.length) return;
  const rect = canvas.getBoundingClientRect();
  const x = event.clientX - rect.left;
  if (x < meta.padding.left || x > rect.width - meta.padding.right) return;
  const fraction = clamp((x - meta.padding.left) / meta.plotWidth, 0, 1);
  const index = Math.round(fraction * (meta.dateKeys.length - 1));
  const dateKey = meta.dateKeys[index];
  if (!dateKey) return;
  bibleChartView.selectedDate = dateKey;
  renderBibleReadingDetails(dateKey);
  drawBibleChart(canvas, meta.dateKeys, data.bible);
}

function initializeBibleChartControls() {
  document.querySelectorAll("[data-bible-range]").forEach((button) => {
    button.addEventListener("click", () => {
      bibleChartView.mode = button.dataset.bibleRange;
      bibleChartView.windowOffset = 0;
      bibleChartView.selectedDate = todayKey();
      document.querySelectorAll("[data-bible-range]").forEach((item) => item.classList.toggle("active", item === button));
      renderBibleChart();
    });
  });

  document.querySelector("#bible-prev-window")?.addEventListener("click", () => {
    if (bibleChartView.mode === "full") return;
    bibleChartView.windowOffset -= 1;
    renderBibleChart();
  });
  document.querySelector("#bible-next-window")?.addEventListener("click", () => {
    if (bibleChartView.mode === "full") return;
    bibleChartView.windowOffset += 1;
    renderBibleChart();
  });
  document.querySelector("#bible-today-window")?.addEventListener("click", () => {
    bibleChartView.windowOffset = 0;
    bibleChartView.selectedDate = todayKey();
    renderBibleReadingDetails(todayKey());
    renderBibleChart();
  });

  const canvas = document.querySelector("#bible-chart");
  canvas?.addEventListener("click", selectBibleChartDateFromPointer);
  canvas?.addEventListener("pointermove", (event) => {
    if (event.pointerType === "mouse") selectBibleChartDateFromPointer(event);
  });
}

/* ---------------- Bible in a Year ---------------- */

const bibleForm = document.querySelector("#bible-form");

bibleForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const entryDate = document.querySelector("#bible-entry-date").value;
  const currentDay = Number(document.querySelector("#bible-current-day").value);
  const deadline = document.querySelector("#bible-deadline").value;

  if (!entryDate || !deadline) {
    alert("Enter an update date and a finish date.");
    return;
  }

  if (!Number.isInteger(currentDay) || currentDay < 1 || currentDay > 365) {
    alert("Current day must be a whole number from 1 through 365.");
    return;
  }

  if (deadline < data.bible.startDate) {
    alert("The finish date must be on or after the tracker start date.");
    return;
  }

  upsertHistoryEntry(
    data.bible.history,
    { date: entryDate, day: currentDay },
    "day"
  );

  data.bible.deadline = deadline;
  data.bible.currentDay = Number(data.bible.history.at(-1)?.day ?? currentDay);

  saveData();
  renderBible();
});

function daysBetween(startKey, endKey) {
  const start = parseDateKey(startKey);
  const end = parseDateKey(endKey);

  if (!start || !end) return 0;
  return Math.round((end.getTime() - start.getTime()) / 86400000);
}

function getBibleOnePerDayTarget(dateKey, deadlineKey, totalDays = 365) {
  const daysRemaining = Math.max(0, daysBetween(dateKey, deadlineKey));
  return clamp(totalDays - daysRemaining, 1, totalDays);
}

function renderBible() {
  const summary = document.querySelector("#bible-summary");
  const bible = data.bible;

  if (!summary) return;

  const entryDateInput = document.querySelector("#bible-entry-date");
  const currentDayInput = document.querySelector("#bible-current-day");
  const deadlineInput = document.querySelector("#bible-deadline");

  if (entryDateInput) entryDateInput.value ||= todayKey();
  if (currentDayInput) currentDayInput.value = bible.currentDay;
  if (deadlineInput) deadlineInput.value = bible.deadline;

  const calendarDaysRemaining = Math.max(
    0,
    daysBetween(todayKey(), bible.deadline)
  );

  const shouldBeOnDay = getBibleOnePerDayTarget(
    todayKey(),
    bible.deadline,
    bible.totalDays
  );

  const daysDifference = bible.currentDay - shouldBeOnDay;
  const episodesRemaining = Math.max(0, bible.totalDays - bible.currentDay);
  const catchUpEpisodes = Math.max(0, shouldBeOnDay - bible.currentDay);
  const percentage = clamp(
    (bible.currentDay / bible.totalDays) * 100,
    0,
    100
  );

  let status = "Exactly on the one-a-day schedule";

  if (daysDifference > 0) {
    status = `${daysDifference} ${daysDifference === 1 ? "day" : "days"} ahead`;
  }

  if (daysDifference < 0) {
    const daysBehind = Math.abs(daysDifference);
    status = `${daysBehind} ${daysBehind === 1 ? "day" : "days"} behind`;
  }

  const catchUpMessage = catchUpEpisodes > 0
    ? `<br>Complete ${catchUpEpisodes} extra ${catchUpEpisodes === 1 ? "episode" : "episodes"} to catch up.`
    : "";

  summary.innerHTML = `
    <div class="status-grid">
      <div class="status-item">
        <strong>${bible.currentDay}</strong>
        <small>Current day</small>
      </div>

      <div class="status-item">
        <strong>${shouldBeOnDay}</strong>
        <small>Should be on today</small>
      </div>

      <div class="status-item">
        <strong>${bible.totalDays}</strong>
        <small>Goal day</small>
      </div>
    </div>

    <div class="progress-track">
      <div class="progress-fill" style="width: ${percentage}%"></div>
    </div>

    <p class="tracking-status">
      <strong>${escapeHtml(status)}</strong><br>
      One-a-day calculation: ${bible.totalDays} − ${calendarDaysRemaining}
      days remaining = Day ${shouldBeOnDay}.<br>
      ${episodesRemaining} episodes remaining.
      ${catchUpMessage}<br>
      Finish date: ${formatLongDate(bible.deadline)}.
    </p>
  `;

  renderBibleChart();
}


function bibleDayToScheduleDate(bibleDay, bible) {
  const finishDate = parseDateKey(bible.deadline);
  if (!finishDate) return null;
  const date = new Date(finishDate);
  date.setDate(date.getDate() - (bible.totalDays - bibleDay));
  return dateKeyFromDate(date);
}

function getBibleTimelineVerticalBands(dateKeys, bible) {
  if (!dateKeys.length) return [];
  const firstVisibleDate = dateKeys[0];
  const lastVisibleDate = dateKeys.at(-1);

  return BIBLE_PERIODS.map((period) => {
    const periodStartDate = bibleDayToScheduleDate(period.startDay, bible);
    const periodEndDate = bibleDayToScheduleDate(period.endDay, bible);
    if (!periodStartDate || !periodEndDate) return null;
    if (periodEndDate < firstVisibleDate || periodStartDate > lastVisibleDate) return null;

    const visibleStartDate = periodStartDate < firstVisibleDate ? firstVisibleDate : periodStartDate;
    const visibleEndDate = periodEndDate > lastVisibleDate ? lastVisibleDate : periodEndDate;
    const startIndex = dateKeys.indexOf(visibleStartDate);
    const endIndex = dateKeys.indexOf(visibleEndDate);
    if (startIndex < 0 || endIndex < 0) return null;

    return {
      label: period.graphLabel,
      fullLabel: period.name,
      startIndex,
      endIndex,
      color: period.color
    };
  }).filter(Boolean);
}

function renderBibleChart() {
  if (!spiritualTabIsVisible()) return;
  const canvas = document.querySelector("#bible-chart");
  const bible = data.bible;
  if (!canvas || !bible.deadline) return;

  const dateKeys = getBibleViewDateKeys(bible);
  const label = document.querySelector("#bible-window-label");
  if (label) label.textContent = formatBibleWindowLabel(dateKeys);

  const navDisabled = bibleChartView.mode === "full";
  const prev = document.querySelector("#bible-prev-window");
  const next = document.querySelector("#bible-next-window");
  if (prev) prev.disabled = navDisabled;
  if (next) next.disabled = navDisabled;

  if (!bibleChartView.selectedDate || !dateKeys.includes(bibleChartView.selectedDate)) {
    bibleChartView.selectedDate = dateKeys.includes(todayKey()) ? todayKey() : dateKeys[Math.floor(dateKeys.length / 2)];
  }

  drawBibleChart(canvas, dateKeys, bible);
  renderBibleReadingDetails(bibleChartView.selectedDate);
  renderBibleUpcomingReadings();
}

/* ---------------- Screen Time ---------------- */

const screenTimeForm = document.querySelector("#screen-time-form");

screenTimeForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const totalMinutes = Math.max(0, Number(document.querySelector("#total-screen-minutes").value));
  const productiveMinutes = clamp(
    Number(document.querySelector("#productive-screen-minutes").value),
    0,
    totalMinutes
  );
  const targetMinutes = Math.max(1, Number(document.querySelector("#screen-target-minutes").value));

  data.dailyLogs[todayKey()] = {
    ...data.dailyLogs[todayKey()],
    totalScreenMinutes: totalMinutes,
    productiveScreenMinutes: productiveMinutes
  };
  data.settings.screenTargetMinutes = targetMinutes;

  saveData();
  renderScreenTime();
  renderScore();
});

function getTodayLog() {
  return data.dailyLogs[todayKey()] ?? {
    totalScreenMinutes: 0,
    productiveScreenMinutes: 0
  };
}

function getScreenTimeScore() {
  const log = getTodayLog();
  const nonproductiveMinutes = Math.max(
    0,
    Number(log.totalScreenMinutes || 0) - Number(log.productiveScreenMinutes || 0)
  );
  const target = Number(data.settings.screenTargetMinutes || 120);

  if (nonproductiveMinutes <= target) return 25;
  return clamp(25 * (target / nonproductiveMinutes), 0, 25);
}

function renderScreenTime() {
  const log = getTodayLog();
  const target = Number(data.settings.screenTargetMinutes || 120);

  document.querySelector("#total-screen-minutes").value = log.totalScreenMinutes || "";
  document.querySelector("#productive-screen-minutes").value = log.productiveScreenMinutes || 0;
  document.querySelector("#screen-target-minutes").value = target;

  const nonproductiveMinutes = Math.max(
    0,
    Number(log.totalScreenMinutes || 0) - Number(log.productiveScreenMinutes || 0)
  );

  document.querySelector("#screen-time-summary").innerHTML = `
    <p>Counted as nonproductive: <strong>${nonproductiveMinutes} minutes</strong></p>
    <p class="secondary-text">Screen Time score: ${getScreenTimeScore().toFixed(1)} / 25</p>
  `;
}

/* ---------------- Productivity score ---------------- */

function getMondayDateFromDate(date) {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  return d;
}

function getTrainingWeekStats() {
  const workouts = Array.isArray(data.workouts) ? data.workouts : [];
  const weeklyGoal = clamp(Number(data.settings?.weeklyWorkoutGoal || 4), 1, 7);
  const countsByWeek = new Map();

  workouts.forEach((workout) => {
    if (!workout?.date || !/^\d{4}-\d{2}-\d{2}$/.test(workout.date)) return;
    const parts = workout.date.split("-").map(Number);
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    const weekKey = dateKeyFromDate(getMondayDateFromDate(d));
    countsByWeek.set(weekKey, (countsByWeek.get(weekKey) || 0) + 1);
  });

  const currentMonday = getMondayDateFromDate(new Date());
  const currentWeekKey = dateKeyFromDate(currentMonday);
  const weekCount = countsByWeek.get(currentWeekKey) || 0;

  let streak = 0;
  const cursor = new Date(currentMonday);
  if (weekCount < weeklyGoal) {
    cursor.setDate(cursor.getDate() - 7);
  }
  while ((countsByWeek.get(dateKeyFromDate(cursor)) || 0) >= weeklyGoal) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 7);
  }

  return { weekCount, weeklyGoal, streak, total: workouts.length };
}

function getTrainingScore() {
  const { weekCount, weeklyGoal } = getTrainingWeekStats();
  return clamp((weekCount / weeklyGoal) * 15, 0, 15);
}

function getGoalScore() {
  const today = todayKey();
  const responsibilities = [];

  (Array.isArray(data.goals) ? data.goals : [])
    .filter((goal) => goal.category !== "school")
    .forEach((goal) => {
      if (goal.completed) {
        if (goal.completedAt?.slice(0, 10) === today) responsibilities.push({ completed: true });
      } else if (goal.deadline <= today) {
        responsibilities.push({ completed: false });
      }
    });

  if (!responsibilities.length) return 60;
  return (responsibilities.filter((item) => item.completed).length / responsibilities.length) * 60;
}

function getProductivityScore() {
  const goalScore = getGoalScore();
  const screenScore = getScreenTimeScore();
  const trainingScore = getTrainingScore();
  return {
    goalScore,
    screenScore,
    trainingScore,
    total: Math.round(goalScore + screenScore + trainingScore)
  };
}

function renderScore() {
  window.__dialedRenderHomeGlance?.();
  const score = getProductivityScore();
  document.querySelector("#score-value").textContent = score.total;
  document.querySelector("#review-score").textContent = score.total;
  document.querySelector("#score-breakdown").innerHTML = `
    <div class="score-row"><span>To-do completion</span><strong>${score.goalScore.toFixed(1)} / 60</strong></div>
    <div class="score-row"><span>Screen Time</span><strong>${score.screenScore.toFixed(1)} / 25</strong></div>
    <div class="score-row"><span>Training (weekly pace)</span><strong>${score.trainingScore.toFixed(1)} / 15</strong></div>
  `;
}

const reviewDialog = document.querySelector("#review-dialog");

document.querySelector("#review-button").addEventListener("click", () => {
  renderScore();
  reviewDialog.showModal();
});

document.querySelector("#close-review").addEventListener("click", () => {
  reviewDialog.close();
});

/* ---------------- Service worker ---------------- */

if ("serviceWorker" in navigator) {
  window.addEventListener("load", async () => {
    try {
      await navigator.serviceWorker.register("./sw.js");
    } catch (error) {
      console.error("Service worker registration failed:", error);
    }
  });
}

/* ---------------- Main rendering ---------------- */

function renderDate() {
  document.querySelector("#today-date").textContent = new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric"
  }).format(new Date());
}

function render() {
  renderDate();
  renderGoals();
  renderWorkClockIn();
  renderWeight();
  renderBook();
  renderBible();
  renderScreenTime();
  window.__dialedRenderTraining?.();
  window.__dialedRenderCardio?.();
  window.__dialedRenderHomeGlance?.();
  renderScore();
  const activeTab = document.querySelector(".tab-button.active")?.dataset.tab || "home";
  if (pageTitle) {
    pageTitle.textContent = TAB_TITLES[activeTab] || "Home";
  }
}

window.addEventListener("resize", () => {
  if (!workTabIsVisible() && !personalTabIsVisible() && !spiritualTabIsVisible()) {
    return;
  }

  window.clearTimeout(window.__productivityResizeTimer);
  window.__productivityResizeTimer = window.setTimeout(() => {
    if (workTabIsVisible()) {
      renderWorkClockInChart();
    }

    if (personalTabIsVisible()) {
      renderWeightChart();
      renderBookChart();
    }

    if (spiritualTabIsVisible()) {
      renderBibleChart();
    }
  }, 100);
});

initializeBibleChartControls();
render();

/* ---------------- Theme Toggle & JSON Backup ---------------- */
(function initDashboardControls() {
  const THEME_KEY = "personal-productivity-theme";
  const themeBtn = document.querySelector("#theme-toggle-button");
  const themeLabel = document.querySelector("#theme-toggle-label");
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const exportBtn = document.querySelector("#export-data-button");
  const importBtn = document.querySelector("#import-data-button");
  const importInput = document.querySelector("#import-data-input");

  function applyTheme(theme) {
    const isDark = theme === "dark";
    document.documentElement.classList.toggle("dark", isDark);
    if (themeLabel) {
      themeLabel.textContent = isDark ? "Light mode" : "Dark mode";
    }
    if (themeMeta) {
      themeMeta.setAttribute("content", isDark ? "#111113" : "#f7f7f8");
    }
  }

  const savedTheme = localStorage.getItem(THEME_KEY) || "light";
  applyTheme(savedTheme);

  const mobileThemeBtn = document.querySelector("#mobile-theme-button");
  const mobileExportBtn = document.querySelector("#mobile-export-button");
  const mobileImportBtn = document.querySelector("#mobile-import-button");

  function syncMobileThemeLabel() {
    if (mobileThemeBtn) {
      mobileThemeBtn.textContent = document.documentElement.classList.contains("dark") ? "Light mode" : "Dark mode";
    }
  }
  syncMobileThemeLabel();

  function toggleTheme() {
    const nextTheme = document.documentElement.classList.contains("dark") ? "light" : "dark";
    localStorage.setItem(THEME_KEY, nextTheme);
    applyTheme(nextTheme);
    syncMobileThemeLabel();
    renderWorkClockInChart();
    renderWeightChart();
    renderBookChart();
    renderBibleChart();
    window.__dialedRenderTraining?.();
  }

  themeBtn?.addEventListener("click", toggleTheme);
  mobileThemeBtn?.addEventListener("click", toggleTheme);
  mobileExportBtn?.addEventListener("click", () => exportBtn?.click());
  mobileImportBtn?.addEventListener("click", () => importBtn?.click());

  exportBtn?.addEventListener("click", () => {
    const raw = localStorage.getItem(STORAGE_KEY) || JSON.stringify(data, null, 2);
    const blob = new Blob([raw], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const dateStr = todayKey();
    a.href = url;
    a.download = `dialed-backup-${dateStr}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  importBtn?.addEventListener("click", () => {
    importInput?.click();
  });

  importInput?.addEventListener("change", (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ""));
        if (!parsed || typeof parsed !== "object") {
          throw new Error("Invalid backup format");
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
        data = loadData();
        render();
      } catch (err) {
        alert("Could not import backup: invalid JSON file.");
      }
    };
    reader.readAsText(file);
    importInput.value = "";
  });
})();

/* ---------------- Training / Lifting Tracker ---------------- */
(function initTrainingTracker() {
  const ACTIVE_WORKOUT_KEY = "dialed-active-workout-v1";

  if (!Array.isArray(data.workouts)) {
    data.workouts = [];
  }

  const workoutForm = document.querySelector("#workout-form");
  const workoutTitleInput = document.querySelector("#workout-title");
  const workoutDateInput = document.querySelector("#workout-date");
  const workoutDurationInput = document.querySelector("#workout-duration");
  const workoutNotesInput = document.querySelector("#workout-notes");
  const workoutListEl = document.querySelector("#workout-list");
  const weekStripEl = document.querySelector("#training-week-strip");
  const weekBadgeEl = document.querySelector("#training-week-badge");
  const streakValueEl = document.querySelector("#training-streak-value");
  const totalValueEl = document.querySelector("#training-total-value");
  const weeklyGoalInput = document.querySelector("#training-goal-input");
  const planListEl = document.querySelector("#training-plan-list");
  const startFreestyleBtn = document.querySelector("#start-freestyle-button");

  // Live Workout elements
  const liveCard = document.querySelector("#live-workout-card");
  const liveTitleEl = document.querySelector("#live-workout-title");
  const liveEyebrowEl = document.querySelector("#live-workout-eyebrow");
  const liveTimerEl = document.querySelector("#live-timer");
  const livePauseBtn = document.querySelector("#live-pause-button");
  const liveDiscardBtn = document.querySelector("#live-discard-button");
  const liveBlockPanel = document.querySelector("#live-block-panel");
  const liveBlockNameEl = document.querySelector("#live-block-name");
  const liveBlockRemainingEl = document.querySelector("#live-block-remaining");
  const liveBlockFillEl = document.querySelector("#live-block-fill");
  const liveBlockStripEl = document.querySelector("#live-block-strip");
  const liveExerciseListEl = document.querySelector("#live-exercise-list");
  const liveAddExerciseBtn = document.querySelector("#live-add-exercise-button");
  const liveNotesInput = document.querySelector("#live-notes");
  const liveFinishBtn = document.querySelector("#live-finish-button");
  const restButtons = document.querySelectorAll("[data-rest-seconds]");
  const restStopBtn = document.querySelector("#rest-stop-button");
  const restDisplayEl = document.querySelector("#rest-timer-display");

  // Lift Progress elements
  const liftSelectEl = document.querySelector("#lift-exercise-select");
  const liftMetricButtons = document.querySelectorAll("[data-lift-metric]");
  const liftSummaryEl = document.querySelector("#lift-progress-summary");
  const liftCanvas = document.querySelector("#lift-progress-chart");
  const liftChartContainer = document.querySelector("#lift-chart-container");

  let activeLiftMetric = "weight";
  let liveTickInterval = null;
  let lastBlockIndex = -1;

  const WEEKLY_WORKOUT_PLAN = [
    {
      dayIndex: 0,
      shortDay: "Mon",
      title: "Upper Body Push + StairMaster",
      duration: 70,
      focus: "Push · Cardio",
      blocks: [
        { label: "Lift (Push)", minutes: 45 },
        { label: "StairMaster", minutes: 20 },
        { label: "Cooldown", minutes: 5 }
      ],
      exercises: [
        { name: "Smith Machine Incline Bench Press", target: "4×8–10", sets: 4, reps: 10 },
        { name: "Seated Dumbbell Shoulder Press", target: "3×10", sets: 3, reps: 10 },
        { name: "Machine Chest Press", target: "3×10–12", sets: 3, reps: 12 },
        { name: "Cable Lateral Raises", target: "3×12–15", sets: 3, reps: 15 },
        { name: "Pec Deck Fly", target: "3×12", sets: 3, reps: 12 },
        { name: "Cable Rope Tricep Pushdowns", target: "3×12–15", sets: 3, reps: 15 }
      ],
      notes: [
        "Lift (45 min) — Planet Fitness:",
        "• Smith Machine Incline Bench Press: 4×8–10",
        "• Seated Dumbbell Shoulder Press: 3×10",
        "• Machine Chest Press: 3×10–12",
        "• Cable Lateral Raises: 3×12–15",
        "• Pec Deck Fly: 3×12",
        "• Cable Rope Tricep Pushdowns: 3×12–15",
        "",
        "Cardio (20 min): StairMaster — steady moderate (Level 5–7)",
        "Cooldown (5 min): Chest & shoulder stretch"
      ].join("\n")
    },
    {
      dayIndex: 1,
      shortDay: "Tue",
      title: "StairMaster Intervals + Yoga",
      duration: 65,
      focus: "Cardio · Yoga",
      blocks: [
        { label: "Warmup", minutes: 5 },
        { label: "StairMaster Intervals", minutes: 25 },
        { label: "Cardio Cooldown", minutes: 5 },
        { label: "Yoga Flow", minutes: 30 }
      ],
      exercises: [],
      notes: [
        "Cardio (35 min): StairMaster intervals",
        "• 5 min warmup (Level 4)",
        "• 25 min alternating 2 min hard (Level 7–8) / 2 min easy (Level 4–5)",
        "• 5 min cooldown (Level 3–4)",
        "",
        "Yoga (30 min): Full-body vinyasa + thoracic & hip mobility (down dog, pigeon, lizard lunge, seated twists)"
      ].join("\n")
    },
    {
      dayIndex: 2,
      shortDay: "Wed",
      title: "Upper Body Pull + StairMaster",
      duration: 70,
      focus: "Pull · Cardio",
      blocks: [
        { label: "Lift (Pull)", minutes: 45 },
        { label: "StairMaster", minutes: 20 },
        { label: "Cooldown", minutes: 5 }
      ],
      exercises: [
        { name: "Wide-Grip Lat Pulldown", target: "4×8–10", sets: 4, reps: 10 },
        { name: "Seated Cable Row (Neutral)", target: "3×10–12", sets: 3, reps: 12 },
        { name: "Single-Arm Dumbbell Row", target: "3×10/side", sets: 3, reps: 10 },
        { name: "Cable Face Pulls", target: "3×15", sets: 3, reps: 15 },
        { name: "Reverse Pec Deck", target: "3×12–15", sets: 3, reps: 15 },
        { name: "Dumbbell Alternating Bicep Curls", target: "3×10–12", sets: 3, reps: 12 }
      ],
      notes: [
        "Lift (45 min) — Planet Fitness:",
        "• Wide-Grip Lat Pulldown: 4×8–10",
        "• Seated Cable Row (neutral grip): 3×10–12",
        "• Single-Arm Dumbbell Row: 3×10/side",
        "• Cable Face Pulls: 3×15",
        "• Reverse Pec Deck (rear delts): 3×12–15",
        "• Dumbbell Alternating Bicep Curls: 3×10–12",
        "",
        "Cardio (20 min): StairMaster — steady moderate (Level 5–7)",
        "Cooldown (5 min): Dead hang + lat & bicep stretch"
      ].join("\n")
    },
    {
      dayIndex: 3,
      shortDay: "Thu",
      title: "StairMaster + Core + Yoga",
      duration: 65,
      focus: "Cardio · Yoga",
      blocks: [
        { label: "StairMaster", minutes: 30 },
        { label: "Core", minutes: 10 },
        { label: "Yoga Flow", minutes: 25 }
      ],
      exercises: [
        { name: "Captain's Chair Knee Raises", target: "3×12", sets: 3, reps: 12 },
        { name: "Cable Pallof Press", target: "2×12/side", sets: 2, reps: 12 }
      ],
      notes: [
        "Cardio (30 min): StairMaster — steady climb (Level 5–6)",
        "",
        "Core (10 min):",
        "• Plank: 3×45s",
        "• Captain's Chair Knee Raises: 3×12",
        "• Cable Pallof Press: 2×12/side",
        "",
        "Yoga (25 min): Hip flexor, hamstring & lower-back mobility (prep for Leg Day)"
      ].join("\n")
    },
    {
      dayIndex: 4,
      shortDay: "Fri",
      title: "Legs + StairMaster",
      duration: 75,
      focus: "Legs · Cardio",
      blocks: [
        { label: "Lift (Legs)", minutes: 50 },
        { label: "StairMaster", minutes: 20 },
        { label: "Cooldown", minutes: 5 }
      ],
      exercises: [
        { name: "Smith Machine Squat", target: "4×8–10", sets: 4, reps: 10 },
        { name: "Leg Press", target: "3×10–12", sets: 3, reps: 12 },
        { name: "Dumbbell Romanian Deadlift", target: "3×10", sets: 3, reps: 10 },
        { name: "Leg Curl Machine", target: "3×12", sets: 3, reps: 12 },
        { name: "Leg Extension Machine", target: "3×12–15", sets: 3, reps: 15 },
        { name: "Calf Raises", target: "4×15", sets: 4, reps: 15 }
      ],
      notes: [
        "Lift (50 min) — Planet Fitness:",
        "• Smith Machine Squat (or Goblet Squat): 4×8–10",
        "• Leg Press: 3×10–12",
        "• Dumbbell Romanian Deadlift (RDL): 3×10",
        "• Leg Curl Machine: 3×12",
        "• Leg Extension Machine: 3×12–15",
        "• Calf Raises (Leg Press or Smith): 4×15",
        "",
        "Cardio (20 min): StairMaster — easy flush (Level 4–5)",
        "Cooldown (5 min): Quad, hamstring & glute stretch"
      ].join("\n")
    },
    {
      dayIndex: 5,
      shortDay: "Sat",
      title: "Upper Push/Pull Supersets + StairMaster",
      duration: 70,
      focus: "Upper · Cardio",
      blocks: [
        { label: "Upper Supersets", minutes: 40 },
        { label: "StairMaster", minutes: 25 },
        { label: "Cooldown", minutes: 5 }
      ],
      exercises: [
        { name: "Incline Dumbbell Press", target: "3×10–12", sets: 3, reps: 12 },
        { name: "Seated Cable Row (Neutral)", target: "3×10–12", sets: 3, reps: 12 },
        { name: "Cable Chest Fly", target: "3×12", sets: 3, reps: 12 },
        { name: "Close-Grip Lat Pulldown", target: "3×12", sets: 3, reps: 12 },
        { name: "Cable Lateral Raises", target: "3×15", sets: 3, reps: 15 },
        { name: "Cable Face Pulls", target: "3×15", sets: 3, reps: 15 }
      ],
      notes: [
        "Lift (40 min — alternating supersets):",
        "• Incline DB Press + Seated Cable Row: 3×10–12",
        "• Cable Chest Fly + Close-Grip Lat Pulldown: 3×12",
        "• DB Lateral Raise + Face Pull: 3×15",
        "• Cable Curl + Overhead Cable Tricep Ext.: 3×12",
        "",
        "Cardio (25 min): StairMaster — Zone 2 steady climb (Level 5–6)",
        "Cooldown (5 min): Shoulder & spine mobility"
      ].join("\n")
    },
    {
      dayIndex: 6,
      shortDay: "Sun",
      title: "Easy StairMaster + Restorative Yoga",
      duration: 60,
      focus: "Cardio · Yoga",
      blocks: [
        { label: "StairMaster", minutes: 25 },
        { label: "Restorative Yoga", minutes: 35 }
      ],
      exercises: [],
      notes: [
        "Cardio (25 min): StairMaster — easy recovery pace (Level 4–5)",
        "",
        "Yoga (35 min): Deep restorative flow (hips, hamstrings, shoulders, child's pose, reclined twist, savasana)"
      ].join("\n")
    }
  ];

  function loadActiveSession() {
    try {
      const raw = localStorage.getItem(ACTIVE_WORKOUT_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : null;
    } catch (_) {
      return null;
    }
  }

  let activeSession = loadActiveSession();

  function saveActiveSession() {
    if (!activeSession) {
      localStorage.removeItem(ACTIVE_WORKOUT_KEY);
    } else {
      localStorage.setItem(ACTIVE_WORKOUT_KEY, JSON.stringify(activeSession));
    }
  }

  function formatTimer(totalSeconds) {
    const secs = Math.max(0, Math.floor(totalSeconds));
    const hrs = Math.floor(secs / 3600);
    const mins = Math.floor((secs % 3600) / 60);
    const rem = secs % 60;
    const mm = String(mins).padStart(2, "0");
    const ss = String(rem).padStart(2, "0");
    return hrs > 0 ? `${hrs}:${mm}:${ss}` : `${mm}:${ss}`;
  }

  function getElapsedSeconds(session) {
    if (!session) return 0;
    const baseMs = Number(session.elapsedBeforePauseMs || 0);
    const runningMs = !session.paused && session.segmentStartMs
      ? Math.max(0, Date.now() - session.segmentStartMs)
      : 0;
    return (baseMs + runningMs) / 1000;
  }

  function normalizeSetsDetail(ex) {
    if (Array.isArray(ex?.setsDetail) && ex.setsDetail.length) {
      return ex.setsDetail
        .map((s) => ({
          weight: Number(s?.weight || 0),
          reps: Math.max(1, Number(s?.reps || 1))
        }))
        .filter((s) => Number.isFinite(s.weight) && s.weight > 0);
    }
    const weight = Number(ex?.weight || 0);
    if (!Number.isFinite(weight) || weight <= 0) return [];
    const reps = Math.max(1, Number(ex?.reps || 1));
    const sets = Math.max(1, Number(ex?.sets || 1));
    return Array.from({ length: sets }, () => ({ weight, reps }));
  }

  function formatSetsSummary(setsDetail) {
    if (!Array.isArray(setsDetail) || !setsDetail.length) return "";
    const first = setsDetail[0];
    const allSame = setsDetail.every((s) => s.weight === first.weight && s.reps === first.reps);
    if (allSame) {
      return `${first.weight} lb · ${setsDetail.length}×${first.reps}`;
    }
    return setsDetail.map((s) => `${s.weight}×${s.reps}`).join(", ") + " lb";
  }

  function getExerciseHistoryMap() {
    const map = new Map();
    const workouts = Array.isArray(data.workouts) ? data.workouts : [];
    const sortedAsc = [...workouts].sort((a, b) => (a.date || "").localeCompare(b.date || ""));

    sortedAsc.forEach((workout) => {
      if (!Array.isArray(workout.exercises)) return;
      workout.exercises.forEach((ex) => {
        const name = String(ex?.name || "").trim();
        const setsDetail = normalizeSetsDetail(ex);
        if (!name || !setsDetail.length) return;

        const weights = setsDetail.map((s) => s.weight);
        const topWeight = Math.max(...weights);
        const totalReps = setsDetail.reduce((sum, s) => sum + s.reps, 0);
        const volume = setsDetail.reduce((sum, s) => sum + s.weight * s.reps, 0);
        const avgWeight = totalReps > 0 ? volume / totalReps : topWeight;
        const bestE1rm = Math.max(
          ...setsDetail.map((s) => (s.reps === 1 ? s.weight : s.weight * (1 + s.reps / 30)))
        );

        if (!map.has(name)) map.set(name, []);
        map.get(name).push({
          date: workout.date || todayKey(),
          setsDetail,
          weight: topWeight,
          avgWeight,
          e1rm: bestE1rm,
          volume,
          setCount: setsDetail.length
        });
      });
    });

    return map;
  }

  function getLastLoggedExercise(name) {
    const map = getExerciseHistoryMap();
    const entries = map.get(String(name || "").trim());
    if (!entries || !entries.length) return null;
    return entries[entries.length - 1];
  }

  function ensureExerciseSets(ex) {
    if (Array.isArray(ex.setRows) && ex.setRows.length) return ex.setRows;
    const count = Math.max(1, Number(ex.sets || 3));
    const defaultReps = ex.reps ? String(ex.reps) : "10";
    const defaultWeight = ex.weight ? String(ex.weight) : "";
    ex.setRows = Array.from({ length: count }, () => ({
      weight: defaultWeight,
      reps: defaultReps,
      done: Boolean(ex.done)
    }));
    return ex.setRows;
  }

  function startWorkoutSession(config) {
    if (activeSession) {
      const replace = window.confirm("You already have an active workout timer running. Replace it with this new workout?");
      if (!replace) return;
    }

    const exercises = (config.exercises || []).map((ex) => {
      const last = getLastLoggedExercise(ex.name);
      const count = Math.max(1, Number(ex.sets || last?.setCount || 3));
      const setRows = Array.from({ length: count }, (_, idx) => {
        const lastSet = last?.setsDetail?.[idx] || last?.setsDetail?.[last.setsDetail.length - 1];
        return {
          weight: "",
          reps: ex.reps ? String(ex.reps) : (lastSet ? String(lastSet.reps) : "10"),
          done: false
        };
      });

      return {
        id: `ex-${makeId()}`,
        name: ex.name,
        target: ex.target || "",
        setRows
      };
    });

    activeSession = {
      title: config.title || "Freestyle Workout",
      date: config.date || todayKey(),
      blocks: Array.isArray(config.blocks) && config.blocks.length
        ? config.blocks
        : [{ label: "Workout", minutes: 60 }],
      exercises,
      notes: "",
      paused: false,
      segmentStartMs: Date.now(),
      elapsedBeforePauseMs: 0,
      restEndMs: null
    };

    lastBlockIndex = 0;
    saveActiveSession();
    renderLiveSession();
    liveCard?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function updateLiveTimerUI() {
    if (!activeSession || !liveCard) return;

    const elapsedSec = getElapsedSeconds(activeSession);
    if (liveTimerEl) liveTimerEl.textContent = formatTimer(elapsedSec);
    if (livePauseBtn) livePauseBtn.textContent = activeSession.paused ? "Resume" : "Pause";
    if (liveEyebrowEl) {
      liveEyebrowEl.textContent = activeSession.paused ? "Paused session" : "Active session";
    }

    // Block tracking
    const blocks = activeSession.blocks || [];
    let cursorSec = 0;
    let currentIdx = Math.max(0, blocks.length - 1);
    let blockStartSec = 0;
    let blockDurSec = 0;

    for (let i = 0; i < blocks.length; i += 1) {
      const dur = Math.max(60, Number(blocks[i].minutes || 1) * 60);
      if (elapsedSec < cursorSec + dur) {
        currentIdx = i;
        blockStartSec = cursorSec;
        blockDurSec = dur;
        break;
      }
      cursorSec += dur;
      if (i === blocks.length - 1) {
        currentIdx = i;
        blockStartSec = cursorSec - dur;
        blockDurSec = dur;
      }
    }

    if (lastBlockIndex !== -1 && currentIdx > lastBlockIndex) {
      try { navigator.vibrate?.([160, 80, 160]); } catch (_) {}
      liveBlockPanel?.classList.add("block-alert");
      window.setTimeout(() => liveBlockPanel?.classList.remove("block-alert"), 4000);
    }
    lastBlockIndex = currentIdx;

    const activeBlock = blocks[currentIdx];
    const intoBlockSec = Math.max(0, elapsedSec - blockStartSec);
    const remainingSec = Math.max(0, blockDurSec - intoBlockSec);
    const pct = blockDurSec > 0 ? clamp((intoBlockSec / blockDurSec) * 100, 0, 100) : 100;

    if (liveBlockNameEl && activeBlock) {
      liveBlockNameEl.textContent = `Block ${currentIdx + 1}/${blocks.length}: ${activeBlock.label}`;
    }
    if (liveBlockRemainingEl) {
      liveBlockRemainingEl.textContent = remainingSec > 0
        ? `${formatTimer(remainingSec)} left in block`
        : "Block target reached — keep going!";
    }
    if (liveBlockFillEl) {
      liveBlockFillEl.style.width = `${pct.toFixed(1)}%`;
    }

    if (liveBlockStripEl) {
      liveBlockStripEl.innerHTML = blocks.map((block, idx) => {
        const cls = idx < currentIdx ? "is-complete" : (idx === currentIdx ? "is-current" : "");
        return `<span class="live-block-chip ${cls}" role="listitem">${escapeHtml(block.label)} · ${block.minutes}m</span>`;
      }).join("");
    }

    // Rest timer countdown
    if (activeSession.restEndMs) {
      const restLeft = Math.ceil((activeSession.restEndMs - Date.now()) / 1000);
      if (restLeft > 0) {
        if (restDisplayEl) restDisplayEl.textContent = formatTimer(restLeft);
        if (restStopBtn) restStopBtn.hidden = false;
      } else {
        activeSession.restEndMs = null;
        saveActiveSession();
        if (restDisplayEl) restDisplayEl.textContent = "Go!";
        if (restStopBtn) restStopBtn.hidden = true;
        restButtons.forEach((b) => b.classList.remove("active"));
        try { navigator.vibrate?.([200, 100, 200]); } catch (_) {}
        window.setTimeout(() => {
          if (restDisplayEl && restDisplayEl.textContent === "Go!") restDisplayEl.textContent = "";
        }, 3500);
      }
    } else {
      if (restStopBtn) restStopBtn.hidden = true;
      if (restDisplayEl && restDisplayEl.textContent !== "Go!") restDisplayEl.textContent = "";
    }
  }

  function renderLiveExercises() {
    if (!liveExerciseListEl || !activeSession) return;
    liveExerciseListEl.innerHTML = "";

    if (!activeSession.exercises.length) {
      liveExerciseListEl.innerHTML = `<p class="secondary-text" style="margin: 4px 0; font-size: 13px;">No lifts preloaded for this session. Tap "+ Add exercise" to track per-set weights, or log cardio/yoga in session notes below.</p>`;
      return;
    }

    activeSession.exercises.forEach((ex) => {
      const setRows = ensureExerciseSets(ex);
      const last = getLastLoggedExercise(ex.name);
      const isSetComplete = (s) => Number(s?.weight) > 0;
      const allDone = setRows.length > 0 && setRows.every(isSetComplete);

      const row = document.createElement("div");
      row.className = `live-exercise-row${allDone ? " is-done" : ""}`;

      const top = document.createElement("div");
      top.className = "live-exercise-top";

      const titleCol = document.createElement("div");
      titleCol.style.flex = "1";
      titleCol.style.minWidth = "0";

      if (ex.custom) {
        const nameInput = document.createElement("input");
        nameInput.type = "text";
        nameInput.className = "live-exercise-name-input";
        nameInput.value = ex.name;
        nameInput.placeholder = "Exercise name";
        nameInput.addEventListener("input", () => {
          ex.name = nameInput.value;
          saveActiveSession();
        });
        titleCol.appendChild(nameInput);
      } else {
        const titleSpan = document.createElement("div");
        titleSpan.className = "live-exercise-title";
        titleSpan.textContent = ex.name;
        titleCol.appendChild(titleSpan);
      }

      const hintParts = [];
      if (ex.target) hintParts.push(`Target: ${ex.target}`);
      if (last) hintParts.push(`Last: ${formatSetsSummary(last.setsDetail)}`);
      if (hintParts.length) {
        const hint = document.createElement("span");
        hint.className = "live-exercise-hint";
        hint.textContent = hintParts.join(" · ");
        titleCol.appendChild(hint);
      }

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "todo-delete";
      removeBtn.textContent = "×";
      removeBtn.title = "Remove exercise";
      removeBtn.setAttribute("aria-label", `Remove ${ex.name || "exercise"}`);
      removeBtn.addEventListener("click", () => {
        activeSession.exercises = activeSession.exercises.filter((item) => item.id !== ex.id);
        saveActiveSession();
        renderLiveExercises();
      });

      top.appendChild(titleCol);
      top.appendChild(removeBtn);
      row.appendChild(top);

      // Column headers
      const header = document.createElement("div");
      header.className = "live-set-header";
      header.innerHTML = `<span style="text-align:center;">Set</span><span>Weight (lb)</span><span>Reps</span><span></span>`;
      row.appendChild(header);

      const list = document.createElement("div");
      list.className = "live-set-list";

      setRows.forEach((setItem, idx) => {
        setItem.done = isSetComplete(setItem);
        const setRow = document.createElement("div");
        setRow.className = `live-set-row${setItem.done ? " is-done" : ""}`;

        const badge = document.createElement("span");
        badge.className = "live-set-badge";
        badge.textContent = setItem.done ? `✓ #${idx + 1}` : `#${idx + 1}`;

        const lastSet = last?.setsDetail?.[idx] || last?.setsDetail?.[last.setsDetail.length - 1];

        const weightInput = document.createElement("input");
        weightInput.type = "number";
        weightInput.inputMode = "decimal";
        weightInput.min = "0";
        weightInput.step = "0.5";
        weightInput.placeholder = lastSet ? String(lastSet.weight) : "lb";
        weightInput.value = setItem.weight ?? "";
        weightInput.setAttribute("aria-label", `${ex.name || "Exercise"} set ${idx + 1} weight`);
        weightInput.addEventListener("input", () => {
          setItem.weight = weightInput.value;
          setItem.done = isSetComplete(setItem);
          setRow.classList.toggle("is-done", setItem.done);
          badge.textContent = setItem.done ? `✓ #${idx + 1}` : `#${idx + 1}`;
          row.classList.toggle("is-done", setRows.every(isSetComplete));
          saveActiveSession();
        });

        const repsInput = document.createElement("input");
        repsInput.type = "number";
        repsInput.inputMode = "numeric";
        repsInput.min = "1";
        repsInput.step = "1";
        repsInput.placeholder = lastSet ? String(lastSet.reps) : "reps";
        repsInput.value = setItem.reps ?? "";
        repsInput.setAttribute("aria-label", `${ex.name || "Exercise"} set ${idx + 1} reps`);
        repsInput.addEventListener("input", () => {
          setItem.reps = repsInput.value;
          saveActiveSession();
        });

        const delSetBtn = document.createElement("button");
        delSetBtn.type = "button";
        delSetBtn.className = "live-set-remove";
        delSetBtn.textContent = "×";
        delSetBtn.title = "Remove set";
        delSetBtn.setAttribute("aria-label", `Remove set ${idx + 1}`);
        delSetBtn.disabled = setRows.length <= 1;
        delSetBtn.addEventListener("click", () => {
          if (setRows.length <= 1) return;
          setRows.splice(idx, 1);
          saveActiveSession();
          renderLiveExercises();
        });

        setRow.appendChild(badge);
        setRow.appendChild(weightInput);
        setRow.appendChild(repsInput);
        setRow.appendChild(delSetBtn);
        list.appendChild(setRow);
      });

      row.appendChild(list);

      const addSetBtn = document.createElement("button");
      addSetBtn.type = "button";
      addSetBtn.className = "live-add-set-btn";
      addSetBtn.textContent = "+ Add set";
      addSetBtn.addEventListener("click", () => {
        const prev = setRows[setRows.length - 1] || { weight: "", reps: "10" };
        setRows.push({
          weight: "",
          reps: prev.reps ?? "10",
          done: false
        });
        saveActiveSession();
        renderLiveExercises();
      });
      row.appendChild(addSetBtn);

      liveExerciseListEl.appendChild(row);
    });
  }

  function renderLiveSession() {
    if (!liveCard) return;

    if (!activeSession) {
      liveCard.hidden = true;
      if (liveTickInterval) {
        window.clearInterval(liveTickInterval);
        liveTickInterval = null;
      }
      return;
    }

    liveCard.hidden = false;
    if (liveTitleEl) liveTitleEl.textContent = activeSession.title || "Workout";
    if (liveNotesInput) liveNotesInput.value = activeSession.notes || "";

    renderLiveExercises();
    updateLiveTimerUI();

    if (!liveTickInterval) {
      liveTickInterval = window.setInterval(updateLiveTimerUI, 1000);
    }
  }

  livePauseBtn?.addEventListener("click", () => {
    if (!activeSession) return;
    if (activeSession.paused) {
      activeSession.paused = false;
      activeSession.segmentStartMs = Date.now();
    } else {
      activeSession.elapsedBeforePauseMs = Math.round(getElapsedSeconds(activeSession) * 1000);
      activeSession.paused = true;
      activeSession.segmentStartMs = null;
    }
    saveActiveSession();
    updateLiveTimerUI();
  });

  liveDiscardBtn?.addEventListener("click", () => {
    if (!activeSession) return;
    if (!window.confirm("Discard this active workout session and timer?")) return;
    activeSession = null;
    lastBlockIndex = -1;
    saveActiveSession();
    renderLiveSession();
  });

  liveAddExerciseBtn?.addEventListener("click", () => {
    if (!activeSession) return;
    activeSession.exercises.push({
      id: `ex-${makeId()}`,
      name: "",
      target: "",
      custom: true,
      setRows: [
        { weight: "", reps: "10", done: false },
        { weight: "", reps: "10", done: false },
        { weight: "", reps: "10", done: false }
      ]
    });
    saveActiveSession();
    renderLiveExercises();
  });

  liveNotesInput?.addEventListener("input", () => {
    if (!activeSession) return;
    activeSession.notes = liveNotesInput.value;
    saveActiveSession();
  });

  restButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!activeSession) return;
      const secs = Number(btn.dataset.restSeconds || 60);
      activeSession.restEndMs = Date.now() + secs * 1000;
      restButtons.forEach((b) => b.classList.toggle("active", b === btn));
      saveActiveSession();
      updateLiveTimerUI();
    });
  });

  restStopBtn?.addEventListener("click", () => {
    if (!activeSession) return;
    activeSession.restEndMs = null;
    restButtons.forEach((b) => b.classList.remove("active"));
    if (restDisplayEl) restDisplayEl.textContent = "";
    saveActiveSession();
    updateLiveTimerUI();
  });

  liveFinishBtn?.addEventListener("click", () => {
    if (!activeSession) return;
    const elapsedMin = Math.max(1, Math.round(getElapsedSeconds(activeSession) / 60));
    const loggedExercises = (activeSession.exercises || [])
      .map((ex) => {
        const setsDetail = ensureExerciseSets(ex)
          .map((s) => ({
            weight: s.weight === "" ? 0 : Number(s.weight),
            reps: s.reps === "" ? 0 : Number(s.reps)
          }))
          .filter((s) => Number.isFinite(s.weight) && s.weight > 0 && Number.isFinite(s.reps) && s.reps > 0);

        if (!setsDetail.length) return null;
        const topSet = setsDetail.reduce((best, s) => (s.weight > best.weight ? s : best), setsDetail[0]);
        return {
          name: String(ex.name || "").trim(),
          setsDetail,
          weight: topSet.weight,
          reps: topSet.reps,
          sets: setsDetail.length
        };
      })
      .filter((ex) => ex && ex.name);

    data.workouts.push({
      id: `w-${makeId()}`,
      title: activeSession.title || "Workout",
      date: activeSession.date || todayKey(),
      duration: elapsedMin,
      notes: (activeSession.notes || "").trim(),
      exercises: loggedExercises
    });

    activeSession = null;
    lastBlockIndex = -1;
    saveActiveSession();
    saveData();
    renderLiveSession();
    renderTraining();
    renderScore();
  });

  startFreestyleBtn?.addEventListener("click", () => {
    startWorkoutSession({
      title: "Freestyle Workout",
      date: todayKey(),
      blocks: [
        { label: "Warmup", minutes: 5 },
        { label: "Lift", minutes: 40 },
        { label: "StairMaster / Cardio", minutes: 20 },
        { label: "Cooldown", minutes: 5 }
      ],
      exercises: []
    });
  });

  /* --- Lift Progress Chart (Multi-Set Smart Plotting) --- */
  function renderLiftProgressChart() {
    if (!liftSelectEl || !liftSummaryEl || !liftCanvas) return;

    const historyMap = getExerciseHistoryMap();
    const names = [...historyMap.keys()].sort((a, b) => {
      const aLast = historyMap.get(a).slice(-1)[0]?.date || "";
      const bLast = historyMap.get(b).slice(-1)[0]?.date || "";
      return bLast.localeCompare(aLast) || a.localeCompare(b);
    });

    const prevSelection = liftSelectEl.value;
    liftSelectEl.innerHTML = "";

    if (!names.length) {
      const opt = document.createElement("option");
      opt.value = "";
      opt.textContent = "No lifts yet";
      liftSelectEl.appendChild(opt);
      liftSelectEl.disabled = true;
      liftSummaryEl.innerHTML = `<p class="secondary-text" style="margin: 4px 0 8px;">Start a workout and log your per-set weights to plot top set, rep-weighted avg, estimated 1RM, and volume over time.</p>`;
      if (liftChartContainer) liftChartContainer.hidden = true;
      return;
    }

    liftSelectEl.disabled = false;
    if (liftChartContainer) liftChartContainer.hidden = false;

    names.forEach((name) => {
      const opt = document.createElement("option");
      opt.value = name;
      opt.textContent = name;
      liftSelectEl.appendChild(opt);
    });

    const selected = names.includes(prevSelection) ? prevSelection : names[0];
    liftSelectEl.value = selected;

    const rawEntries = historyMap.get(selected) || [];
    const showSetDots = activeLiftMetric === "weight" || activeLiftMetric === "avg";

    const points = rawEntries.map((entry) => ({
      date: entry.date,
      setsDetail: entry.setsDetail,
      value: activeLiftMetric === "avg"
        ? entry.avgWeight
        : activeLiftMetric === "e1rm"
          ? entry.e1rm
          : activeLiftMetric === "volume"
            ? entry.volume
            : entry.weight
    }));

    const lineValues = points.map((p) => p.value);
    const allYValues = [...lineValues];
    if (showSetDots) {
      points.forEach((p) => {
        p.setsDetail.forEach((s) => allYValues.push(s.weight));
      });
    }

    const best = Math.max(...lineValues);
    const latest = lineValues[lineValues.length - 1];
    const first = lineValues[0];
    const delta = latest - first;
    const latestEntry = rawEntries[rawEntries.length - 1];
    const fmt = (n) => activeLiftMetric === "volume"
      ? `${Math.round(n).toLocaleString()} lb`
      : `${Math.round(n * 10) / 10} lb`;

    const lastSetsLine = latestEntry
      ? `<p class="lift-last-sets">Latest sets: <strong>${escapeHtml(formatSetsSummary(latestEntry.setsDetail))}</strong></p>`
      : "";
    const legendLine = showSetDots
      ? `<p class="lift-legend-note">Blue line: session ${activeLiftMetric === "avg" ? "rep-weighted avg" : "top set"} · Faint dots: individual sets · Green dash: PR</p>`
      : `<p class="lift-legend-note">Blue line: session ${activeLiftMetric === "e1rm" ? "best single-set Est. 1RM" : "total volume (Σ weight × reps)"} · Green dash: PR</p>`;

    liftSummaryEl.innerHTML = `
      <div class="lift-summary-grid">
        <div class="clockin-stat"><strong>${fmt(best)}</strong><small>Best / PR</small></div>
        <div class="clockin-stat"><strong>${fmt(latest)}</strong><small>Latest</small></div>
        <div class="clockin-stat"><strong>${delta >= 0 ? "+" : ""}${fmt(delta)}</strong><small>Change</small></div>
        <div class="clockin-stat"><strong>${points.length}</strong><small>Sessions</small></div>
      </div>
      ${lastSetsLine}
    `;

    // Render/update legend note right below chart container
    let noteEl = document.querySelector("#lift-legend-note");
    if (!noteEl && liftChartContainer?.parentElement) {
      noteEl = document.createElement("div");
      noteEl.id = "lift-legend-note";
      liftChartContainer.insertAdjacentElement("afterend", noteEl);
    }
    if (noteEl) noteEl.innerHTML = legendLine;

    // Draw responsive Canvas chart
    const isDark = document.documentElement.classList.contains("dark");
    const width = Math.max(260, liftCanvas.clientWidth || 320);
    const height = Math.max(190, liftCanvas.clientHeight || 220);
    const dpr = window.devicePixelRatio || 1;
    liftCanvas.width = Math.round(width * dpr);
    liftCanvas.height = Math.round(height * dpr);

    const ctx = liftCanvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const pad = { top: 20, right: 16, bottom: 32, left: 48 };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;

    const minRaw = Math.min(...allYValues);
    const maxRaw = Math.max(...allYValues);
    const span = Math.max(5, maxRaw - minRaw);
    const yMin = Math.max(0, minRaw - span * 0.2);
    const yMax = maxRaw + span * 0.2;

    const xFor = (i) => points.length === 1
      ? pad.left + plotW / 2
      : pad.left + (i / (points.length - 1)) * plotW;
    const yFor = (v) => pad.top + ((yMax - v) / (yMax - yMin)) * plotH;

    // Gridlines & Y labels
    ctx.strokeStyle = isDark ? "#2c2c2e" : "#e5e5ea";
    ctx.fillStyle = isDark ? "#98989d" : "#6e6e73";
    ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.lineWidth = 1;

    const ticks = 4;
    for (let i = 0; i <= ticks; i += 1) {
      const val = yMin + ((yMax - yMin) * i) / ticks;
      const y = yFor(val);
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(width - pad.right, y);
      ctx.stroke();
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText(String(Math.round(val)), pad.left - 8, y);
    }

    // Dashed PR line
    const prY = yFor(best);
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = isDark ? "#4cd964" : "#34c759";
    ctx.beginPath();
    ctx.moveTo(pad.left, prY);
    ctx.lineTo(width - pad.right, prY);
    ctx.stroke();
    ctx.restore();

    // Vertical range bars + individual set dots (spread per session!)
    if (showSetDots) {
      points.forEach((p, idx) => {
        const x = xFor(idx);
        const setWeights = p.setsDetail.map((s) => s.weight);
        const minSet = Math.min(...setWeights);
        const maxSet = Math.max(...setWeights);

        if (maxSet > minSet) {
          ctx.strokeStyle = isDark ? "rgba(94,160,255,0.28)" : "rgba(52,120,246,0.24)";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(x, yFor(minSet));
          ctx.lineTo(x, yFor(maxSet));
          ctx.stroke();
        }

        setWeights.forEach((sw, sIdx) => {
          const jitter = setWeights.length > 1 ? ((sIdx - (setWeights.length - 1) / 2) * 3) : 0;
          ctx.fillStyle = isDark ? "rgba(152,190,255,0.48)" : "rgba(52,120,246,0.34)";
          ctx.beginPath();
          ctx.arc(x + jitter, yFor(sw), 3, 0, Math.PI * 2);
          ctx.fill();
        });
      });
    }

    // Session summary line
    ctx.strokeStyle = isDark ? "#5ea0ff" : "#3478f6";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    points.forEach((p, idx) => {
      const x = xFor(idx);
      const y = yFor(p.value);
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    // Session dots & X labels
    points.forEach((p, idx) => {
      const x = xFor(idx);
      const y = yFor(p.value);
      ctx.fillStyle = p.value === best
        ? (isDark ? "#4cd964" : "#34c759")
        : (isDark ? "#5ea0ff" : "#3478f6");
      ctx.beginPath();
      ctx.arc(x, y, 4.5, 0, Math.PI * 2);
      ctx.fill();

      if (points.length <= 6 || idx === 0 || idx === points.length - 1 || idx === Math.floor(points.length / 2)) {
        const parts = p.date.split("-");
        const shortLabel = parts.length === 3 ? `${Number(parts[1])}/${Number(parts[2])}` : p.date;
        ctx.fillStyle = isDark ? "#98989d" : "#6e6e73";
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        ctx.fillText(shortLabel, x, height - pad.bottom + 8);
      }
    });
  }

  liftSelectEl?.addEventListener("change", renderLiftProgressChart);
  liftMetricButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeLiftMetric = btn.dataset.liftMetric || "weight";
      liftMetricButtons.forEach((b) => b.classList.toggle("active", b === btn));
      renderLiftProgressChart();
    });
  });

  function getCurrentWeekPlan() {
    const monday = getMondayDateFromDate(new Date());
    return WEEKLY_WORKOUT_PLAN.map((item) => {
      const d = new Date(monday);
      d.setDate(monday.getDate() + item.dayIndex);
      const dateStr = dateKeyFromDate(d);
      const dayLabel = new Intl.DateTimeFormat(undefined, {
        weekday: "short",
        month: "short",
        day: "numeric"
      }).format(d);
      return { ...item, date: dateStr, dayLabel };
    });
  }

  function renderPlan(workoutDates) {
    if (!planListEl) return;
    const todayStr = todayKey();
    const weekPlan = getCurrentWeekPlan();
    const rangeEl = document.querySelector("#training-plan-range");
    if (rangeEl && weekPlan.length === 7) {
      const fmtShort = (key) => {
        const dt = parseDateKey(key);
        return dt ? new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric" }).format(dt) : key;
      };
      rangeEl.textContent = `Planet Fitness · ${fmtShort(weekPlan[0].date)}–${fmtShort(weekPlan[6].date)}`;
    }
    planListEl.innerHTML = "";

    weekPlan.forEach((session) => {
      const done = workoutDates.has(session.date);
      const isToday = session.date === todayStr;

      const card = document.createElement("article");
      card.className = `plan-card${done ? " is-done" : ""}${isToday ? " is-today" : ""}`;

      const head = document.createElement("div");
      head.className = "plan-card-head";

      const info = document.createElement("div");
      const meta = document.createElement("div");
      meta.className = "plan-card-meta";
      meta.innerHTML = `<span class="category-badge">${escapeHtml(session.focus)}</span><span class="todo-date">${escapeHtml(session.dayLabel)} · ${session.duration} min</span>`;
      if (isToday && !done) {
        meta.innerHTML += `<span class="plan-today-tag">Today</span>`;
      }
      if (done) {
        meta.innerHTML += `<span class="plan-done-tag">Completed ✓</span>`;
      }

      const title = document.createElement("strong");
      title.className = "plan-card-title";
      title.textContent = session.title;

      info.appendChild(meta);
      info.appendChild(title);
      head.appendChild(info);
      card.appendChild(head);

      const details = document.createElement("details");
      details.className = "plan-details";
      if (isToday) details.open = true;

      const summary = document.createElement("summary");
      summary.textContent = "View exercises & blocks";
      details.appendChild(summary);

      const pre = document.createElement("pre");
      pre.className = "plan-notes";
      pre.textContent = session.notes;
      details.appendChild(pre);
      card.appendChild(details);

      const actions = document.createElement("div");
      actions.className = "plan-actions-3";

      const startBtn = document.createElement("button");
      startBtn.type = "button";
      startBtn.className = "primary-button plan-start-btn";
      startBtn.textContent = "Start workout";
      startBtn.addEventListener("click", () => startWorkoutSession(session));

      const loadBtn = document.createElement("button");
      loadBtn.type = "button";
      loadBtn.className = "secondary-button";
      loadBtn.textContent = "Load form";
      loadBtn.addEventListener("click", () => {
        if (workoutTitleInput) workoutTitleInput.value = session.title;
        if (workoutDateInput) workoutDateInput.value = session.date;
        if (workoutDurationInput) workoutDurationInput.value = String(session.duration);
        if (workoutNotesInput) workoutNotesInput.value = session.notes;
        workoutForm?.scrollIntoView({ behavior: "smooth", block: "center" });
        workoutTitleInput?.focus();
      });

      const logBtn = document.createElement("button");
      logBtn.type = "button";
      logBtn.className = "secondary-button";
      logBtn.textContent = done ? "Logged ✓" : "Mark done";
      logBtn.disabled = done;
      logBtn.addEventListener("click", () => {
        if (workoutDates.has(session.date)) return;
        data.workouts.push({
          id: `w-${makeId()}`,
          title: session.title,
          date: session.date,
          duration: session.duration,
          notes: session.notes,
          exercises: []
        });
        saveData();
        renderTraining();
        renderScore();
      });

      actions.appendChild(startBtn);
      actions.appendChild(loadBtn);
      actions.appendChild(logBtn);
      card.appendChild(actions);

      planListEl.appendChild(card);
    });
  }

  if (workoutDateInput && !workoutDateInput.value) {
    workoutDateInput.value = todayKey();
  }

  weeklyGoalInput?.addEventListener("change", () => {
    data.settings = data.settings || {};
    data.settings.weeklyWorkoutGoal = clamp(Number(weeklyGoalInput.value || 4), 1, 7);
    saveData();
    renderTraining();
    renderScore();
  });

  function renderTraining() {
    const workouts = Array.isArray(data.workouts) ? data.workouts : [];
    const sorted = [...workouts].sort((a, b) => (b.date || "").localeCompare(a.date || ""));
    const stats = getTrainingWeekStats();

    if (weeklyGoalInput) {
      weeklyGoalInput.value = String(stats.weeklyGoal);
    }

    const workoutDates = new Set(workouts.map((w) => w.date));
    renderPlan(workoutDates);

    if (weekStripEl) {
      const monday = getMondayDateFromDate(new Date());
      const dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
      const todayStr = todayKey();

      weekStripEl.innerHTML = "";
      dayNames.forEach((label, idx) => {
        const d = new Date(monday);
        d.setDate(monday.getDate() + idx);
        const key = dateKeyFromDate(d);
        const done = workoutDates.has(key);
        const isToday = key === todayStr;

        const cell = document.createElement("div");
        cell.className = `week-day-pill${done ? " done" : ""}${isToday ? " is-today" : ""}`;
        cell.innerHTML = `<span>${label}</span><strong>${done ? "✓" : "–"}</strong>`;
        weekStripEl.appendChild(cell);
      });
    }

    if (weekBadgeEl) {
      weekBadgeEl.textContent = `${stats.weekCount} / ${stats.weeklyGoal} this week`;
    }
    if (streakValueEl) {
      streakValueEl.textContent = `${stats.streak} ${stats.streak === 1 ? "wk" : "wks"}`;
    }
    if (totalValueEl) {
      totalValueEl.textContent = String(stats.total);
    }

    renderLiftProgressChart();

    if (!workoutListEl) return;
    if (sorted.length === 0) {
      workoutListEl.innerHTML = `<article class="card empty-todo-list">No workouts logged yet. Start one above or add a session on the left.</article>`;
      return;
    }

    workoutListEl.innerHTML = "";
    sorted.forEach((w) => {
      const card = document.createElement("article");
      card.className = "goal-card";

      const top = document.createElement("div");
      top.className = "goal-top-line";

      const titleWrap = document.createElement("div");
      const titleEl = document.createElement("strong");
      titleEl.textContent = w.title || "Workout";
      const metaEl = document.createElement("div");
      metaEl.className = "secondary-text";
      metaEl.style.fontSize = "13px";
      const formattedDate = /^\d{4}-\d{2}-\d{2}$/.test(w.date || "")
        ? formatLongDate(w.date)
        : (w.date || "");
      metaEl.textContent = w.duration ? `${formattedDate} · ${w.duration} min` : formattedDate;
      titleWrap.appendChild(titleEl);
      titleWrap.appendChild(metaEl);

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "todo-delete";
      delBtn.textContent = "×";
      delBtn.setAttribute("aria-label", `Delete ${w.title || "workout"}`);
      delBtn.title = "Delete";
      delBtn.addEventListener("click", () => {
        data.workouts = data.workouts.filter((item) => item.id !== w.id);
        saveData();
        renderTraining();
        renderScore();
      });

      top.appendChild(titleWrap);
      top.appendChild(delBtn);
      card.appendChild(top);

      if (Array.isArray(w.exercises) && w.exercises.length) {
        const pillsWrap = document.createElement("div");
        pillsWrap.className = "workout-exercise-pills";
        w.exercises.forEach((ex) => {
          const setsDetail = normalizeSetsDetail(ex);
          if (!ex?.name || !setsDetail.length) return;
          const pill = document.createElement("span");
          pill.className = "workout-exercise-pill";
          pill.textContent = `${ex.name}: ${formatSetsSummary(setsDetail)}`;
          pillsWrap.appendChild(pill);
        });
        if (pillsWrap.childNodes.length) card.appendChild(pillsWrap);
      }

      if (w.notes) {
        const notesEl = document.createElement("p");
        notesEl.className = "secondary-text";
        notesEl.style.margin = "8px 0 0";
        notesEl.style.whiteSpace = "pre-wrap";
        notesEl.textContent = w.notes;
        card.appendChild(notesEl);
      }

      workoutListEl.appendChild(card);
    });
  }

  workoutForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = workoutTitleInput?.value.trim();
    const date = workoutDateInput?.value || todayKey();
    const duration = workoutDurationInput?.value ? Number(workoutDurationInput.value) : null;
    const notes = workoutNotesInput?.value.trim() || "";
    if (!title) return;

    data.workouts.push({
      id: `w-${makeId()}`,
      title,
      date,
      duration,
      notes,
      exercises: []
    });

    saveData();
    workoutForm.reset();
    if (workoutDateInput) workoutDateInput.value = todayKey();
    renderTraining();
    renderScore();
  });

  window.addEventListener("resize", () => {
    if (document.querySelector('[data-panel="training"]')?.classList.contains("active")) {
      renderLiftProgressChart();
    }
  });

  window.__dialedGetCurrentWeekPlan = getCurrentWeekPlan;
  window.__dialedRenderTraining = renderTraining;
  renderLiveSession();
  renderTraining();
})();

/* ---------------- Seamless Morning Glory Auto-Height ---------------- */
(function initMorningGloryFrame() {
  const frame = document.querySelector("#morning-glory-frame");
  if (!frame) return;

  let mgResizeObserver = null;

  function resizeFrame() {
    try {
      const doc = frame.contentDocument || frame.contentWindow?.document;
      if (!doc || !doc.body) return;
      doc.documentElement.style.background = "transparent";
      doc.body.style.background = "transparent";
      doc.body.style.zoom = "1";

      const frameWidth = frame.clientWidth;
      const contentWidth = doc.documentElement?.scrollWidth || doc.body.scrollWidth;
      if (frameWidth > 0 && contentWidth > frameWidth + 4) {
        doc.body.style.zoom = String(frameWidth / contentWidth);
      }

      // Reset height first so shrinking viewport back to desktop doesn't keep stale mobile height.
      frame.style.height = "0px";
      const height = Math.max(doc.body.scrollHeight, doc.documentElement?.scrollHeight || 0);
      if (height > 200) {
        frame.style.height = `${height + 24}px`;
      } else {
        frame.style.height = "700px";
      }
    } catch (_) {
      // Ignore cross-origin errors if any
    }
  }

  function bindFrameObservers() {
    resizeFrame();
    try {
      const doc = frame.contentDocument || frame.contentWindow?.document;
      if (!doc?.body) return;
      doc.querySelectorAll("img").forEach((img) => {
        if (!img.complete) {
          img.addEventListener("load", resizeFrame, { once: true });
          img.addEventListener("error", resizeFrame, { once: true });
        }
      });
      if ("ResizeObserver" in window) {
        mgResizeObserver?.disconnect();
        mgResizeObserver = new ResizeObserver(() => resizeFrame());
        mgResizeObserver.observe(doc.body);
      }
    } catch (_) {}
    window.setTimeout(resizeFrame, 250);
    window.setTimeout(resizeFrame, 900);
  }

  frame.addEventListener("load", bindFrameObservers);
  if (frame.contentDocument?.readyState === "complete") {
    bindFrameObservers();
  }
  window.addEventListener("resize", resizeFrame);
  window.__dialedResizeMorningGlory = resizeFrame;
})();

/* ---------------- Cloud Sync (Google Apps Script + Drive) ---------------- */
(function initCloudSync() {
  const SYNC_URL_KEY = "dialed-sync-url";
  const SYNC_TOKEN_KEY = "dialed-sync-token";
  const SYNC_AUTO_KEY = "dialed-sync-auto";
  const SYNC_LAST_KEY = "dialed-sync-last-at";

  const openBtn = document.querySelector("#cloud-sync-button");
  const mobileBtn = document.querySelector("#mobile-sync-button");
  const dialog = document.querySelector("#sync-dialog");
  const urlInput = document.querySelector("#sync-url-input");
  const tokenInput = document.querySelector("#sync-token-input");
  const autoInput = document.querySelector("#sync-auto-input");
  const statusEl = document.querySelector("#sync-status");
  const pushBtn = document.querySelector("#sync-push-button");
  const pullBtn = document.querySelector("#sync-pull-button");
  const clearBtn = document.querySelector("#sync-clear-button");
  const closeBtn = document.querySelector("#close-sync-button");

  let autoSyncTimer = null;
  let suppressAutoSync = false;
  let isSyncing = false;
  let lastAutoPullAt = 0;

  function setStatus(message, isError = false) {
    if (!statusEl) return;
    statusEl.textContent = message;
    statusEl.className = `sync-status${isError ? " is-error" : " secondary-text"}`;
  }

  function formatSyncTime(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return new Intl.DateTimeFormat(undefined, {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit"
    }).format(d);
  }

  function getConfig() {
    const url = (localStorage.getItem(SYNC_URL_KEY) || "").trim();
    const token = (localStorage.getItem(SYNC_TOKEN_KEY) || "").trim();
    const storedAuto = localStorage.getItem(SYNC_AUTO_KEY);
    return {
      url,
      token,
      auto: storedAuto === null ? Boolean(url && token) : storedAuto === "true",
      lastAt: localStorage.getItem(SYNC_LAST_KEY) || ""
    };
  }

  function saveConfigFromInputs() {
    const url = urlInput?.value.trim() || "";
    const token = tokenInput?.value.trim() || "";
    const auto = Boolean(autoInput?.checked);

    if (url) localStorage.setItem(SYNC_URL_KEY, url);
    if (token) localStorage.setItem(SYNC_TOKEN_KEY, token);
    localStorage.setItem(SYNC_AUTO_KEY, String(auto));

    return { url, token, auto };
  }

  function populateModal() {
    const cfg = getConfig();
    if (urlInput) urlInput.value = cfg.url;
    if (tokenInput) tokenInput.value = cfg.token;
    if (autoInput) autoInput.checked = cfg.auto;

    if (!cfg.url || !cfg.token) {
      setStatus("Enter your Apps Script Web App URL and Sync token to connect.");
    } else if (cfg.lastAt) {
      setStatus(`Last synced ${formatSyncTime(cfg.lastAt)}.`);
    } else {
      setStatus("Connected. Ready to push or pull.");
    }
  }

  async function callSync(url, token, action, extra = {}) {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ token, action, ...extra })
    });
    return res.json();
  }

  async function pushToCloud({ silent = false } = {}) {
    const cfg = silent ? getConfig() : saveConfigFromInputs();
    if (!cfg.url || !cfg.token) {
      if (!silent) setStatus("Please enter both your Web App URL and Sync token.", true);
      return;
    }
    if (silent && isSyncing) return;

    isSyncing = true;
    if (!silent) setStatus("Pushing to Google Drive...");

    try {
      const updatedAt = data.updatedAt || new Date().toISOString();
      data.updatedAt = updatedAt;
      const lastAt = localStorage.getItem(SYNC_LAST_KEY) || "";

      if (!silent && lastAt) {
        const remoteCheck = await callSync(cfg.url, cfg.token, "loadState");
        if (
          remoteCheck?.ok &&
          remoteCheck.updatedAt &&
          remoteCheck.updatedAt > lastAt &&
          remoteCheck.updatedAt > updatedAt
        ) {
          const proceed = window.confirm(
            `Cloud has newer data from ${formatSyncTime(remoteCheck.updatedAt)}. Overwrite it with this device?`
          );
          if (!proceed) {
            setStatus("Push cancelled. Pull to load newer cloud data.");
            return;
          }
        }
      }

      const result = await callSync(cfg.url, cfg.token, "saveState", {
        state: data,
        updatedAt
      });

      if (result?.ok) {
        const stamp = result.updatedAt || result.savedAt || updatedAt;
        localStorage.setItem(SYNC_LAST_KEY, stamp);
        if (!silent) setStatus(`Synced to Google Drive at ${formatSyncTime(stamp)}.`);
      } else if (!silent) {
        setStatus(`Sync failed: ${result?.error || "Unknown error"}`, true);
      }
    } catch (error) {
      if (!silent) setStatus("Could not reach Apps Script. Check URL, token, and deployment access.", true);
    } finally {
      isSyncing = false;
    }
  }

  async function pullFromCloud({ silent = false } = {}) {
    const cfg = silent ? getConfig() : saveConfigFromInputs();
    if (!cfg.url || !cfg.token) {
      if (!silent) setStatus("Please enter both your Web App URL and Sync token.", true);
      return;
    }
    // Never overwrite pending local edits during a silent background pull.
    if (silent && (isSyncing || autoSyncTimer !== null)) return;

    isSyncing = true;
    if (!silent) setStatus("Pulling from Google Drive...");

    try {
      const result = await callSync(cfg.url, cfg.token, "loadState");
      if (result?.ok && result.state && typeof result.state === "object") {
        const remoteUpdated = result.updatedAt || result.state.updatedAt || "";
        const localUpdated = data.updatedAt || "";

        if (silent && localUpdated && remoteUpdated && remoteUpdated <= localUpdated) {
          return;
        }
        if (silent && localUpdated && !remoteUpdated) {
          return;
        }

        suppressAutoSync = true;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(result.state));
        data = loadData();
        const stamp = remoteUpdated || result.savedAt || new Date().toISOString();
        localStorage.setItem(SYNC_LAST_KEY, stamp);
        render();
        suppressAutoSync = false;
        if (!silent) setStatus(`Pulled data from ${formatSyncTime(stamp)}.`);
      } else if (!silent) {
        setStatus("No cloud backup found yet (or invalid token).", true);
      }
    } catch (error) {
      suppressAutoSync = false;
      if (!silent) setStatus("Could not pull from Apps Script. Check URL and token.", true);
    } finally {
      isSyncing = false;
    }
  }

  function queueAutoSync() {
    if (suppressAutoSync) return;
    const cfg = getConfig();
    if (!cfg.auto || !cfg.url || !cfg.token) return;
    window.clearTimeout(autoSyncTimer);
    autoSyncTimer = window.setTimeout(() => {
      autoSyncTimer = null;
      pushToCloud({ silent: true });
    }, 1500);
  }

  function maybeAutoPull(force = false) {
    const cfg = getConfig();
    if (!cfg.auto || !cfg.url || !cfg.token) return;
    if (!navigator.onLine) return;
    const now = Date.now();
    if (!force && now - lastAutoPullAt < 30000) return;
    lastAutoPullAt = now;
    pullFromCloud({ silent: true });
  }

  window.__dialedQueueAutoSync = queueAutoSync;

  function openSyncDialog() {
    populateModal();
    if (dialog && !dialog.open) dialog.showModal();
  }

  openBtn?.addEventListener("click", openSyncDialog);
  mobileBtn?.addEventListener("click", openSyncDialog);
  pushBtn?.addEventListener("click", () => pushToCloud({ silent: false }));
  pullBtn?.addEventListener("click", () => pullFromCloud({ silent: false }));
  autoInput?.addEventListener("change", () => {
    saveConfigFromInputs();
    if (autoInput.checked) maybeAutoPull(true);
  });
  clearBtn?.addEventListener("click", () => {
    localStorage.removeItem(SYNC_URL_KEY);
    localStorage.removeItem(SYNC_TOKEN_KEY);
    localStorage.removeItem(SYNC_AUTO_KEY);
    localStorage.removeItem(SYNC_LAST_KEY);
    populateModal();
  });
  closeBtn?.addEventListener("click", () => dialog?.close());

  // Automatically pull newer changes from Google Drive on open and when returning to the app.
  window.addEventListener("load", () => maybeAutoPull(true));
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") maybeAutoPull(false);
  });
  window.addEventListener("focus", () => maybeAutoPull(false));
})();


/* ---------------- StairMaster Cardio Tracker ---------------- */
(function initCardioTracker() {
  if (!Array.isArray(data.cardioLogs)) data.cardioLogs = [];

  const form = document.querySelector("#cardio-form");
  const dateInput = document.querySelector("#cardio-date");
  const levelInput = document.querySelector("#cardio-level");
  const minutesInput = document.querySelector("#cardio-minutes");
  const badgeEl = document.querySelector("#cardio-week-badge");
  const summaryEl = document.querySelector("#cardio-summary");
  const listEl = document.querySelector("#cardio-list");

  if (dateInput && !dateInput.value) dateInput.value = todayKey();

  function renderCardio() {
    if (!summaryEl || !listEl) return;
    const logs = Array.isArray(data.cardioLogs) ? data.cardioLogs : [];
    const monday = getMondayDateFromDate(new Date());
    const mondayKey = dateKeyFromDate(monday);
    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);
    const sundayKey = dateKeyFromDate(sunday);

    const weekLogs = logs.filter((c) => c.date >= mondayKey && c.date <= sundayKey);
    const weekMin = weekLogs.reduce((sum, c) => sum + Number(c.minutes || 0), 0);
    const avgLvl = logs.length
      ? logs.reduce((sum, c) => sum + Number(c.level || 0), 0) / logs.length
      : 0;
    const bestMin = logs.length ? Math.max(...logs.map((c) => Number(c.minutes || 0))) : 0;

    if (badgeEl) badgeEl.textContent = `${weekMin} min this week`;

    summaryEl.innerHTML = `
      <div class="clockin-stat"><strong>${weekMin}m</strong><small>This week</small></div>
      <div class="clockin-stat"><strong>${avgLvl ? avgLvl.toFixed(1) : "—"}</strong><small>Avg level</small></div>
      <div class="clockin-stat"><strong>${bestMin ? bestMin + "m" : "—"}</strong><small>Best climb</small></div>
    `;

    const recent = [...logs].sort((a, b) => (b.date || "").localeCompare(a.date || "")).slice(0, 6);
    listEl.innerHTML = "";
    recent.forEach((entry) => {
      const row = document.createElement("div");
      row.className = "cardio-row";
      const label = document.createElement("span");
      const dtLabel = /^\d{4}-\d{2}-\d{2}$/.test(entry.date || "") ? formatLongDate(entry.date) : entry.date;
      label.innerHTML = `<strong>Lvl ${escapeHtml(entry.level)}</strong> · ${escapeHtml(entry.minutes)} min <span class="secondary-text">(${escapeHtml(dtLabel)})</span>`;
      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "live-set-remove";
      delBtn.textContent = "×";
      delBtn.title = "Delete cardio entry";
      delBtn.addEventListener("click", () => {
        data.cardioLogs = data.cardioLogs.filter((item) => item.id !== entry.id);
        saveData();
        renderCardio();
      });
      row.appendChild(label);
      row.appendChild(delBtn);
      listEl.appendChild(row);
    });
  }

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const date = dateInput?.value || todayKey();
    const level = Number(levelInput?.value);
    const minutes = Number(minutesInput?.value);
    if (!Number.isFinite(level) || level <= 0 || !Number.isFinite(minutes) || minutes <= 0) return;

    data.cardioLogs.push({
      id: `c-${makeId()}`,
      date,
      level,
      minutes
    });
    saveData();
    form.reset();
    if (dateInput) dateInput.value = todayKey();
    renderCardio();
  });

  window.__dialedRenderCardio = renderCardio;
  renderCardio();
})();

/* ---------------- Home Glance Strip ---------------- */
(function initHomeGlanceStrip() {
  const tasksEl = document.querySelector("#glance-tasks");
  const trainingEl = document.querySelector("#glance-training");
  const bibleEl = document.querySelector("#glance-bible");

  document.querySelectorAll("[data-jump-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.jumpTab;
      document.querySelector(`.tab-button[data-tab="${target}"]`)?.click();
    });
  });

  function renderHomeGlance() {
    if (tasksEl) {
      const today = todayKey();
      const dueCount = (Array.isArray(data.goals) ? data.goals : []).filter(
        (g) => g.category !== "school" && !g.completed && g.deadline <= today
      ).length;
      tasksEl.textContent = dueCount === 0 ? "All clear ✓" : `${dueCount} due`;
    }

    if (trainingEl) {
      const today = todayKey();
      const doneToday = (Array.isArray(data.workouts) ? data.workouts : []).some((w) => w.date === today);
      const plan = window.__dialedGetCurrentWeekPlan?.() || [];
      const todayPlan = plan.find((p) => p.date === today);
      if (doneToday) {
        trainingEl.textContent = "Logged ✓";
      } else if (todayPlan) {
        trainingEl.textContent = `${todayPlan.focus} · ${todayPlan.duration}m`;
      } else {
        trainingEl.textContent = "Open";
      }
    }

    if (bibleEl) {
      const day = data.bible?.currentDay;
      bibleEl.textContent = day ? `Day ${day} / 365` : "Track";
    }
  }

  window.__dialedRenderHomeGlance = renderHomeGlance;
  renderHomeGlance();
})();
