const STORAGE_KEY = "fallen_knight_rpg_v2";
const MAX_LEVEL = 100;
const XP_TABLE = {
  easy: 3,
  medium: 7,
  hard: 15
};

const STAT_META = {
  physical: { label: "Physical", color: "#00d88f" },
  mental: { label: "Mental", color: "#ffd340" },
  discipline: { label: "Discipline", color: "#ff3b5f" },
  social: { label: "Social", color: "#1f7dff" },
  intellectual: { label: "Intellect", color: "#ff8c2a" },
  ambition: { label: "Ambition", color: "#8e4dff" }
};

const BASE_TASKS = [
  { id: "workout", title: "Workout for 1 hour", type: "core", difficulty: "hard", stat: "physical" },
  { id: "wake", title: "Wake up before 8:00 AM", type: "core", difficulty: "medium", stat: "discipline" },
  { id: "nosocial", title: "No social media for 4 hours", type: "core", difficulty: "medium", stat: "discipline" },
  { id: "meditate", title: "Meditate for 10 minutes", type: "support", difficulty: "easy", stat: "mental" },
  { id: "deepwork", title: "Deep work for 60 minutes", type: "support", difficulty: "hard", stat: "intellectual" },
  { id: "social", title: "One meaningful social check-in", type: "optional", difficulty: "easy", stat: "social" },
  { id: "build", title: "Build your future for 45 minutes", type: "support", difficulty: "medium", stat: "ambition" }
];

const CHALLENGES = [
  { id: "winter_arc", title: "Winter Arc", desc: "Complete all core quests for the day." },
  { id: "stoic_mode", title: "The Stoic", desc: "No stimulation sprint for 20 minutes." },
  { id: "iron_focus", title: "Iron Focus", desc: "One distraction-free deep work block." }
];

const QUOTES = [
  "\"Discipline is choosing what you want most over what you want now.\"",
  "\"Your next form is built from today's non-negotiables.\"",
  "\"Small wins stack into unstoppable evolution.\"",
  "\"No zero days. Every action rewrites your identity.\"",
  "\"The world sees outcomes. You forge the process.\"",
  "\"You are not behind. You are in training.\"",
  "\"Become unrecognizable in 60 days.\""
];

const RANKS = [
  { min: 1, max: 5, name: "Fallen Knight", tier: "Beginner / Broken State", color: "#ff3b5f", icon: "I" },
  { min: 6, max: 10, name: "Wandering Soul", tier: "Beginner / Broken State", color: "#ff5f6d", icon: "I" },
  { min: 11, max: 15, name: "Ashen Recruit", tier: "Beginner / Broken State", color: "#ff7a59", icon: "I" },
  { min: 16, max: 20, name: "Lost Squire", tier: "Beginner / Broken State", color: "#ff8c2a", icon: "I" },
  { min: 21, max: 25, name: "Rising Warrior", tier: "Awakening Phase", color: "#ffd340", icon: "II" },
  { min: 26, max: 30, name: "Disciplined Fighter", tier: "Awakening Phase", color: "#d9ea4a", icon: "II" },
  { min: 31, max: 35, name: "Iron Trainee", tier: "Awakening Phase", color: "#8fff72", icon: "II" },
  { min: 36, max: 40, name: "Focused Guardian", tier: "Awakening Phase", color: "#37f0a8", icon: "II" },
  { min: 41, max: 45, name: "Battle Hardened", tier: "Growth Phase", color: "#05d4ff", icon: "III" },
  { min: 46, max: 50, name: "Elite Soldier", tier: "Growth Phase", color: "#1f7dff", icon: "III" },
  { min: 51, max: 55, name: "Shadow Striker", tier: "Growth Phase", color: "#4287ff", icon: "III" },
  { min: 56, max: 60, name: "Tactical Knight", tier: "Growth Phase", color: "#7398ff", icon: "III" },
  { min: 61, max: 65, name: "Relentless Commander", tier: "Advanced Discipline", color: "#8e4dff", icon: "IV" },
  { min: 66, max: 70, name: "Master of Will", tier: "Advanced Discipline", color: "#a46dff", icon: "IV" },
  { min: 71, max: 75, name: "Unbreakable Champion", tier: "Advanced Discipline", color: "#b88cff", icon: "IV" },
  { min: 76, max: 80, name: "Supreme Warrior", tier: "Advanced Discipline", color: "#cda8ff", icon: "IV" },
  { min: 81, max: 85, name: "Mythic Conqueror", tier: "Elite Phase", color: "#ffd340", icon: "V" },
  { min: 86, max: 90, name: "Legendary Warlord", tier: "Elite Phase", color: "#ffcf6d", icon: "V" },
  { min: 91, max: 95, name: "Ascended Ruler", tier: "Elite Phase", color: "#ffe59d", icon: "V" },
  { min: 96, max: 99, name: "Divine Emperor", tier: "Final Tier", color: "#f7f3ff", icon: "VI" },
  { min: 100, max: 100, name: "Sovereign King", tier: "Final", color: "#ffffff", icon: "VII" }
];

const ACHIEVEMENTS = [
  { id: "first_quest", title: "First Blood", desc: "Complete 1 quest", test: (u) => totalCompletedTasks(u) >= 1 },
  { id: "streak_3", title: "3-Day Streak", desc: "Hold streak for 3 days", test: (u) => u.bestStreak >= 3 },
  { id: "streak_7", title: "7-Day Streak", desc: "Hold streak for 7 days", test: (u) => u.bestStreak >= 7 },
  { id: "lvl_10", title: "Awakened", desc: "Reach level 10", test: (u) => u.level >= 10 },
  { id: "lvl_25", title: "War Path", desc: "Reach level 25", test: (u) => u.level >= 25 },
  { id: "lvl_50", title: "Half Ascended", desc: "Reach level 50", test: (u) => u.level >= 50 },
  { id: "lvl_75", title: "Elite Core", desc: "Reach level 75", test: (u) => u.level >= 75 },
  { id: "stat_90", title: "Specialist", desc: "Any stat reaches 90", test: (u) => Object.values(u.stats).some((v) => v >= 90) }
];

const el = {
  pageTitle: document.getElementById("pageTitle"),
  todayLabel: document.getElementById("todayLabel"),
  motivationQuote: document.getElementById("motivationQuote"),
  usernameDisplay: document.getElementById("usernameDisplay"),
  rankDisplay: document.getElementById("rankDisplay"),
  levelDisplay: document.getElementById("levelDisplay"),
  xpText: document.getElementById("xpText"),
  streakText: document.getElementById("streakText"),
  xpFill: document.getElementById("xpFill"),
  xpToday: document.getElementById("xpToday"),
  activeQuestCount: document.getElementById("activeQuestCount"),
  rankPath: document.getElementById("rankPath"),
  taskCount: document.getElementById("taskCount"),
  taskList: document.getElementById("taskList"),
  homeStatOrbs: document.getElementById("homeStatOrbs"),
  taskForm: document.getElementById("taskForm"),
  toggleTaskForm: document.getElementById("toggleTaskForm"),
  taskTitleInput: document.getElementById("taskTitleInput"),
  taskStatInput: document.getElementById("taskStatInput"),
  taskTypeInput: document.getElementById("taskTypeInput"),
  taskDifficultyInput: document.getElementById("taskDifficultyInput"),
  statsGrid: document.getElementById("statsGrid"),
  overallRating: document.getElementById("overallRating"),
  radarCanvas: document.getElementById("radarCanvas"),
  weekTabs: document.getElementById("weekTabs"),
  journeyHeadline: document.getElementById("journeyHeadline"),
  journeyDayLabel: document.getElementById("journeyDayLabel"),
  journeyFill: document.getElementById("journeyFill"),
  journeyLabel: document.getElementById("journeyLabel"),
  weekTitle: document.getElementById("weekTitle"),
  dayCounter: document.getElementById("dayCounter"),
  journeyTaskList: document.getElementById("journeyTaskList"),
  timeline: document.getElementById("timeline"),
  rankLadder: document.getElementById("rankLadder"),
  currentRankTitle: document.getElementById("currentRankTitle"),
  nextRankText: document.getElementById("nextRankText"),
  challengeList: document.getElementById("challengeList"),
  challengeReset: document.getElementById("challengeReset"),
  currentStreak: document.getElementById("currentStreak"),
  bestStreak: document.getElementById("bestStreak"),
  tasksToday: document.getElementById("tasksToday"),
  profileName: document.getElementById("profileName"),
  profileRank: document.getElementById("profileRank"),
  rankProgressFill: document.getElementById("rankProgressFill"),
  badgeList: document.getElementById("badgeList"),
  achievementGrid: document.getElementById("achievementGrid"),
  achievementCount: document.getElementById("achievementCount"),
  soundToggle: document.getElementById("soundToggle"),
  editNameBtn: document.getElementById("editNameBtn"),
  resetProfileBtn: document.getElementById("resetProfileBtn"),
  toast: document.getElementById("toast"),
  rankBurst: document.getElementById("rankBurst"),
  heroCard: document.getElementById("heroCard")
};

let appState = loadState();
let selectedWeek = 1;
let toastTimer = null;
let audioCtx = null;
let countdownInterval = null;

function uid(prefix) {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
}

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function addDays(dateKey, offset) {
  const [y, m, d] = dateKey.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  date.setDate(date.getDate() + offset);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function diffDays(fromKey, toKey) {
  const [fy, fm, fd] = fromKey.split("-").map(Number);
  const [ty, tm, td] = toKey.split("-").map(Number);
  return Math.floor((new Date(ty, tm - 1, td) - new Date(fy, fm - 1, fd)) / 86400000);
}

function getMidnightRemaining() {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  const ms = Math.max(0, midnight - now);
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function formatTodayLabel() {
  return new Date().toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" });
}

function safeTaskType(type) {
  return ["core", "support", "optional"].includes(type) ? type : "support";
}

function safeTaskDifficulty(difficulty) {
  return ["easy", "medium", "hard"].includes(difficulty) ? difficulty : "medium";
}

function taskFromBase(base) {
  const stat = STAT_META[base.stat] ? base.stat : "discipline";
  return {
    id: base.id || uid("task"),
    title: String(base.title || "Quest"),
    type: safeTaskType(base.type),
    difficulty: safeTaskDifficulty(base.difficulty),
    stat,
    category: STAT_META[stat].label,
    color: STAT_META[stat].color,
    custom: Boolean(base.custom)
  };
}

function defaultTasks() {
  return BASE_TASKS.map((task) => taskFromBase(task));
}

function buildTaskState(tasks, previous = {}) {
  const state = {};
  tasks.forEach((task) => {
    state[task.id] = Boolean(previous[task.id]);
  });
  return state;
}

function defaultUser(name) {
  const today = todayKey();
  const tasks = defaultTasks();
  return {
    name,
    level: 0,
    xp: 0,
    streak: 0,
    bestStreak: 0,
    stats: {
      physical: 0,
      mental: 0,
      discipline: 0,
      social: 0,
      intellectual: 0,
      ambition: 0
    },
    ovr: 0,
    last_active_date: today,
    previous_day_core_failed: false,
    xp_block_until: null,
    coreHistory: [],
    missedCoreDays: 0,
    tasks,
    tasksCompletedToday: 0,
    taskState: buildTaskState(tasks),
    history: [],
    lastCheckDate: today,
    programStartDate: today,
    achievements: {},
    dailyChallengeClaims: {}
  };
}

function defaultState() {
  return {
    activeUser: "user1",
    soundEnabled: false,
    users: {
      user1: defaultUser("Jeremy"),
      user2: defaultUser("Astra")
    }
  };
}

function normalizeTasks(tasks) {
  if (!Array.isArray(tasks) || !tasks.length) return defaultTasks();
  return tasks.map((task) => taskFromBase(task));
}

function normalizeUser(user, fallbackName) {
  const base = defaultUser(fallbackName);
  const normalized = { ...base, ...user };
  const incomingStats = { ...(user?.stats || {}) };
  if (typeof incomingStats.intellect === "number" && typeof incomingStats.intellectual !== "number") {
    incomingStats.intellectual = incomingStats.intellect;
  }
  normalized.stats = { ...base.stats, ...incomingStats };
  normalized.tasks = normalizeTasks(user?.tasks);
  normalized.taskState = buildTaskState(normalized.tasks, user?.taskState || {});
  normalized.history = Array.isArray(user?.history) ? user.history : [];
  normalized.achievements = { ...(user?.achievements || {}) };
  normalized.dailyChallengeClaims = { ...(user?.dailyChallengeClaims || {}) };
  normalized.previous_day_core_failed = Boolean(user?.previous_day_core_failed);
  normalized.xp_block_until = user?.xp_block_until || null;
  normalized.coreHistory = Array.isArray(user?.coreHistory) ? user.coreHistory.slice(-30) : [];
  normalized.missedCoreDays = Number.isFinite(user?.missedCoreDays) ? user.missedCoreDays : 0;
  normalized.ovr = Number.isFinite(user?.ovr) ? user.ovr : 0;
  normalized.last_active_date = user?.last_active_date || todayKey();
  if (!normalized.programStartDate) normalized.programStartDate = todayKey();
  if (!normalized.lastCheckDate) normalized.lastCheckDate = todayKey();
  normalized.tasksCompletedToday = Object.values(normalized.taskState).filter(Boolean).length;
  return normalized;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    const base = defaultState();
    return {
      activeUser: parsed.activeUser === "user2" ? "user2" : "user1",
      soundEnabled: Boolean(parsed.soundEnabled),
      users: {
        user1: normalizeUser(parsed.users?.user1, base.users.user1.name),
        user2: normalizeUser(parsed.users?.user2, base.users.user2.name)
      }
    };
  } catch (err) {
    return defaultState();
  }
}

function saveState(showSaved) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  if (showSaved) showToast("Progress saved");
}

function getUser() {
  return appState.users[appState.activeUser];
}

function getCurrentRank(level) {
  return RANKS.find((rank) => level >= rank.min && level <= rank.max) || RANKS[0];
}

function getNextRank(level) {
  return RANKS.find((rank) => rank.min > level) || null;
}

function totalCompletedTasks(user) {
  return user.history.reduce((sum, day) => sum + day.completedTaskIds.filter((id) => !id.startsWith("challenge:")).length, 0);
}

function upsertHistoryByDate(user, date) {
  let day = user.history.find((h) => h.date === date);
  if (!day) {
    day = {
      date,
      completedTaskIds: [],
      xpGained: 0,
      levelSnapshot: user.level,
      processed: false,
      output: null,
      coreCompleted: false
    };
    user.history.push(day);
  }
  return day;
}

function recalcStreak(user) {
  const completedDates = [...new Set(
    user.history.filter((h) => h.coreCompleted === true).map((h) => h.date)
  )].sort();
  const doneSet = new Set(completedDates);
  let cursor = todayKey();
  if (!doneSet.has(cursor)) cursor = addDays(cursor, -1);
  let streak = 0;
  while (doneSet.has(cursor)) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  user.streak = streak;
  let best = 0;
  let run = 0;
  let prev = null;
  completedDates.forEach((date) => {
    if (!prev) run = 1;
    else run = diffDays(prev, date) === 1 ? run + 1 : 1;
    best = Math.max(best, run);
    prev = date;
  });
  user.bestStreak = Math.max(user.bestStreak || 0, best);
}

function clampStatValue(value) {
  return Math.max(0, Math.min(100, value));
}

function computeOVRFromStats(stats) {
  const values = Object.values(stats);
  const minStat = Math.min(...values);
  const avgStat = values.reduce((sum, v) => sum + v, 0) / values.length;
  const coreAvg = (stats.physical + stats.mental + stats.discipline) / 3;
  return (minStat * 0.4) + (coreAvg * 0.3) + (avgStat * 0.3);
}

function coreCompletedForDate(user, date) {
  const day = user.history.find((h) => h.date === date);
  const completed = new Set(day?.completedTaskIds || []);
  const coreTasks = user.tasks.filter((t) => t.type === "core");
  if (!coreTasks.length) return true;
  return coreTasks.every((task) => completed.has(task.id));
}

function lastThreeCoreCompleted(user) {
  const recent = user.coreHistory.slice(-3);
  return recent.length === 3 && recent.every(Boolean);
}

function missedCoreTwoDays(user) {
  const recent = user.coreHistory.slice(-2);
  return recent.length === 2 && recent.every((v) => v === false);
}

function applyEngineForDate(user, date) {
  const day = upsertHistoryByDate(user, date);
  if (day.processed) return day.output;

  const completedSet = new Set(day.completedTaskIds || []);
  const tasks = user.tasks.map((task) => ({ ...task, completed: completedSet.has(task.id) }));
  const coreTasks = tasks.filter((task) => task.type === "core");
  const coreCompleted = coreTasks.length === 0 ? true : coreTasks.every((task) => task.completed);
  const prevOvr = user.ovr || 0;

  let xpMultiplier = user.previous_day_core_failed ? 0.7 : 1;
  let decayMultiplier = user.previous_day_core_failed ? 1.2 : 1;
  let state = "normal";

  if (user.stats.discipline > 80 && user.streak >= 5) {
    xpMultiplier *= 1.2;
    decayMultiplier *= 0.8;
    state = "flow";
  }

  const xpBlocked = user.xp_block_until === date;
  let dayXp = 0;

  tasks.forEach((task) => {
    const baseXp = XP_TABLE[task.difficulty] ?? XP_TABLE.medium;
    let taskXp = 0;
    if (task.type === "core") taskXp = baseXp * 2;
    if (task.type === "support") taskXp = baseXp * (coreCompleted ? 1 : 0.3);
    if (task.type === "optional") taskXp = baseXp * (coreCompleted ? 1 : 0);

    taskXp *= Math.pow(user.stats.discipline / 100, 2) * ((user.stats.ambition / 100) + 0.5);
    if (xpBlocked) taskXp = 0;
    taskXp *= xpMultiplier;
    dayXp += taskXp;
    user.stats[task.stat] = clampStatValue(user.stats[task.stat] + taskXp * 0.2);
  });

  if (!coreCompleted) {
    user.stats.discipline = clampStatValue(user.stats.discipline - 15);
    coreTasks.filter((task) => !task.completed).forEach((task) => {
      user.stats[task.stat] = clampStatValue(user.stats[task.stat] - 10);
    });
    Object.keys(user.stats).forEach((k) => {
      user.stats[k] = clampStatValue(user.stats[k] - 5);
    });
    user.xp_block_until = addDays(date, 1);
  } else if (user.xp_block_until === date) {
    user.xp_block_until = null;
  }

  if (coreCompleted) {
    Object.keys(user.stats).forEach((k) => {
      user.stats[k] = clampStatValue(user.stats[k] - (1 * decayMultiplier));
    });
  } else {
    user.stats.discipline = clampStatValue(user.stats.discipline - (5 * decayMultiplier));
    user.stats.physical = clampStatValue(user.stats.physical - (3 * decayMultiplier));
    user.stats.mental = clampStatValue(user.stats.mental - (3 * decayMultiplier));
    user.stats.intellectual = clampStatValue(user.stats.intellectual - (2 * decayMultiplier));
    user.stats.social = clampStatValue(user.stats.social - (2 * decayMultiplier));
    user.stats.ambition = clampStatValue(user.stats.ambition - (2 * decayMultiplier));
  }

  if (coreCompleted) {
    user.streak += 1;
    if (user.streak === 3) dayXp += 5;
    if (user.streak === 7) dayXp += 20;
    if (user.streak === 30) dayXp += 100;
    user.missedCoreDays = 0;
  } else {
    if (user.streak > 0) user.stats.discipline = clampStatValue(user.stats.discipline - 15);
    user.streak = 0;
    user.missedCoreDays = (user.missedCoreDays || 0) + 1;
  }

  user.coreHistory.push(coreCompleted);
  user.coreHistory = user.coreHistory.slice(-30);

  if ((user.missedCoreDays || 0) >= 3) {
    Object.keys(user.stats).forEach((k) => {
      user.stats[k] = clampStatValue(user.stats[k] - 20);
    });
    user.level = Math.max(0, user.level - 1);
    state = "collapse";
  }

  const statValues = Object.values(user.stats);
  if ((Math.max(...statValues) - Math.min(...statValues)) > 30) {
    dayXp *= 0.9;
  }

  user.xp = Math.max(0, user.xp + dayXp);

  let ovr = computeOVRFromStats(user.stats);
  if ((Math.max(...statValues) - Math.min(...statValues)) > 30) {
    ovr -= 5;
  }

  const xpRequired = 50 + (user.level * 10);
  if (user.xp >= xpRequired && user.stats.discipline >= 60 && lastThreeCoreCompleted(user) && statValues.every((s) => s >= 40)) {
    user.level += 1;
    user.xp = 0;
  }

  if (user.stats.discipline < 40 || missedCoreTwoDays(user) || (prevOvr - ovr) >= 5) {
    user.level = Math.max(0, user.level - 1);
  }

  user.previous_day_core_failed = !coreCompleted;
  user.ovr = Math.max(0, ovr);
  user.last_active_date = date;

  const output = {
    new_level: user.level,
    xp: Number(user.xp.toFixed(2)),
    ovr: Number(user.ovr.toFixed(2)),
    streak: user.streak,
    state,
    stats: {
      mental: Number(user.stats.mental.toFixed(2)),
      social: Number(user.stats.social.toFixed(2)),
      intellectual: Number(user.stats.intellectual.toFixed(2)),
      physical: Number(user.stats.physical.toFixed(2)),
      discipline: Number(user.stats.discipline.toFixed(2)),
      ambition: Number(user.stats.ambition.toFixed(2))
    }
  };

  user.last_engine_output = output;
  day.processed = true;
  day.coreCompleted = coreCompleted;
  day.xpGained = Number(dayXp.toFixed(2));
  day.levelSnapshot = user.level;
  day.output = output;
  return output;
}

function processPendingDays(user) {
  const today = todayKey();
  let date = user.lastCheckDate;
  while (date < today) {
    applyEngineForDate(user, date);
    date = addDays(date, 1);
  }
}

function syncDailyState(user) {
  const today = todayKey();
  processPendingDays(user);
  if (user.lastCheckDate !== today) {
    user.lastCheckDate = today;
    user.taskState = buildTaskState(user.tasks);
  } else {
    user.taskState = buildTaskState(user.tasks, user.taskState);
  }
  user.tasksCompletedToday = Object.values(user.taskState).filter(Boolean).length;
  if (!user.dailyChallengeClaims[today]) user.dailyChallengeClaims[today] = {};
  recalcStreak(user);
}

function updateAchievements(user) {
  ACHIEVEMENTS.forEach((ach) => {
    if (ach.test(user)) user.achievements[ach.id] = true;
  });
}

function showToast(text) {
  el.toast.textContent = text;
  el.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.toast.classList.remove("show"), 1300);
}

function triggerRankBurst(rankName) {
  el.rankBurst.innerHTML = `<span>Rank Unlocked: ${rankName}</span>`;
  el.rankBurst.classList.remove("show");
  void el.rankBurst.offsetWidth;
  el.rankBurst.classList.add("show");
}

function pulseLevel() {
  el.heroCard.classList.remove("level-up");
  void el.heroCard.offsetWidth;
  el.heroCard.classList.add("level-up");
}

function toggleTask(taskId) {
  const user = getUser();
  syncDailyState(user);
  const task = user.tasks.find((t) => t.id === taskId);
  if (!task) return;
  const wasChecked = Boolean(user.taskState[taskId]);
  user.taskState[taskId] = !wasChecked;
  user.tasksCompletedToday = Math.max(0, user.tasksCompletedToday + (wasChecked ? -1 : 1));
  user.last_active_date = todayKey();
  const day = upsertHistoryByDate(user, todayKey());
  day.processed = false;
  if (wasChecked) {
    day.completedTaskIds = day.completedTaskIds.filter((id) => id !== task.id);
  } else if (!day.completedTaskIds.includes(task.id)) {
    day.completedTaskIds.push(task.id);
  }

  saveState(true);
  playTone("task");
  showToast(wasChecked ? "Quest unchecked" : "Quest checked");
  render();
}

function addTask(title, stat, type, difficulty) {
  const user = getUser();
  const cleanTitle = String(title || "").trim().slice(0, 42);
  if (!cleanTitle) {
    showToast("Quest title required");
    return;
  }
  const safeStat = STAT_META[stat] ? stat : "discipline";
  const task = {
    id: uid("quest"),
    title: cleanTitle,
    type: safeTaskType(type),
    difficulty: safeTaskDifficulty(difficulty),
    stat: safeStat,
    category: STAT_META[safeStat].label,
    color: STAT_META[safeStat].color,
    custom: true
  };
  user.tasks.push(task);
  user.taskState[task.id] = false;
  saveState(true);
  showToast("Quest added");
  render();
}

function deleteTask(taskId) {
  const user = getUser();
  const task = user.tasks.find((t) => t.id === taskId);
  if (!task) return;
  const wasChecked = Boolean(user.taskState[taskId]);
  if (wasChecked) user.tasksCompletedToday = Math.max(0, user.tasksCompletedToday - 1);

  user.history.forEach((day) => {
    if (day.completedTaskIds.includes(taskId)) {
      day.completedTaskIds = day.completedTaskIds.filter((id) => id !== taskId);
      day.processed = false;
    }
  });

  user.tasks = user.tasks.filter((t) => t.id !== taskId);
  user.taskState = buildTaskState(user.tasks, user.taskState);
  user.tasksCompletedToday = Object.values(user.taskState).filter(Boolean).length;
  saveState(true);
  showToast("Quest deleted");
  render();
}

function resetProfileProgress() {
  const current = getUser();
  const ok = window.confirm("Reset this profile progress to zero? This cannot be undone.");
  if (!ok) return;
  const preservedTasks = current.tasks.map((task) => ({ ...task }));
  const fresh = defaultUser(current.name);
  fresh.tasks = preservedTasks.length ? preservedTasks.map((t) => taskFromBase(t)) : defaultTasks();
  fresh.taskState = buildTaskState(fresh.tasks);
  appState.users[appState.activeUser] = fresh;
  selectedWeek = 1;
  saveState(true);
  render();
  showToast("Profile reset to zero");
}

function claimChallenge(challengeId) {
  const user = getUser();
  syncDailyState(user);
  const challenge = CHALLENGES.find((c) => c.id === challengeId);
  if (!challenge) return;
  const today = todayKey();
  if (user.dailyChallengeClaims[today][challengeId]) return;

  user.dailyChallengeClaims[today][challengeId] = true;
  saveState(true);

  playTone("task");
  showToast(`Challenge marked: ${challenge.title}`);
  render();
}

function getProgramDay(user) {
  const day = diffDays(user.programStartDate, todayKey()) + 1;
  return Math.max(1, Math.min(60, day));
}

function getWeekByDay(day) {
  if (day >= 50) return 8;
  return Math.max(1, Math.min(8, Math.ceil(day / 7)));
}

function getWeekTasks(user, week) {
  if (!user.tasks.length) return [];
  const count = Math.min(4, user.tasks.length);
  const offset = ((week - 1) * 2) % user.tasks.length;
  const selected = [];
  for (let i = 0; i < count; i += 1) {
    selected.push(user.tasks[(offset + i) % user.tasks.length]);
  }
  return selected;
}

function renderUserSwitch() {
  document.querySelectorAll(".switch-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.user === appState.activeUser);
  });
}

function renderHeader(user) {
  const rank = getCurrentRank(user.level);
  const day = getProgramDay(user);
  const quote = QUOTES[(user.level + day) % QUOTES.length];
  const xpRequired = 50 + (user.level * 10);
  const xpProgress = Math.min(100, (user.xp / xpRequired) * 100);
  const todayHistory = user.history.find((h) => h.date === todayKey());

  el.todayLabel.textContent = formatTodayLabel();
  el.motivationQuote.textContent = quote;
  el.usernameDisplay.textContent = user.name;
  el.rankDisplay.textContent = `${rank.tier} • ${rank.name}`;
  el.levelDisplay.textContent = `Level ${user.level}`;
  el.xpText.textContent = `${Number(user.xp.toFixed(2))} / ${xpRequired} XP`;
  el.streakText.textContent = `Streak ${user.streak}`;
  el.xpFill.style.width = `${xpProgress}%`;
  el.xpToday.textContent = `${todayHistory?.xpGained || 0}`;
  el.activeQuestCount.textContent = `${user.tasks.length}`;
  const next = getNextRank(user.level);
  el.rankPath.textContent = next ? `Lv ${next.min}` : "MAX";
}

function renderHomeStats(user) {
  const frag = document.createDocumentFragment();
  Object.keys(STAT_META).forEach((key) => {
    const orb = document.createElement("div");
    orb.className = "orb";
    orb.innerHTML = `<div class="orb-label">${STAT_META[key].label}</div><div class="orb-value">${user.stats[key]}</div>`;
    frag.appendChild(orb);
  });
  el.homeStatOrbs.innerHTML = "";
  el.homeStatOrbs.appendChild(frag);
}

function renderTasks(user) {
  const done = user.tasks.filter((task) => user.taskState[task.id]).length;
  el.taskCount.textContent = `${done} / ${user.tasks.length}`;

  const frag = document.createDocumentFragment();
  user.tasks.forEach((task) => {
    const checked = Boolean(user.taskState[task.id]);
    const baseXp = XP_TABLE[task.difficulty] ?? XP_TABLE.medium;
    const item = document.createElement("div");
    item.className = `task-item ${checked ? "completed" : ""}`;
    item.style.setProperty("--accent", task.color);
    item.innerHTML = `
      <input class="quest-check" type="checkbox" data-task-id="${task.id}" ${checked ? "checked" : ""} />
      <div class="task-main">
        <div class="task-title">${task.title}</div>
        <div class="task-meta">${task.category} • ${task.type} • ${task.difficulty}</div>
      </div>
      <div class="task-controls">
        <div class="task-xp">${task.type === "core" ? "+" + (baseXp * 2) : "+" + baseXp} base</div>
        <button class="task-delete" type="button" data-delete-task-id="${task.id}">Delete</button>
      </div>
    `;
    frag.appendChild(item);
  });

  if (!user.tasks.length) {
    const empty = document.createElement("div");
    empty.className = "task-item";
    empty.innerHTML = `<div class="task-main"><div class="task-title">No quests yet. Create your first quest.</div></div>`;
    frag.appendChild(empty);
  }

  el.taskList.innerHTML = "";
  el.taskList.appendChild(frag);
}

function renderStats(user) {
  const ovr = Number((user.ovr || 0).toFixed(1));
  el.overallRating.textContent = `${ovr}`;
  const frag = document.createDocumentFragment();
  Object.keys(STAT_META).forEach((key) => {
    const card = document.createElement("article");
    card.className = "stat-card";
    card.style.borderColor = `${STAT_META[key].color}55`;
    card.style.boxShadow = `inset 0 0 20px ${STAT_META[key].color}22`;
    card.innerHTML = `<strong style="color:${STAT_META[key].color}">${user.stats[key]}</strong><span>${STAT_META[key].label}</span>`;
    frag.appendChild(card);
  });
  el.statsGrid.innerHTML = "";
  el.statsGrid.appendChild(frag);
}

function drawRadar(user) {
  const canvas = el.radarCanvas;
  const ctx = canvas.getContext("2d");
  const dpr = window.devicePixelRatio || 1;
  const size = 320;
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  canvas.style.width = `${size}px`;
  canvas.style.height = `${size}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, size, size);

  const center = size / 2;
  const radius = 112;
  const labels = ["physical", "social", "discipline", "mental", "intellectual", "ambition"];
  const angleStep = (Math.PI * 2) / labels.length;
  const startAngle = -Math.PI / 2;

  for (let ring = 1; ring <= 5; ring += 1) {
    const r = (radius / 5) * ring;
    ctx.beginPath();
    labels.forEach((_, i) => {
      const angle = startAngle + i * angleStep;
      const x = center + Math.cos(angle) * r;
      const y = center + Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.strokeStyle = `rgba(206,220,255,${0.08 + ring * 0.05})`;
    ctx.stroke();
  }

  ctx.beginPath();
  labels.forEach((key, i) => {
    const value = user.stats[key] / 100;
    const angle = startAngle + i * angleStep;
    const x = center + Math.cos(angle) * (radius * value);
    const y = center + Math.sin(angle) * (radius * value);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.closePath();
  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, "rgba(31,125,255,0.4)");
  grad.addColorStop(0.5, "rgba(142,77,255,0.35)");
  grad.addColorStop(1, "rgba(0,216,143,0.3)");
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.85)";
  ctx.lineWidth = 1.7;
  ctx.stroke();

  const avg = Math.round(user.ovr || 0);
  ctx.fillStyle = "#f5f9ff";
  ctx.font = "700 52px Rajdhani";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(String(avg), center, center + 2);
  ctx.fillStyle = "rgba(221,235,255,0.85)";
  ctx.font = "600 11px Poppins";
  ctx.fillText("OVERALL RATING", center, center + 32);
}

function renderJourney(user) {
  const day = getProgramDay(user);
  const week = getWeekByDay(day);
  if (!selectedWeek) selectedWeek = week;
  if (selectedWeek > 8) selectedWeek = 8;

  el.journeyHeadline.textContent = `Day ${day}`;
  el.journeyDayLabel.textContent = `Day ${day}`;
  el.dayCounter.textContent = `Day ${day} / 60`;
  el.journeyFill.style.width = `${(day / 60) * 100}%`;
  el.journeyLabel.textContent = day === 60 ? "Final day. Complete your transformation." : `${60 - day} days remaining`;

  const tabs = document.createDocumentFragment();
  for (let i = 1; i <= 8; i += 1) {
    const btn = document.createElement("button");
    btn.className = `week-btn ${selectedWeek === i ? "active" : ""}`;
    btn.dataset.week = String(i);
    btn.textContent = `Week ${i}`;
    tabs.appendChild(btn);
  }
  el.weekTabs.innerHTML = "";
  el.weekTabs.appendChild(tabs);

  el.weekTitle.textContent = `Week ${selectedWeek} Missions`;
  const missions = getWeekTasks(user, selectedWeek);
  const list = document.createDocumentFragment();
  missions.forEach((task) => {
    const done = Boolean(user.taskState[task.id]);
    const baseXp = XP_TABLE[task.difficulty] ?? XP_TABLE.medium;
    const shown = task.type === "core" ? baseXp * 2 : baseXp;
    const item = document.createElement("div");
    item.className = `journey-item ${done ? "completed" : ""}`;
    item.style.setProperty("--accent", task.color);
    item.innerHTML = `
      <input class="quest-check" type="checkbox" disabled ${done ? "checked" : ""} />
      <div class="task-main">
        <div class="task-title">${task.title}</div>
        <div class="task-meta">${task.category}</div>
      </div>
      <div class="task-xp">${done ? "Done" : "+" + shown + " base"}</div>
    `;
    list.appendChild(item);
  });
  el.journeyTaskList.innerHTML = "";
  el.journeyTaskList.appendChild(list);

  const doneDates = new Set(user.history.filter((h) => h.completedTaskIds.length > 0).map((h) => h.date));
  const timeline = document.createDocumentFragment();
  for (let d = 1; d <= 60; d += 1) {
    const date = addDays(user.programStartDate, d - 1);
    const cell = document.createElement("div");
    cell.className = `day-cell ${doneDates.has(date) ? "done" : ""} ${d === day ? "current" : ""}`;
    cell.textContent = d;
    timeline.appendChild(cell);
  }
  el.timeline.innerHTML = "";
  el.timeline.appendChild(timeline);
}

function renderRanks(user) {
  const currentRank = getCurrentRank(user.level);
  const nextRank = getNextRank(user.level);
  el.currentRankTitle.textContent = `Current Rank: ${currentRank.name}`;
  el.currentRankTitle.style.color = currentRank.color;
  if (nextRank) {
    const left = nextRank.min - user.level;
    el.nextRankText.textContent = `${left} level${left > 1 ? "s" : ""} until ${nextRank.name}`;
  } else {
    el.nextRankText.textContent = "MAX RANK ACHIEVED";
  }

  const ladder = document.createDocumentFragment();
  RANKS.forEach((rank) => {
    const node = document.createElement("div");
    const active = user.level >= rank.min && user.level <= rank.max;
    const reached = user.level > rank.max;
    node.className = `rank-item ${active ? "active" : ""} ${reached ? "reached" : ""}`;
    node.innerHTML = `
      <div class="rank-top">
        <div class="rank-name" style="color:${rank.color}">${rank.icon} ${rank.name}</div>
        <div class="rank-range">Lv ${rank.min}${rank.min !== rank.max ? " - " + rank.max : ""}</div>
      </div>
      <div class="rank-range">${rank.tier}</div>
    `;
    ladder.appendChild(node);
  });
  el.rankLadder.innerHTML = "";
  el.rankLadder.appendChild(ladder);
}

function renderChallenges(user) {
  const today = todayKey();
  const claims = user.dailyChallengeClaims[today] || {};
  const frag = document.createDocumentFragment();
  CHALLENGES.forEach((challenge) => {
    const claimed = Boolean(claims[challenge.id]);
    const card = document.createElement("article");
    card.className = "challenge-card";
    card.innerHTML = `
      <div class="challenge-head">
        <div class="challenge-title">${challenge.title}</div>
        <div class="challenge-timer">${getMidnightRemaining()}</div>
      </div>
      <p class="challenge-desc">${challenge.desc}</p>
      <div class="challenge-meta">
        <span class="pill">No Excuse</span>
        <button class="claim-btn" data-challenge-id="${challenge.id}" ${claimed ? "disabled" : ""}>
          ${claimed ? "Claimed" : "Claim"}
        </button>
      </div>
    `;
    frag.appendChild(card);
  });
  el.challengeList.innerHTML = "";
  el.challengeList.appendChild(frag);
  el.challengeReset.textContent = `Resets in ${getMidnightRemaining()}`;
  el.currentStreak.textContent = user.streak;
  el.bestStreak.textContent = user.bestStreak;
  el.tasksToday.textContent = user.tasksCompletedToday;
}

function renderProfile(user) {
  const rank = getCurrentRank(user.level);
  el.profileName.textContent = user.name;
  el.profileRank.textContent = `${rank.name} • Lv ${user.level}`;
  el.rankProgressFill.style.width = `${(user.level / MAX_LEVEL) * 100}%`;

  const recentRanks = RANKS.filter((r) => user.level >= r.min).slice(-6).reverse();
  const badges = document.createDocumentFragment();
  recentRanks.forEach((rankItem) => {
    const badge = document.createElement("div");
    badge.className = "badge-item";
    badge.innerHTML = `<strong style="color:${rankItem.color}">${rankItem.icon} ${rankItem.name}</strong><span>${rankItem.tier}</span>`;
    badges.appendChild(badge);
  });
  el.badgeList.innerHTML = "";
  el.badgeList.appendChild(badges);

  let unlocked = 0;
  const grid = document.createDocumentFragment();
  ACHIEVEMENTS.forEach((ach) => {
    const open = Boolean(user.achievements[ach.id]);
    if (open) unlocked += 1;
    const node = document.createElement("div");
    node.className = `achievement ${open ? "" : "locked"}`;
    node.innerHTML = `<div class="title">${ach.title}</div><div class="desc">${ach.desc}</div>`;
    grid.appendChild(node);
  });
  el.achievementGrid.innerHTML = "";
  el.achievementGrid.appendChild(grid);
  el.achievementCount.textContent = `${unlocked} / ${ACHIEVEMENTS.length}`;
}

function renderSoundState() {
  el.soundToggle.textContent = appState.soundEnabled ? "🔊" : "🔈";
}

function render() {
  const user = getUser();
  syncDailyState(user);
  updateAchievements(user);
  renderUserSwitch();
  renderHeader(user);
  renderHomeStats(user);
  renderTasks(user);
  renderStats(user);
  drawRadar(user);
  renderJourney(user);
  renderRanks(user);
  renderChallenges(user);
  renderProfile(user);
  renderSoundState();
  saveState(false);
}

function switchPage(pageId) {
  document.querySelectorAll(".page").forEach((page) => {
    page.classList.toggle("active", page.id === pageId);
  });
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.page === pageId);
  });
  const active = document.getElementById(pageId);
  el.pageTitle.textContent = active?.dataset.title || "Home";
}

function switchUser(userId) {
  appState.activeUser = userId;
  selectedWeek = getWeekByDay(getProgramDay(getUser()));
  saveState(false);
  render();
  showToast(`${getUser().name} loaded`);
}

function editName() {
  const user = getUser();
  const next = window.prompt("Enter your knight name", user.name);
  if (!next) return;
  const clean = next.trim().slice(0, 22);
  if (!clean) return;
  user.name = clean;
  saveState(true);
  render();
}

function ensureAudioContext() {
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    audioCtx = new AudioCtx();
  }
  return audioCtx;
}

function playTone(type) {
  if (!appState.soundEnabled) return;
  const ctx = ensureAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);
  let freq = 420;
  let duration = 0.12;
  if (type === "level") {
    freq = 760;
    duration = 0.22;
  } else if (type === "click") {
    freq = 560;
    duration = 0.08;
  }
  osc.type = "triangle";
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.06, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

function startCountdowns() {
  clearInterval(countdownInterval);
  countdownInterval = setInterval(() => {
    el.challengeReset.textContent = `Resets in ${getMidnightRemaining()}`;
    document.querySelectorAll(".challenge-timer").forEach((node) => {
      node.textContent = getMidnightRemaining();
    });
  }, 1000);
}

function scheduleMidnightReset() {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 2, 0);
  const ms = midnight - now;
  setTimeout(() => {
    Object.values(appState.users).forEach((user) => {
      syncDailyState(user);
    });
    saveState(false);
    render();
    showToast("New day. New quests.");
    scheduleMidnightReset();
  }, Math.max(ms, 1000));
}

function setupEvents() {
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchPage(btn.dataset.page));
  });

  document.querySelectorAll(".switch-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchUser(btn.dataset.user));
  });

  el.taskList.addEventListener("change", (ev) => {
    const target = ev.target;
    if (!(target instanceof HTMLInputElement)) return;
    const taskId = target.dataset.taskId;
    if (!taskId) return;
    toggleTask(taskId);
  });

  el.taskList.addEventListener("click", (ev) => {
    const target = ev.target;
    if (!(target instanceof HTMLElement)) return;
    const taskId = target.dataset.deleteTaskId;
    if (!taskId) return;
    deleteTask(taskId);
  });

  el.toggleTaskForm.addEventListener("click", () => {
    const open = el.taskForm.classList.toggle("open");
    el.toggleTaskForm.textContent = open ? "Close" : "Add Quest";
  });

  el.taskForm.addEventListener("submit", (ev) => {
    ev.preventDefault();
    addTask(el.taskTitleInput.value, el.taskStatInput.value, el.taskTypeInput.value, el.taskDifficultyInput.value);
    el.taskTitleInput.value = "";
    el.taskTypeInput.value = "support";
    el.taskDifficultyInput.value = "medium";
  });

  el.weekTabs.addEventListener("click", (ev) => {
    const target = ev.target;
    if (!(target instanceof HTMLButtonElement)) return;
    const week = Number(target.dataset.week);
    if (!week) return;
    selectedWeek = week;
    renderJourney(getUser());
  });

  el.challengeList.addEventListener("click", (ev) => {
    const target = ev.target;
    if (!(target instanceof HTMLButtonElement)) return;
    const id = target.dataset.challengeId;
    if (!id) return;
    claimChallenge(id);
  });

  el.soundToggle.addEventListener("click", () => {
    appState.soundEnabled = !appState.soundEnabled;
    saveState(true);
    renderSoundState();
    playTone("click");
  });

  el.editNameBtn.addEventListener("click", editName);
  el.resetProfileBtn.addEventListener("click", resetProfileProgress);
  window.addEventListener("resize", () => drawRadar(getUser()));
}

function init() {
  Object.values(appState.users).forEach((user) => syncDailyState(user));
  selectedWeek = getWeekByDay(getProgramDay(getUser()));
  setupEvents();
  switchPage("home");
  render();
  startCountdowns();
  scheduleMidnightReset();
}

init();
