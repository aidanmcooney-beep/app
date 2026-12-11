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
    settings: { screenTargetMinutes: 120 }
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
      settings: { ...defaults.settings, ...(parsed.settings || {}) }
    };
  } catch (error) {
    console.error("Could not read saved data:", error);
    return defaults;
  }
}

let data = loadData();

// Declared before startup migrations call saveData().
// This prevents a temporal-dead-zone ReferenceError during app initialization.
let schoolEmailSyncTimer = null;

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  queueSchoolEmailSync();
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
  const padding = { top: 76, right: 20, bottom: 50, left: 58 };
  const plotWidth = width - padding.left - padding.right;
  const plotHeight = height - padding.top - padding.bottom;

  let minimum = Math.min(...allValues);
  let maximum = Math.max(...allValues);
  const rawRange = Math.max(maximum - minimum, 1);
  const margin = Math.max(rawRange * 0.12, 1);
  minimum -= margin;
  maximum += margin;

  const xForIndex = (index) =>
    padding.left + (labels.length === 1 ? plotWidth / 2 : (index / (labels.length - 1)) * plotWidth);

  const yForValue = (value) =>
    padding.top + ((maximum - value) / (maximum - minimum)) * plotHeight;

  // Optional vertical background regions, used by the Bible Timeline chart.
  // They are drawn inside the plot area before grid lines and data lines.
  if (verticalBands.length > 0 && labels.length > 0) {
    const dayWidth = labels.length > 1
      ? plotWidth / (labels.length - 1)
      : plotWidth;

    verticalBands.forEach((band) => {
      if (!Number.isFinite(band.startIndex) || !Number.isFinite(band.endIndex)) return;

      const startIndex = clamp(band.startIndex, 0, labels.length - 1);
      const endIndex = clamp(band.endIndex, 0, labels.length - 1);
      if (endIndex < startIndex) return;

      let left = xForIndex(startIndex) - dayWidth / 2;
      let right = xForIndex(endIndex) + dayWidth / 2;
      left = Math.max(padding.left, left);
      right = Math.min(width - padding.right, right);
      if (right <= left) return;

      ctx.save();
      ctx.globalAlpha = band.opacity ?? 0.22;
      ctx.fillStyle = band.color;
      ctx.fillRect(left, padding.top, right - left, plotHeight);
      ctx.restore();

      // Label periods only when the visible band is wide enough to stay readable.
      if (band.label && right - left >= 42) {
        ctx.save();
        ctx.fillStyle = band.textColor || "#1c1c1e";
        ctx.globalAlpha = 0.78;
        ctx.font = "600 10px -apple-system, BlinkMacSystemFont, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        ctx.fillText(
          band.label,
          left + (right - left) / 2,
          padding.top + 7,
          Math.max(36, right - left - 8)
        );
        ctx.restore();
      }
    });
  }

  ctx.font = "600 16px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillStyle = "#1c1c1e";
  ctx.textAlign = "center";
  ctx.fillText(title, width / 2, 24);

  // Legend
  ctx.font = "12px -apple-system, BlinkMacSystemFont, sans-serif";
  let legendX = padding.left;
  datasets.forEach((dataset, index) => {
    const color = dataset.color || colors[index % colors.length];
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 2;
    ctx.setLineDash(dataset.dash || []);
    ctx.beginPath();
    ctx.moveTo(legendX, 45);
    ctx.lineTo(legendX + 18, 45);
    ctx.stroke();
    ctx.setLineDash([]);
    if ((dataset.pointRadius ?? 0) > 0) {
      ctx.beginPath();
      ctx.arc(legendX + 9, 45, Math.min(dataset.pointRadius, 3), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "#4b4b50";
    ctx.textAlign = "left";
    ctx.fillText(dataset.label, legendX + 24, 49);
    legendX += 24 + ctx.measureText(dataset.label).width + 18;
  });

  // Grid and y labels
  ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
  for (let step = 0; step <= 4; step += 1) {
    const value = maximum - ((maximum - minimum) * step) / 4;
    const y = padding.top + (plotHeight * step) / 4;
    ctx.strokeStyle = "#dedee3";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padding.left, y);
    ctx.lineTo(width - padding.right, y);
    ctx.stroke();
    ctx.fillStyle = "#6e6e73";
    ctx.textAlign = "right";
    ctx.fillText(valueFormatter(value), padding.left - 8, y + 4);
  }

  // X labels
  const tickCount = Math.min(5, labels.length);
  for (let tick = 0; tick < tickCount; tick += 1) {
    const index = Math.round((tick / Math.max(tickCount - 1, 1)) * (labels.length - 1));
    ctx.fillStyle = "#6e6e73";
    ctx.textAlign = "center";
    ctx.fillText(formatChartDate(labels[index]), xForIndex(index), height - 22);
  }

  // Y-axis title
  ctx.save();
  ctx.translate(16, padding.top + plotHeight / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = "#6e6e73";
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
      pageTitle.textContent = selectedTab[0].toUpperCase() + selectedTab.slice(1);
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

    if (selectedTab === "spiritual") {
      window.setTimeout(renderBibleChart, 0);
    }
  });
});

/* ---------------- Goals / To-do lists ---------------- */

const goalDialog = document.querySelector("#goal-dialog");
const goalForm = document.querySelector("#goal-form");

document.querySelectorAll(".add-goal-button").forEach((button) => {
  button.addEventListener("click", () => {
    if (!goalForm || !goalDialog) return;

    goalForm.reset();

    const categoryInput = document.querySelector("#goal-category");
    const deadlineInput = document.querySelector("#goal-deadline");

    if (categoryInput) categoryInput.value = button.dataset.category;
    if (deadlineInput) deadlineInput.value = todayKey();

    goalDialog.showModal();

    window.setTimeout(() => {
      document.querySelector("#goal-title")?.focus();
    }, 0);
  });
});

document.querySelector("#cancel-goal")?.addEventListener("click", () => {
  goalDialog?.close();
});

goalForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const category = document.querySelector("#goal-category")?.value || "";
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

function renderGoals() {
  categories.forEach((category) => {
    const container = document.querySelector(`#${category}-goals`);
    if (!container) return;

    const categoryGoals = data.goals
      .filter((goal) => goal.category === category)
      .sort((a, b) => {
        if (a.completed !== b.completed) {
          return Number(a.completed) - Number(b.completed);
        }

        const dateComparison = String(a.deadline).localeCompare(String(b.deadline));
        return dateComparison !== 0
          ? dateComparison
          : String(a.title).localeCompare(String(b.title));
      });

    if (categoryGoals.length === 0) {
      container.innerHTML = `
        <article class="card empty-todo-list">
          No to-dos yet.
        </article>
      `;
      return;
    }

    container.innerHTML = categoryGoals.map((goal) => {
      const state = getGoalDueState(goal);

      return `
        <article class="todo-card ${state.className}">
          <button
            class="todo-toggle"
            data-toggle-goal="${goal.id}"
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
                <span class="todo-date">
                  Due ${escapeHtml(formatLongDate(goal.deadline))}
                </span>

                <span class="todo-badge">${escapeHtml(state.label)}</span>
              </span>
            </span>
          </button>

          <button
            class="todo-delete"
            data-delete-goal="${goal.id}"
            type="button"
            aria-label="Delete ${escapeHtml(goal.title)}"
            title="Delete"
          >
            ×
          </button>
        </article>
      `;
    }).join("");
  });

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

/* ---------------- School assignments ---------------- */

const SCHOOL_CLASSES = {
  "data-visualization": { name: "Data Visualization", icon: "📊" },
  "polymers-composites": { name: "Polymers & Composites", icon: "🧪" },
  "computational-fluid-dynamics": { name: "Computational Fluid Dynamics", icon: "💨" }
};

let activeSchoolClassId = null;
let editingSchoolAssignmentId = null;

const schoolHome = document.querySelector("#school-home");
const schoolClassView = document.querySelector("#school-class-view");
const schoolClassTitle = document.querySelector("#school-class-title");
const schoolAssignmentList = document.querySelector("#school-assignment-list");
const assignmentDialog = document.querySelector("#assignment-dialog");
const assignmentForm = document.querySelector("#assignment-form");
const subdeadlineBuilder = document.querySelector("#subdeadline-builder");

function normalizeSchoolAssignments() {
  if (!Array.isArray(data.schoolAssignments)) data.schoolAssignments = [];
  data.schoolAssignments = data.schoolAssignments.map((assignment) => ({
    id: assignment.id || makeId(),
    classId: SCHOOL_CLASSES[assignment.classId] ? assignment.classId : "data-visualization",
    title: String(assignment.title || "Untitled assignment"),
    deadline: assignment.deadline || todayKey(),
    completed: Boolean(assignment.completed),
    completedAt: assignment.completedAt || null,
    subdeadlines: Array.isArray(assignment.subdeadlines)
      ? assignment.subdeadlines.map((sub) => ({
          id: sub.id || makeId(),
          title: String(sub.title || "Untitled subdeadline"),
          deadline: sub.deadline || assignment.deadline || todayKey(),
          completed: Boolean(sub.completed),
          completedAt: sub.completedAt || null
        }))
      : []
  }));
  saveData();
}
normalizeSchoolAssignments();

function getDeadlineState(deadline, completed = false) {
  if (completed) return { className: "deadline-completed", label: "Completed" };
  const daysRemaining = daysBetween(todayKey(), deadline);
  if (daysRemaining < 0) {
    const overdue = Math.abs(daysRemaining);
    return { className: "deadline-overdue", label: `${overdue} ${overdue === 1 ? "day" : "days"} overdue` };
  }
  if (daysRemaining === 0) return { className: "deadline-today", label: "Due today" };
  if (daysRemaining <= 3) return { className: "deadline-soon", label: daysRemaining === 1 ? "Due tomorrow" : `${daysRemaining} days left` };
  if (daysRemaining <= 7) return { className: "deadline-week", label: `${daysRemaining} days left` };
  return { className: "deadline-later", label: `${daysRemaining} days left` };
}

function assignmentIsComplete(assignment) {
  if (!assignment.subdeadlines?.length) return Boolean(assignment.completed);
  return assignment.subdeadlines.every((sub) => sub.completed);
}

function getAssignmentProgress(assignment) {
  if (!assignment.subdeadlines?.length) return assignment.completed ? 100 : 0;
  return (assignment.subdeadlines.filter((sub) => sub.completed).length / assignment.subdeadlines.length) * 100;
}

function openSchoolClass(classId) {
  if (!SCHOOL_CLASSES[classId] || !schoolHome || !schoolClassView) return;
  activeSchoolClassId = classId;
  schoolHome.hidden = true;
  schoolClassView.hidden = false;
  if (schoolClassTitle) schoolClassTitle.textContent = SCHOOL_CLASSES[classId].name;
  renderSchoolAssignments();
}

document.querySelectorAll("[data-open-class]").forEach((button) => {
  button.addEventListener("click", () => openSchoolClass(button.dataset.openClass));
});

document.querySelector("#school-back-button")?.addEventListener("click", () => {
  activeSchoolClassId = null;
  if (schoolClassView) schoolClassView.hidden = true;
  if (schoolHome) schoolHome.hidden = false;
  renderSchoolHome();
});

function setAssignmentDialogMode(editing) {
  assignmentDialog?.querySelector("h2") && (assignmentDialog.querySelector("h2").textContent = editing ? "Edit Assignment" : "New Assignment");
  const submit = assignmentForm?.querySelector('button[type="submit"]');
  if (submit) submit.textContent = editing ? "Save Changes" : "Create Assignment";
}

document.querySelector("#add-assignment-button")?.addEventListener("click", () => {
  if (!activeSchoolClassId || !assignmentForm || !assignmentDialog) return;
  editingSchoolAssignmentId = null;
  assignmentForm.reset();
  document.querySelector("#assignment-class-id").value = activeSchoolClassId;
  document.querySelector("#assignment-deadline").value = todayKey();
  if (subdeadlineBuilder) subdeadlineBuilder.innerHTML = "";
  setAssignmentDialogMode(false);
  assignmentDialog.showModal();
  setTimeout(() => document.querySelector("#assignment-title")?.focus(), 0);
});

document.querySelector("#cancel-assignment")?.addEventListener("click", () => {
  editingSchoolAssignmentId = null;
  assignmentDialog?.close();
});

document.querySelector("#add-subdeadline-row")?.addEventListener("click", () => addSubdeadlineBuilderRow());

function addSubdeadlineBuilderRow(existingSubdeadline = null) {
  if (!subdeadlineBuilder) return;
  const row = document.createElement("div");
  row.className = "subdeadline-builder-row";
  if (existingSubdeadline?.id) row.dataset.subdeadlineId = existingSubdeadline.id;
  row.dataset.completed = existingSubdeadline?.completed ? "true" : "false";
  row.dataset.completedAt = existingSubdeadline?.completedAt || "";
  row.innerHTML = `
    <label>Task
      <input class="subdeadline-title-input" type="text" placeholder="Questions 1–3" value="${existingSubdeadline ? escapeHtml(existingSubdeadline.title) : ""}">
    </label>
    <label class="subdeadline-date-field">Due
      <input class="subdeadline-date-input" type="date" value="${existingSubdeadline?.deadline || ""}">
    </label>
    <button class="remove-subdeadline-row" type="button" aria-label="Remove subdeadline">×</button>
  `;
  row.querySelector(".remove-subdeadline-row")?.addEventListener("click", () => row.remove());
  subdeadlineBuilder.appendChild(row);
}

function editSchoolAssignment(assignmentId) {
  const assignment = data.schoolAssignments.find((item) => item.id === assignmentId);
  if (!assignment || !assignmentForm || !assignmentDialog) return;
  editingSchoolAssignmentId = assignment.id;
  activeSchoolClassId = assignment.classId;
  assignmentForm.reset();
  document.querySelector("#assignment-class-id").value = assignment.classId;
  document.querySelector("#assignment-title").value = assignment.title;
  document.querySelector("#assignment-deadline").value = assignment.deadline;
  if (subdeadlineBuilder) subdeadlineBuilder.innerHTML = "";
  assignment.subdeadlines.forEach((sub) => addSubdeadlineBuilderRow(sub));
  setAssignmentDialogMode(true);
  assignmentDialog.showModal();
}

assignmentForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const classId = document.querySelector("#assignment-class-id")?.value || "";
  const title = document.querySelector("#assignment-title")?.value.trim() || "";
  const deadline = document.querySelector("#assignment-deadline")?.value || "";
  if (!SCHOOL_CLASSES[classId] || !title || !deadline) return;

  const subdeadlines = [];
  let invalid = false;
  document.querySelectorAll(".subdeadline-builder-row").forEach((row) => {
    const subTitle = row.querySelector(".subdeadline-title-input")?.value.trim() || "";
    const subDeadline = row.querySelector(".subdeadline-date-input")?.value || "";
    if (!subTitle && !subDeadline) return;
    if (!subTitle || !subDeadline) { invalid = true; return; }
    if (subDeadline > deadline) { invalid = true; return; }
    subdeadlines.push({
      id: row.dataset.subdeadlineId || makeId(),
      title: subTitle,
      deadline: subDeadline,
      completed: row.dataset.completed === "true",
      completedAt: row.dataset.completedAt || null
    });
  });
  if (invalid) {
    alert("Each subdeadline needs a task name and due date, and cannot be after the final assignment due date.");
    return;
  }

  if (editingSchoolAssignmentId) {
    const assignment = data.schoolAssignments.find((item) => item.id === editingSchoolAssignmentId);
    if (!assignment) return;
    assignment.classId = classId;
    assignment.title = title;
    assignment.deadline = deadline;
    assignment.subdeadlines = subdeadlines;
    if (subdeadlines.length) {
      assignment.completed = subdeadlines.every((sub) => sub.completed);
      assignment.completedAt = assignment.completed ? (assignment.completedAt || new Date().toISOString()) : null;
    }
  } else {
    data.schoolAssignments.push({ id: makeId(), classId, title, deadline, completed: false, completedAt: null, subdeadlines });
  }

  saveData();
  editingSchoolAssignmentId = null;
  assignmentDialog.close();
  renderSchoolAssignments();
  renderSchoolHome();
  renderScore();
});

function toggleSubdeadline(assignmentId, subdeadlineId) {
  const assignment = data.schoolAssignments.find((item) => item.id === assignmentId);
  const sub = assignment?.subdeadlines.find((item) => item.id === subdeadlineId);
  if (!assignment || !sub) return;
  sub.completed = !sub.completed;
  sub.completedAt = sub.completed ? new Date().toISOString() : null;
  assignment.completed = assignment.subdeadlines.length > 0 && assignment.subdeadlines.every((item) => item.completed);
  assignment.completedAt = assignment.completed ? (assignment.completedAt || new Date().toISOString()) : null;
  saveData(); renderSchoolAssignments(); renderSchoolHome(); renderScore();
}

function toggleSchoolAssignment(assignmentId) {
  const assignment = data.schoolAssignments.find((item) => item.id === assignmentId);
  if (!assignment || assignment.subdeadlines.length) return;
  assignment.completed = !assignment.completed;
  assignment.completedAt = assignment.completed ? new Date().toISOString() : null;
  saveData(); renderSchoolAssignments(); renderSchoolHome(); renderScore();
}

function deleteSchoolAssignment(assignmentId) {
  const assignment = data.schoolAssignments.find((item) => item.id === assignmentId);
  if (!assignment || !confirm(`Delete "${assignment.title}"?`)) return;
  data.schoolAssignments = data.schoolAssignments.filter((item) => item.id !== assignmentId);
  saveData(); renderSchoolAssignments(); renderSchoolHome(); renderScore();
}

function renderSchoolAssignments() {
  if (!activeSchoolClassId || !schoolAssignmentList) return;
  const assignments = data.schoolAssignments
    .filter((assignment) => assignment.classId === activeSchoolClassId)
    .sort((a, b) => Number(assignmentIsComplete(a)) - Number(assignmentIsComplete(b)) || a.deadline.localeCompare(b.deadline));

  if (!assignments.length) {
    schoolAssignmentList.innerHTML = '<article class="card secondary-text">No assignments yet.</article>';
    return;
  }

  schoolAssignmentList.innerHTML = assignments.map((assignment) => {
    const complete = assignmentIsComplete(assignment);
    const state = getDeadlineState(assignment.deadline, complete);
    const progress = getAssignmentProgress(assignment);
    const completedCount = assignment.subdeadlines.filter((sub) => sub.completed).length;
    const subs = [...assignment.subdeadlines].sort((a,b) => a.deadline.localeCompare(b.deadline));
    const subHtml = subs.length ? `<div class="subdeadline-list">${subs.map((sub) => {
      const subState = getDeadlineState(sub.deadline, sub.completed);
      return `<div class="subdeadline-row ${sub.completed ? "subdeadline-completed" : ""}">
        <button class="subdeadline-toggle" type="button" data-assignment-id="${assignment.id}" data-subdeadline-id="${sub.id}">
          <span class="subdeadline-check">${sub.completed ? "✓" : ""}</span>
          <span class="subdeadline-copy"><strong class="subdeadline-title">${escapeHtml(sub.title)}</strong><span class="subdeadline-date">Due ${escapeHtml(formatLongDate(sub.deadline))} • ${escapeHtml(subState.label)}</span></span>
        </button>
      </div>`;
    }).join("")}</div>` : "";

    return `<article class="assignment-card ${state.className}">
      <div class="assignment-main">
        <div class="assignment-heading"><div><h3>${escapeHtml(assignment.title)}</h3><p class="assignment-due">Final due: ${escapeHtml(formatLongDate(assignment.deadline))}</p></div><span class="assignment-badge">${escapeHtml(state.label)}</span></div>
        ${subs.length ? `<div class="assignment-progress-text"><span>${completedCount} of ${subs.length} complete</span><span>${Math.round(progress)}%</span></div><div class="assignment-progress-track"><div class="assignment-progress-fill" style="width:${progress}%"></div></div>` : `<button type="button" class="assignment-simple-toggle" data-toggle-assignment="${assignment.id}">${assignment.completed ? "✓ Completed" : "○ Mark complete"}</button>`}
        <div class="assignment-actions"><button type="button" class="assignment-edit-button" data-edit-assignment="${assignment.id}">Edit</button><button type="button" class="assignment-delete-button" data-delete-assignment="${assignment.id}" aria-label="Delete assignment">×</button></div>
      </div>${subHtml}</article>`;
  }).join("");

  document.querySelectorAll("[data-subdeadline-id]").forEach((button) => button.addEventListener("click", () => toggleSubdeadline(button.dataset.assignmentId, button.dataset.subdeadlineId)));
  document.querySelectorAll("[data-toggle-assignment]").forEach((button) => button.addEventListener("click", () => toggleSchoolAssignment(button.dataset.toggleAssignment)));
  document.querySelectorAll("[data-edit-assignment]").forEach((button) => button.addEventListener("click", () => editSchoolAssignment(button.dataset.editAssignment)));
  document.querySelectorAll("[data-delete-assignment]").forEach((button) => button.addEventListener("click", () => deleteSchoolAssignment(button.dataset.deleteAssignment)));
}

function getNextSchoolResponsibility(classId) {
  const responsibilities = getSchoolActionItems()
    .filter((item) => item.classId === classId)
    .sort((a, b) => a.deadline.localeCompare(b.deadline));
  return responsibilities[0] || null;
}

function getSchoolActionItems() {
  const responsibilities = [];

  data.schoolAssignments
    .filter((assignment) => !assignmentIsComplete(assignment))
    .forEach((assignment) => {
      const unfinishedSubs = (assignment.subdeadlines || []).filter((sub) => !sub.completed);

      if (unfinishedSubs.length) {
        unfinishedSubs.forEach((sub) => {
          responsibilities.push({
            type: "subdeadline",
            id: sub.id,
            assignmentId: assignment.id,
            classId: assignment.classId,
            title: sub.title,
            assignmentTitle: assignment.title,
            deadline: sub.deadline,
            finalDeadline: assignment.deadline
          });
        });
      } else if (!assignment.subdeadlines?.length) {
        responsibilities.push({
          type: "assignment",
          id: assignment.id,
          assignmentId: assignment.id,
          classId: assignment.classId,
          title: assignment.title,
          assignmentTitle: assignment.title,
          deadline: assignment.deadline,
          finalDeadline: assignment.deadline
        });
      }
    });

  return responsibilities.sort((a, b) =>
    a.deadline.localeCompare(b.deadline) ||
    SCHOOL_CLASSES[a.classId].name.localeCompare(SCHOOL_CLASSES[b.classId].name) ||
    a.title.localeCompare(b.title)
  );
}

function schoolRelativeDateLabel(dateKey) {
  const difference = daysBetween(todayKey(), dateKey);
  if (difference < 0) {
    const amount = Math.abs(difference);
    return `${amount} ${amount === 1 ? "day" : "days"} overdue`;
  }
  if (difference === 0) return "Today";
  if (difference === 1) return "Tomorrow";
  return new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric"
  }).format(parseDateKey(dateKey));
}

function schoolDateGroupLabel(dateKey) {
  const difference = daysBetween(todayKey(), dateKey);
  if (difference === 0) return "Today";
  if (difference === 1) return "Tomorrow";
  if (difference < 0) return "Overdue";
  return new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    month: "short",
    day: "numeric"
  }).format(parseDateKey(dateKey));
}

function schoolDashboardItemHtml(item) {
  const classInfo = SCHOOL_CLASSES[item.classId];
  const state = getDeadlineState(item.deadline, false);
  const isSubdeadline = item.type === "subdeadline";
  const actionAttributes = isSubdeadline
    ? `data-dashboard-subdeadline="${item.id}" data-dashboard-assignment="${item.assignmentId}"`
    : `data-dashboard-assignment-toggle="${item.assignmentId}"`;

  return `
    <article class="school-priority-item ${state.className}">
      <button class="school-priority-check" type="button" ${actionAttributes} aria-label="Complete ${escapeHtml(item.title)}">
        <span aria-hidden="true"></span>
      </button>

      <button class="school-priority-main" type="button" data-dashboard-open-class="${item.classId}">
        <span class="school-priority-title">${escapeHtml(item.title)}</span>
        <span class="school-priority-context">
          <span class="school-class-chip">${classInfo.icon} ${escapeHtml(classInfo.name)}</span>
          ${isSubdeadline ? `<span class="school-parent-assignment">${escapeHtml(item.assignmentTitle)}</span>` : ""}
        </span>
      </button>

      <div class="school-priority-due">
        <strong>${escapeHtml(schoolRelativeDateLabel(item.deadline))}</strong>
        <small>${escapeHtml(formatChartDate(item.deadline))}</small>
      </div>
    </article>
  `;
}

function bindSchoolDashboardActions() {
  document.querySelectorAll("[data-dashboard-subdeadline]").forEach((button) => {
    button.addEventListener("click", () => {
      toggleSubdeadline(button.dataset.dashboardAssignment, button.dataset.dashboardSubdeadline);
    });
  });

  document.querySelectorAll("[data-dashboard-assignment-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      toggleSchoolAssignment(button.dataset.dashboardAssignmentToggle);
    });
  });

  document.querySelectorAll("[data-dashboard-open-class]").forEach((button) => {
    button.addEventListener("click", () => openSchoolClass(button.dataset.dashboardOpenClass));
  });
}

function renderSchoolDashboard() {
  const stats = document.querySelector("#school-dashboard-stats");
  const list = document.querySelector("#school-priority-list");
  const dateLabel = document.querySelector("#school-dashboard-date");
  if (!stats || !list) return;

  if (dateLabel) {
    dateLabel.textContent = new Intl.DateTimeFormat(undefined, {
      weekday: "short",
      month: "short",
      day: "numeric"
    }).format(new Date());
  }

  const items = getSchoolActionItems();
  const today = todayKey();
  const sevenDaysOutDate = parseDateKey(today);
  sevenDaysOutDate.setDate(sevenDaysOutDate.getDate() + 7);
  const sevenDaysOut = dateKeyFromDate(sevenDaysOutDate);

  const overdue = items.filter((item) => item.deadline < today);
  const dueToday = items.filter((item) => item.deadline === today);
  const upcoming = items.filter((item) => item.deadline > today && item.deadline <= sevenDaysOut);

  stats.innerHTML = `
    <div class="school-dashboard-stat ${overdue.length ? "has-overdue" : ""}">
      <strong>${overdue.length}</strong><span>Overdue</span>
    </div>
    <div class="school-dashboard-stat ${dueToday.length ? "has-today" : ""}">
      <strong>${dueToday.length}</strong><span>Due today</span>
    </div>
    <div class="school-dashboard-stat">
      <strong>${upcoming.length}</strong><span>Next 7 days</span>
    </div>
  `;

  const visible = [...overdue, ...dueToday, ...upcoming];

  if (!visible.length) {
    const next = items[0];
    list.innerHTML = `
      <div class="school-all-clear">
        <span class="school-all-clear-icon">✓</span>
        <div>
          <strong>You're clear for the next 7 days.</strong>
          <p>${next ? `Next up: ${escapeHtml(next.title)} on ${escapeHtml(formatLongDate(next.deadline))}.` : "No unfinished school responsibilities are currently listed."}</p>
        </div>
      </div>
    `;
    return;
  }

  const sections = [];
  if (overdue.length) sections.push({ label: "Overdue", items: overdue, tone: "overdue" });
  if (dueToday.length) sections.push({ label: "Today", items: dueToday, tone: "today" });

  const upcomingByDate = new Map();
  upcoming.forEach((item) => {
    if (!upcomingByDate.has(item.deadline)) upcomingByDate.set(item.deadline, []);
    upcomingByDate.get(item.deadline).push(item);
  });
  [...upcomingByDate.entries()].forEach(([date, dateItems]) => {
    sections.push({ label: schoolDateGroupLabel(date), items: dateItems, tone: "upcoming" });
  });

  list.innerHTML = sections.map((section) => `
    <section class="school-priority-group school-priority-${section.tone}">
      <div class="school-priority-group-heading">
        <h3>${escapeHtml(section.label)}</h3>
        <span>${section.items.length}</span>
      </div>
      <div class="school-priority-items">
        ${section.items.map(schoolDashboardItemHtml).join("")}
      </div>
    </section>
  `).join("");

  bindSchoolDashboardActions();
}

function renderSchoolHome() {
  renderSchoolDashboard();

  Object.keys(SCHOOL_CLASSES).forEach((classId) => {
    const summary = document.querySelector(`#class-summary-${classId}`);
    if (!summary) return;
    const active = data.schoolAssignments.filter((assignment) => assignment.classId === classId && !assignmentIsComplete(assignment));
    const next = getNextSchoolResponsibility(classId);
    if (!active.length) summary.textContent = "No active assignments";
    else if (!next) summary.textContent = `${active.length} active`;
    else summary.textContent = `${active.length} active • Next: ${next.title} • ${getDeadlineState(next.deadline).label}`;
  });
}


/* ---------------- School email reminders ---------------- */

function getSchoolEmailConfig() {
  return {
    enabled: Boolean(data.emailReminders?.enabled),
    endpoint: String(data.emailReminders?.endpoint || "").trim(),
    token: String(data.emailReminders?.token || "").trim(),
    recipient: "amcooney@asu.edu"
  };
}

function buildSchoolEmailPayload(action = "sync") {
  const config = getSchoolEmailConfig();
  const responsibilities = typeof getSchoolActionItems === "function"
    ? getSchoolActionItems().map((item) => ({
        type: item.type,
        id: item.id,
        assignmentId: item.assignmentId,
        classId: item.classId,
        className: SCHOOL_CLASSES[item.classId]?.name || item.classId,
        title: item.title,
        assignmentTitle: item.assignmentTitle,
        deadline: item.deadline,
        finalDeadline: item.finalDeadline
      }))
    : [];

  return {
    action,
    token: config.token,
    recipient: config.recipient,
    timezone: "America/Phoenix",
    responsibilities,
    syncedAt: new Date().toISOString()
  };
}

function queueSchoolEmailSync() {
  const config = getSchoolEmailConfig();
  if (!config.enabled || !config.endpoint || !config.token) return;

  window.clearTimeout(schoolEmailSyncTimer);
  schoolEmailSyncTimer = window.setTimeout(() => {
    syncSchoolEmailReminders(false);
  }, 700);
}

async function postSchoolEmailPayload(action = "sync") {
  const config = getSchoolEmailConfig();
  if (!config.endpoint || !config.token) {
    throw new Error("Add the Apps Script web app URL and sync token first.");
  }

  // text/plain keeps this a simple cross-origin POST. Apps Script may return
  // an opaque response, which is fine because the request itself is what matters.
  await fetch(config.endpoint, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(buildSchoolEmailPayload(action))
  });
}

async function syncSchoolEmailReminders(showStatus = true) {
  const status = document.querySelector("#school-email-status");
  try {
    await postSchoolEmailPayload("sync");
    data.emailReminders.lastSyncAt = new Date().toISOString();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    if (showStatus && status) {
      status.textContent = "School deadlines synced for the next briefing.";
      status.className = "school-email-status is-success";
    }
    renderSchoolEmailSettings();
  } catch (error) {
    console.error("School email sync failed:", error);
    if (status) {
      status.textContent = error.message || "Could not sync email reminders.";
      status.className = "school-email-status is-error";
    }
  }
}

async function sendSchoolEmailTest() {
  const status = document.querySelector("#school-email-status");
  try {
    if (status) {
      status.textContent = "Sending test briefing…";
      status.className = "school-email-status";
    }
    await postSchoolEmailPayload("test");
    if (status) {
      status.textContent = "Test request sent. Check amcooney@asu.edu in a moment.";
      status.className = "school-email-status is-success";
    }
  } catch (error) {
    console.error("School email test failed:", error);
    if (status) {
      status.textContent = error.message || "Could not send the test briefing.";
      status.className = "school-email-status is-error";
    }
  }
}

function renderSchoolEmailSettings() {
  const endpointInput = document.querySelector("#school-email-endpoint");
  const tokenInput = document.querySelector("#school-email-token");
  const enabledInput = document.querySelector("#school-email-enabled");
  const status = document.querySelector("#school-email-status");
  if (!endpointInput || !tokenInput || !enabledInput) return;

  endpointInput.value = data.emailReminders?.endpoint || "";
  tokenInput.value = data.emailReminders?.token || "";
  enabledInput.checked = Boolean(data.emailReminders?.enabled);

  if (status && data.emailReminders?.lastSyncAt) {
    const synced = new Date(data.emailReminders.lastSyncAt);
    if (!Number.isNaN(synced.getTime())) {
      status.textContent = `Last synced ${new Intl.DateTimeFormat(undefined, {
        month: "short", day: "numeric", hour: "numeric", minute: "2-digit"
      }).format(synced)}.`;
      status.className = "school-email-status";
    }
  }
}

const schoolEmailForm = document.querySelector("#school-email-form");
schoolEmailForm?.addEventListener("submit", async (event) => {
  event.preventDefault();

  const endpoint = document.querySelector("#school-email-endpoint")?.value.trim() || "";
  const token = document.querySelector("#school-email-token")?.value.trim() || "";
  const enabled = Boolean(document.querySelector("#school-email-enabled")?.checked);

  if (enabled && (!endpoint || !token)) {
    const status = document.querySelector("#school-email-status");
    if (status) {
      status.textContent = "Enter the Apps Script web app URL and sync token before enabling reminders.";
      status.className = "school-email-status is-error";
    }
    return;
  }

  data.emailReminders = {
    ...data.emailReminders,
    enabled,
    endpoint,
    token,
    recipient: "amcooney@asu.edu",
    timeLabel: "8:00 AM Arizona time"
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  renderSchoolEmailSettings();

  if (enabled) await syncSchoolEmailReminders(true);
});

document.querySelector("#school-email-test")?.addEventListener("click", sendSchoolEmailTest);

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

  if (!book.title || !Number(book.totalPages) || !book.startDate || !book.deadline) {
    container.innerHTML = `<p class="secondary-text">Add your book, current page, start date, and finish date.</p>`;
    clearChart("#book-chart");
    return;
  }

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
      ctx.fillStyle = band.fullLabel === "Divided Kingdom" ? "#ffffff" : "#1c1c1e";
      ctx.globalAlpha = 0.86;
      ctx.font = "700 10px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText(band.label, left + (right - left) / 2, padding.top + 7, Math.max(40, right - left - 8));
      ctx.restore();
    }
  });

  // Fixed podcast-day axis: 0 to 365.
  const yTicks = [0, 50, 100, 150, 200, 250, 300, 350, 365];
  ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
  yTicks.forEach((tick) => {
    const y = yForValue(tick);
    ctx.strokeStyle = tick === 365 ? "rgba(52,199,89,.55)" : "rgba(110,110,115,.22)";
    ctx.lineWidth = tick === 365 ? 1.5 : 1;
    ctx.beginPath();
    ctx.moveTo(padding.left, y);
    ctx.lineTo(width - padding.right, y);
    ctx.stroke();
    ctx.fillStyle = "#6e6e73";
    ctx.textAlign = "right";
    ctx.fillText(String(tick), padding.left - 8, y + 4);
  });

  // X-axis date labels.
  const tickCount = Math.min(bibleChartView.mode === "full" ? 7 : 6, dateKeys.length);
  for (let tick = 0; tick < tickCount; tick += 1) {
    const index = Math.round((tick / Math.max(tickCount - 1, 1)) * (dateKeys.length - 1));
    ctx.fillStyle = "#6e6e73";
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

  ctx.fillStyle = "#1c1c1e";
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
    ctx.strokeStyle = "rgba(28,28,30,.55)";
    ctx.lineWidth = 1.25;
    ctx.setLineDash([3, 4]);
    ctx.beginPath();
    ctx.moveTo(x, padding.top);
    ctx.lineTo(x, padding.top + plotHeight);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "#1c1c1e";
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

  if (nonproductiveMinutes <= target) return 30;
  return clamp(30 * (target / nonproductiveMinutes), 0, 30);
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
    <p class="secondary-text">Screen Time score: ${getScreenTimeScore().toFixed(1)} / 30</p>
  `;
}

/* ---------------- Productivity score ---------------- */

function getGoalScore() {
  const today = todayKey();
  const responsibilities = [];

  data.goals.filter((goal) => goal.category !== "school").forEach((goal) => {
    if (goal.completed) {
      if (goal.completedAt?.slice(0, 10) === today) responsibilities.push({ completed: true });
    } else if (goal.deadline <= today) {
      responsibilities.push({ completed: false });
    }
  });

  data.schoolAssignments.forEach((assignment) => {
    if (assignment.subdeadlines.length) {
      assignment.subdeadlines.forEach((sub) => {
        if (sub.completed) {
          if (sub.completedAt?.slice(0, 10) === today) responsibilities.push({ completed: true });
        } else if (sub.deadline <= today) responsibilities.push({ completed: false });
      });
    } else if (assignment.completed) {
      if (assignment.completedAt?.slice(0, 10) === today) responsibilities.push({ completed: true });
    } else if (assignment.deadline <= today) responsibilities.push({ completed: false });
  });

  if (!responsibilities.length) return 70;
  return (responsibilities.filter((item) => item.completed).length / responsibilities.length) * 70;
}

function getProductivityScore() {
  const goalScore = getGoalScore();
  const screenScore = getScreenTimeScore();
  return {
    goalScore,
    screenScore,
    total: Math.round(goalScore + screenScore)
  };
}

function renderScore() {
  const score = getProductivityScore();
  document.querySelector("#score-value").textContent = score.total;
  document.querySelector("#review-score").textContent = score.total;
  document.querySelector("#score-breakdown").innerHTML = `
    <div class="score-row"><span>To-do completion</span><strong>${score.goalScore.toFixed(1)} / 70</strong></div>
    <div class="score-row"><span>Screen Time</span><strong>${score.screenScore.toFixed(1)} / 30</strong></div>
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
  renderSchoolHome();
  renderSchoolEmailSettings();
  if (activeSchoolClassId) renderSchoolAssignments();
  renderWorkClockIn();
  renderWeight();
  renderBook();
  renderBible();
  renderScreenTime();
  renderScore();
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
  const exportBtn = document.querySelector("#export-data-button");
  const importBtn = document.querySelector("#import-data-button");
  const importInput = document.querySelector("#import-data-input");

  function applyTheme(theme) {
    const isDark = theme === "dark";
    document.documentElement.classList.toggle("dark", isDark);
    if (themeLabel) {
      themeLabel.textContent = isDark ? "Light mode" : "Dark mode";
    }
  }

  const savedTheme = localStorage.getItem(THEME_KEY) || "light";
  applyTheme(savedTheme);

  themeBtn?.addEventListener("click", () => {
    const nextTheme = document.documentElement.classList.contains("dark") ? "light" : "dark";
    localStorage.setItem(THEME_KEY, nextTheme);
    applyTheme(nextTheme);
  });

  exportBtn?.addEventListener("click", () => {
    const raw = localStorage.getItem(STORAGE_KEY) || JSON.stringify(data, null, 2);
    const blob = new Blob([raw], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const dateStr = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `productivity-backup-${dateStr}.json`;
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
        window.location.reload();
      } catch (err) {
        alert("Could not import backup: invalid JSON file.");
      }
    };
    reader.readAsText(file);
    importInput.value = "";
  });
})();

/* ---------------- Unified Tasks & Training Tracker ---------------- */
(function initUnifiedTasksAndTraining() {
  const CATEGORY_LABELS = {
    work: "Work",
    personal: "Personal",
    spiritual: "Faith",
    social: "Social"
  };

  let activeTaskFilter = "all";
  const unifiedGoalsEl = document.querySelector("#unified-goals");
  const filterPills = document.querySelectorAll("#task-filter-pills .filter-pill");
  const addUnifiedBtn = document.querySelector("#add-unified-goal-button");
  const goalCategoryHidden = document.querySelector("#goal-category");
  const goalCategorySelect = document.querySelector("#goal-category-select");
  const goalDialogEl = document.querySelector("#goal-dialog");
  const goalFormEl = document.querySelector("#goal-form");

  function renderUnifiedGoals() {
    if (!unifiedGoalsEl) return;
    const cats = activeTaskFilter === "all" ? categories : [activeTaskFilter];
    const items = [];
    cats.forEach((cat) => {
      const list = Array.isArray(data.goals?.[cat]) ? data.goals[cat] : [];
      list.forEach((goal) => items.push({ category: cat, goal }));
    });

    if (items.length === 0) {
      unifiedGoalsEl.innerHTML = `<p class="secondary-text">No to-dos here yet. Click "Add to-do" to create one.</p>`;
      return;
    }

    unifiedGoalsEl.innerHTML = "";
    items.forEach(({ category, goal }) => {
      const card = document.createElement("article");
      card.className = `goal-card${goal.completed ? " completed" : ""}`;

      const top = document.createElement("div");
      top.className = "goal-top-line";

      const left = document.createElement("div");
      left.style.display = "flex";
      left.style.alignItems = "center";
      left.style.gap = "10px";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = Boolean(goal.completed);
      checkbox.setAttribute("aria-label", `Mark ${goal.title} complete`);
      checkbox.addEventListener("change", () => {
        goal.completed = checkbox.checked;
        if (typeof saveData === "function") saveData();
        renderUnifiedGoals();
      });

      const title = document.createElement("span");
      title.textContent = goal.title || "Untitled";
      if (goal.completed) {
        title.style.textDecoration = "line-through";
        title.style.opacity = "0.6";
      }

      left.appendChild(checkbox);
      left.appendChild(title);

      const right = document.createElement("div");
      right.style.display = "flex";
      right.style.alignItems = "center";
      right.style.gap = "8px";

      const badge = document.createElement("span");
      badge.className = "category-badge";
      badge.textContent = CATEGORY_LABELS[category] || category;

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "delete-goal-button";
      delBtn.textContent = "Delete";
      delBtn.addEventListener("click", () => {
        data.goals[category] = (data.goals[category] || []).filter((g) => g.id !== goal.id);
        if (typeof saveData === "function") saveData();
        renderUnifiedGoals();
      });

      right.appendChild(badge);
      right.appendChild(delBtn);

      top.appendChild(left);
      top.appendChild(right);
      card.appendChild(top);
      unifiedGoalsEl.appendChild(card);
    });
  }

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      activeTaskFilter = pill.dataset.filter || "all";
      filterPills.forEach((p) => p.classList.toggle("active", p === pill));
      renderUnifiedGoals();
    });
  });

  if (goalCategorySelect && goalCategoryHidden) {
    goalCategorySelect.addEventListener("change", () => {
      goalCategoryHidden.value = goalCategorySelect.value;
    });
  }

  addUnifiedBtn?.addEventListener("click", () => {
    const defaultCat = activeTaskFilter === "all" ? "work" : activeTaskFilter;
    if (goalCategorySelect) goalCategorySelect.value = defaultCat;
    if (goalCategoryHidden) goalCategoryHidden.value = defaultCat;
    goalDialogEl?.showModal();
  });

  goalFormEl?.addEventListener("submit", () => {
    setTimeout(renderUnifiedGoals, 0);
  });

  renderUnifiedGoals();

  /* --- Training / Lifting Tracker --- */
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
  const streakTextEl = document.querySelector("#training-streak-text");

  if (workoutDateInput && !workoutDateInput.value) {
    workoutDateInput.value = new Date().toISOString().slice(0, 10);
  }

  function getMondayOfCurrentWeek() {
    const now = new Date();
    const day = now.getDay();
    const diff = (day === 0 ? -6 : 1 - day);
    const monday = new Date(now);
    monday.setDate(now.getDate() + diff);
    monday.setHours(0, 0, 0, 0);
    return monday;
  }

  function renderTraining() {
    const workouts = Array.isArray(data.workouts) ? data.workouts : [];
    const sorted = [...workouts].sort((a, b) => (b.date || "").localeCompare(a.date || ""));

    // Weekly strip (Mon - Sun)
    if (weekStripEl) {
      const monday = getMondayOfCurrentWeek();
      const dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
      const workoutDates = new Set(workouts.map((w) => w.date));
      let weekCount = 0;

      weekStripEl.innerHTML = "";
      dayNames.forEach((label, idx) => {
        const d = new Date(monday);
        d.setDate(monday.getDate() + idx);
        const iso = d.toISOString().slice(0, 10);
        const done = workoutDates.has(iso);
        if (done) weekCount += 1;

        const cell = document.createElement("div");
        cell.className = `week-day-pill${done ? " done" : ""}`;
        cell.innerHTML = `<span>${label}</span><strong>${done ? "✓" : "–"}</strong>`;
        weekStripEl.appendChild(cell);
      });

      if (weekBadgeEl) {
        weekBadgeEl.textContent = `${weekCount} workout${weekCount === 1 ? "" : "s"} this week`;
      }
      if (streakTextEl) {
        streakTextEl.textContent = `Total logged: ${workouts.length} workout${workouts.length === 1 ? "" : "s"}`;
      }
    }

    if (!workoutListEl) return;
    if (sorted.length === 0) {
      workoutListEl.innerHTML = `<p class="secondary-text">No workouts logged yet. Add your first session on the left.</p>`;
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
      metaEl.textContent = w.duration ? `${w.date} · ${w.duration} min` : w.date;
      titleWrap.appendChild(titleEl);
      titleWrap.appendChild(metaEl);

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "delete-goal-button";
      delBtn.textContent = "Delete";
      delBtn.addEventListener("click", () => {
        data.workouts = data.workouts.filter((item) => item.id !== w.id);
        if (typeof saveData === "function") saveData();
        renderTraining();
      });

      top.appendChild(titleWrap);
      top.appendChild(delBtn);
      card.appendChild(top);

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
    const date = workoutDateInput?.value || new Date().toISOString().slice(0, 10);
    const duration = workoutDurationInput?.value ? Number(workoutDurationInput.value) : null;
    const notes = workoutNotesInput?.value.trim() || "";
    if (!title) return;

    data.workouts.push({
      id: `w-${Date.now()}`,
      title,
      date,
      duration,
      notes
    });

    if (typeof saveData === "function") saveData();
    workoutForm.reset();
    if (workoutDateInput) workoutDateInput.value = new Date().toISOString().slice(0, 10);
    renderTraining();
  });

  renderTraining();
})();

/* ---------------- Seamless Morning Glory Auto-Height ---------------- */
(function initMorningGloryFrame() {
  const frame = document.querySelector("#morning-glory-frame");
  if (!frame) return;

  function resizeFrame() {
    try {
      const doc = frame.contentDocument || frame.contentWindow?.document;
      if (!doc || !doc.body) return;
      doc.documentElement.style.background = "transparent";
      doc.body.style.background = "transparent";
      doc.body.style.zoom = "1";
      const contentWidth = doc.documentElement?.scrollWidth || doc.body.scrollWidth;
      const frameWidth = frame.clientWidth;
      if (frameWidth > 0 && contentWidth > frameWidth) {
        doc.body.style.zoom = String(frameWidth / contentWidth);
      }
      const height = Math.max(doc.body.scrollHeight, doc.documentElement?.scrollHeight || 0);
      if (height > 200) {
        frame.style.height = `${height + 24}px`;
      }
    } catch (_) {
      // Ignore cross-origin errors if any
    }
  }

  frame.addEventListener("load", resizeFrame);
  window.addEventListener("resize", resizeFrame);
})();

/* ---------------- Cloud Sync (Google Apps Script) ---------------- */
(function initCloudSync() {
  const SYNC_URL_KEY = "dialed-sync-url";
  const SYNC_TOKEN_KEY = "dialed-sync-token";
  const syncBtn = document.querySelector("#cloud-sync-button");

  async function callSync(action, extra = {}) {
    const url = localStorage.getItem(SYNC_URL_KEY);
    const token = localStorage.getItem(SYNC_TOKEN_KEY);
    if (!url || !token) return null;

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ token, action, ...extra })
    });
    return res.json();
  }

  syncBtn?.addEventListener("click", async () => {
    let url = localStorage.getItem(SYNC_URL_KEY) || "";
    let token = localStorage.getItem(SYNC_TOKEN_KEY) || "";

    if (!url || !token) {
      url = prompt("Paste your Google Apps Script Web App URL:", url) || "";
      if (!url.trim()) return;
      token = prompt("Paste your SYNC_TOKEN:", token) || "";
      if (!token.trim()) return;
      localStorage.setItem(SYNC_URL_KEY, url.trim());
      localStorage.setItem(SYNC_TOKEN_KEY, token.trim());
    }

    const choice = prompt('Type "push" to save this device to Cloud, or "pull" to load from Cloud:', "push");
    if (!choice) return;

    try {
      if (choice.toLowerCase().trim() === "pull") {
        const result = await callSync("loadState");
        if (result?.ok && result.state) {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(result.state));
          window.location.reload();
        } else {
          alert("No cloud state found yet (or invalid token).");
        }
      } else {
        const result = await callSync("saveState", { state: data });
        if (result?.ok) {
          alert("Synced to cloud!");
        } else {
          alert(`Sync failed: ${result?.error || "Unknown error"}`);
        }
      }
    } catch (err) {
      alert("Cloud sync error. Check your Web App URL and token.");
    }
  });
})();

document.querySelector("#mobile-sync-button")?.addEventListener("click", () => {
  document.querySelector("#cloud-sync-button")?.click();
});
