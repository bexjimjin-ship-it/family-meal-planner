const STORAGE_KEY = "familyMealPlanner.v1";

const days = [
  { key: "monday", label: "周一" },
  { key: "tuesday", label: "周二" },
  { key: "wednesday", label: "周三" },
  { key: "thursday", label: "周四" },
  { key: "friday", label: "周五" },
  { key: "saturday", label: "周六" },
  { key: "sunday", label: "周日" },
];

const mealTypes = [
  { key: "breakfast", label: "早餐" },
  { key: "lunch", label: "午餐" },
  { key: "dinner", label: "晚餐" },
];

const groceryCategories = [
  { key: "meat", label: "肉类" },
  { key: "fish", label: "鱼类" },
  { key: "eggDairy", label: "蛋奶类" },
  { key: "vegetables", label: "蔬菜" },
  { key: "fruit", label: "水果" },
  { key: "staple", label: "主食" },
  { key: "other", label: "其他" },
];

const defaultFavorites = [
  "牛里脊炒西兰花",
  "三文鱼饭",
  "青花鱼配米饭",
  "鸡蛋牛奶早餐",
  "牛肉番茄汤",
  "花菜炒牛肉",
];

const defaultMeals = [
  meal("monday", "breakfast", "鸡蛋牛奶早餐", "燕麦粥", "鸡蛋、牛奶", "黄瓜小条", "蓝莓", "早餐轻一点，保证蛋白和奶。", "晚饭后散步20分钟，睡前拉伸5分钟"),
  meal("monday", "lunch", "三文鱼饭", "米饭", "三文鱼", "秋葵、花菜", "橙子", "三文鱼煎熟，少油少盐。", "午后晒太阳10分钟"),
  meal("monday", "dinner", "牛肉番茄汤", "土豆", "牛里脊", "番茄、青菜", "酸奶", "牛肉切薄片，避免筋膜。", "21:30前准备睡觉"),
  meal("tuesday", "breakfast", "牛奶鸡蛋吐司", "全麦吐司", "鸡蛋、牛奶", "生菜少量", "香蕉", "绿色蔬菜少量夹入。", "上学路上多走一段"),
  meal("tuesday", "lunch", "青花鱼配米饭", "米饭", "青花鱼", "西兰花、胡萝卜", "苹果", "西兰花切小朵，口感软一些。", "摸高跳3组"),
  meal("tuesday", "dinner", "花菜炒牛肉", "小米饭", "牛里脊", "花菜", "牛奶", "花菜是孩子偏好食材，可多放。", "睡前不看屏幕"),
  meal("wednesday", "breakfast", "蓝莓酸奶燕麦", "燕麦", "酸奶、鸡蛋", "番茄", "蓝莓", "酸奶选择低糖或无糖。", "早起舒展5分钟"),
  meal("wednesday", "lunch", "鸡蛋牛肉盖饭", "米饭", "牛里脊、鸡蛋", "秋葵、香菇少量", "梨", "香菇切碎，只放少量。", "饭后慢走15分钟"),
  meal("wednesday", "dinner", "清蒸鱼配土豆丝", "米饭", "鱼类", "土豆丝、青菜", "牛奶", "鱼刺提前处理干净。", "跳绳或篮球20分钟"),
  meal("thursday", "breakfast", "鸡蛋牛奶早餐", "玉米、燕麦", "鸡蛋、牛奶", "黄瓜", "蓝莓", "保持孩子熟悉的早餐组合。", "早睡目标21:30"),
  meal("thursday", "lunch", "番茄牛里脊面", "面条", "牛里脊", "番茄、花菜", "苹果", "汤底清淡，面量适中。", "午后晒太阳"),
  meal("thursday", "dinner", "三文鱼土豆泥", "土豆泥", "三文鱼", "西兰花少量、胡萝卜", "酸奶", "西兰花少量搭配爱吃的鱼。", "拉伸和靠墙站"),
  meal("friday", "breakfast", "牛奶鸡蛋小米粥", "小米粥", "鸡蛋、牛奶", "番茄", "香蕉", "周五早餐稳一点。", "上楼尽量走楼梯"),
  meal("friday", "lunch", "花菜炒牛肉", "米饭", "牛里脊", "花菜、秋葵", "橙子", "优先牛里脊，切薄快炒。", "摸高跳3组"),
  meal("friday", "dinner", "青花鱼饭团", "米饭", "青花鱼、鸡蛋", "黄瓜、胡萝卜", "牛奶", "做成饭团，提升接受度。", "周末也尽量早睡"),
  meal("saturday", "breakfast", "蓝莓牛奶煎蛋", "全麦面包", "鸡蛋、牛奶", "黄瓜", "蓝莓", "孩子喜欢蓝莓，可作为早餐期待。", "户外活动30分钟"),
  meal("saturday", "lunch", "菲力牛排配土豆", "土豆、米饭", "菲力牛排", "花菜、秋葵", "苹果", "牛排全熟或适合孩子的熟度，少酱汁。", "篮球或跳绳20分钟"),
  meal("saturday", "dinner", "鱼片蔬菜粥", "米粥", "鱼片", "青菜、胡萝卜", "酸奶", "晚餐温和好消化。", "睡前拉伸"),
  meal("sunday", "breakfast", "鸡蛋牛奶早餐", "燕麦、玉米", "鸡蛋、牛奶", "番茄", "蓝莓", "周日保留稳定早餐。", "上午户外晒太阳"),
  meal("sunday", "lunch", "三文鱼饭", "米饭", "三文鱼", "花菜、秋葵", "梨", "孩子爱吃的鱼类收尾。", "亲子运动30分钟"),
  meal("sunday", "dinner", "牛肉番茄汤", "米饭", "牛里脊", "番茄、绿色蔬菜少量", "牛奶", "为周一作息做准备。", "21:30前睡觉"),
];

let state = loadState();
let selectedDayKey = getTodayKey();

const elements = {
  todayDate: document.querySelector("#todayDate"),
  daySelect: document.querySelector("#daySelect"),
  todayMeals: document.querySelector("#todayMeals"),
  dailyReminders: document.querySelector("#dailyReminders"),
  weekBoard: document.querySelector("#weekBoard"),
  groceryList: document.querySelector("#groceryList"),
  favoritesList: document.querySelector("#favoritesList"),
  mealDialog: document.querySelector("#mealDialog"),
  mealForm: document.querySelector("#mealForm"),
  favoriteDialog: document.querySelector("#favoriteDialog"),
  favoriteForm: document.querySelector("#favoriteForm"),
};

function meal(day, type, name, staple, protein, vegetables, fruitDairy, notes, movement) {
  return {
    id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
    day,
    type,
    name,
    staple,
    protein,
    vegetables,
    fruitDairy,
    notes,
    movement,
  };
}

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }
  return {
    meals: defaultMeals,
    favorites: defaultFavorites,
  };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getTodayKey() {
  const index = (new Date().getDay() + 6) % 7;
  return days[index].key;
}

function setupControls() {
  elements.daySelect.innerHTML = days.map((day) => `<option value="${day.key}">${day.label}</option>`).join("");
  document.querySelector("#mealDay").innerHTML = elements.daySelect.innerHTML;
  elements.daySelect.value = selectedDayKey;
  document.querySelector("#addMealButton").addEventListener("click", () => openMealDialog());
  document.querySelector("#addFavoriteButton").addEventListener("click", () => elements.favoriteDialog.showModal());
  document.querySelector("#resetDataButton").addEventListener("click", resetData);
  elements.daySelect.addEventListener("change", (event) => {
    selectedDayKey = event.target.value;
    render();
  });
  elements.mealForm.addEventListener("submit", saveMealFromForm);
  elements.favoriteForm.addEventListener("submit", saveFavoriteFromForm);
  document.querySelectorAll("[data-close-dialog]").forEach((button) => {
    button.addEventListener("click", () => document.querySelector(`#${button.dataset.closeDialog}`).close());
  });
}

function render() {
  saveState();
  renderToday();
  renderWeek();
  renderGroceries();
  renderFavorites();
}

function renderToday() {
  const selectedDay = days.find((day) => day.key === selectedDayKey);
  elements.todayDate.textContent = `${selectedDay.label} · ${new Date().toLocaleDateString("zh-CN")}`;
  elements.todayMeals.innerHTML = mealTypes
    .map((type) => {
      const currentMeal = findMeal(selectedDayKey, type.key);
      return renderMealCard(type, currentMeal);
    })
    .join("");
  elements.dailyReminders.innerHTML = renderReminders(selectedDayKey);
  bindMealActions(elements.todayMeals);
}

function renderMealCard(type, currentMeal) {
  if (!currentMeal) {
    return `
      <article class="meal-card">
        <header><h3>${type.label}</h3></header>
        <div class="content">
          <p class="meal-title">还没有安排</p>
          <button class="tiny-button" data-action="add" data-day="${selectedDayKey}" data-type="${type.key}" type="button">添加</button>
        </div>
      </article>
    `;
  }

  return `
    <article class="meal-card">
      <header>
        <h3>${type.label}</h3>
        <span>${escapeHtml(days.find((day) => day.key === currentMeal.day).label)}</span>
      </header>
      <div class="content">
        <div class="meal-title">${escapeHtml(currentMeal.name)}</div>
        ${renderMealDetails(currentMeal)}
        <div class="card-actions">
          <button class="tiny-button" data-action="edit" data-id="${currentMeal.id}" type="button">编辑</button>
          <button class="tiny-button" data-action="favorite" data-id="${currentMeal.id}" type="button">存为常用菜</button>
          <button class="danger-button tiny-button" data-action="delete" data-id="${currentMeal.id}" type="button">删除</button>
        </div>
      </div>
    </article>
  `;
}

function renderMealDetails(currentMeal) {
  return `
    <div class="meal-detail">
      <div><span>主食：</span>${escapeHtml(currentMeal.staple || "未填写")}</div>
      <div><span>优质蛋白：</span>${escapeHtml(currentMeal.protein || "未填写")}</div>
      <div><span>蔬菜：</span>${escapeHtml(currentMeal.vegetables || "未填写")}</div>
      <div><span>水果或奶制品：</span>${escapeHtml(currentMeal.fruitDairy || "未填写")}</div>
      <div><span>备注：</span>${escapeHtml(currentMeal.notes || "无")}</div>
      <div><span>运动：</span>${escapeHtml(currentMeal.movement || "未安排")}</div>
    </div>
  `;
}

function renderWeek() {
  elements.weekBoard.innerHTML = days
    .map((day) => {
      const meals = mealTypes.map((type) => findMeal(day.key, type.key));
      return `
        <article class="day-card">
          <header><h3>${day.label}</h3></header>
          <div class="content">
            ${meals
              .map((currentMeal, index) => {
                const type = mealTypes[index];
                return currentMeal
                  ? `<div class="meal-mini"><strong>${type.label} · ${escapeHtml(currentMeal.name)}</strong><small>${escapeHtml(currentMeal.protein || "未填蛋白")}｜${escapeHtml(currentMeal.vegetables || "未填蔬菜")}</small></div>`
                  : `<div class="meal-mini"><strong>${type.label} · 未安排</strong><small>可以添加一个简单菜品</small></div>`;
              })
              .join("")}
          </div>
        </article>
      `;
    })
    .join("");
}

function renderReminders(dayKey) {
  const meals = state.meals.filter((item) => item.day === dayKey);
  const allText = meals.map((item) => `${item.name} ${item.protein} ${item.vegetables} ${item.fruitDairy} ${item.movement} ${item.notes}`).join(" ");
  const checks = [
    { label: "今天是否有优质蛋白？", ok: meals.some((item) => item.protein.trim()) },
    { label: "今天是否有奶制品？", ok: /奶|酸奶|牛奶|芝士|奶酪/.test(allText) },
    { label: "今天是否有蔬菜？", ok: meals.some((item) => item.vegetables.trim()) },
    { label: "今天是否有水果？", ok: /蓝莓|苹果|香蕉|橙子|梨|水果|草莓|猕猴桃/.test(allText) },
    { label: "今天是否安排运动？", ok: meals.some((item) => item.movement.trim()) },
    { label: "今天是否计划早睡？", ok: /早睡|睡觉|21:30|睡前|屏幕/.test(allText) },
  ];
  return checks.map((check) => `<div class="reminder ${check.ok ? "good" : "missing"}">${check.ok ? "✓" : "○"} ${check.label}</div>`).join("");
}

function renderGroceries() {
  const grouped = Object.fromEntries(groceryCategories.map((category) => [category.key, new Set()]));
  state.meals.forEach((item) => {
    splitItems(item.staple).forEach((entry) => grouped.staple.add(entry));
    splitItems(item.protein).forEach((entry) => addProtein(entry, grouped));
    splitItems(item.vegetables).forEach((entry) => grouped.vegetables.add(entry));
    splitItems(item.fruitDairy).forEach((entry) => addFruitDairy(entry, grouped));
  });

  elements.groceryList.innerHTML = groceryCategories
    .map((category) => {
      const items = Array.from(grouped[category.key]);
      return `
        <div class="grocery-group">
          <h3>${category.label}</h3>
          <p>${items.length ? items.map(escapeHtml).join("、") : "本周暂时没有"}</p>
        </div>
      `;
    })
    .join("");
}

function renderFavorites() {
  elements.favoritesList.innerHTML = state.favorites
    .map(
      (item) => `
        <span class="favorite-chip">
          ${escapeHtml(item)}
          <button data-favorite="${escapeHtml(item)}" type="button" aria-label="删除${escapeHtml(item)}">×</button>
        </span>
      `
    )
    .join("");

  elements.favoritesList.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      state.favorites = state.favorites.filter((item) => item !== button.dataset.favorite);
      render();
    });
  });
}

function bindMealActions(container) {
  container.querySelectorAll("button[data-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.dataset.action;
      const id = button.dataset.id;
      if (action === "add") openMealDialog({ day: button.dataset.day, type: button.dataset.type });
      if (action === "edit") openMealDialog(state.meals.find((item) => item.id === id));
      if (action === "favorite") saveFavorite(state.meals.find((item) => item.id === id)?.name);
      if (action === "delete") deleteMeal(id);
    });
  });
}

function openMealDialog(currentMeal = {}) {
  document.querySelector("#dialogTitle").textContent = currentMeal.id ? "编辑菜品" : "添加菜品";
  document.querySelector("#editingId").value = currentMeal.id || "";
  document.querySelector("#mealDay").value = currentMeal.day || selectedDayKey;
  document.querySelector("#mealType").value = currentMeal.type || "breakfast";
  document.querySelector("#mealName").value = currentMeal.name || "";
  document.querySelector("#staple").value = currentMeal.staple || "";
  document.querySelector("#protein").value = currentMeal.protein || "";
  document.querySelector("#vegetables").value = currentMeal.vegetables || "";
  document.querySelector("#fruitDairy").value = currentMeal.fruitDairy || "";
  document.querySelector("#movement").value = currentMeal.movement || "";
  document.querySelector("#notes").value = currentMeal.notes || "";
  elements.mealDialog.showModal();
}

function saveMealFromForm(event) {
  event.preventDefault();
  const id = document.querySelector("#editingId").value;
  const nextMeal = {
    id: id || (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`),
    day: document.querySelector("#mealDay").value,
    type: document.querySelector("#mealType").value,
    name: document.querySelector("#mealName").value.trim(),
    staple: document.querySelector("#staple").value.trim(),
    protein: document.querySelector("#protein").value.trim(),
    vegetables: document.querySelector("#vegetables").value.trim(),
    fruitDairy: document.querySelector("#fruitDairy").value.trim(),
    movement: document.querySelector("#movement").value.trim(),
    notes: document.querySelector("#notes").value.trim(),
  };

  state.meals = state.meals.filter((item) => item.id !== id && !(item.day === nextMeal.day && item.type === nextMeal.type && !id));
  state.meals.push(nextMeal);
  selectedDayKey = nextMeal.day;
  elements.daySelect.value = selectedDayKey;
  elements.mealDialog.close();
  render();
}

function saveFavoriteFromForm(event) {
  event.preventDefault();
  saveFavorite(document.querySelector("#favoriteName").value.trim());
  document.querySelector("#favoriteName").value = "";
  elements.favoriteDialog.close();
}

function saveFavorite(name) {
  if (!name || state.favorites.includes(name)) return;
  state.favorites.push(name);
  render();
}

function deleteMeal(id) {
  const currentMeal = state.meals.find((item) => item.id === id);
  if (!currentMeal) return;
  if (window.confirm(`确定删除「${currentMeal.name}」吗？`)) {
    state.meals = state.meals.filter((item) => item.id !== id);
    render();
  }
}

function resetData() {
  if (!window.confirm("恢复示例菜单会覆盖当前本机保存的数据，确定继续吗？")) return;
  state = {
    meals: defaultMeals.map((item) => ({ ...item, id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}` })),
    favorites: [...defaultFavorites],
  };
  selectedDayKey = getTodayKey();
  elements.daySelect.value = selectedDayKey;
  render();
}

function findMeal(day, type) {
  return state.meals.find((item) => item.day === day && item.type === type);
}

function splitItems(value) {
  return (value || "")
    .split(/[、,，/]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function addProtein(entry, grouped) {
  if (/鱼|三文鱼|青花鱼/.test(entry)) grouped.fish.add(entry);
  else if (/鸡蛋|牛奶|酸奶|奶|芝士|奶酪/.test(entry)) grouped.eggDairy.add(entry);
  else if (/牛|鸡|肉|菲力|里脊/.test(entry)) grouped.meat.add(entry);
  else grouped.other.add(entry);
}

function addFruitDairy(entry, grouped) {
  if (/奶|酸奶|牛奶|芝士|奶酪/.test(entry)) grouped.eggDairy.add(entry);
  else grouped.fruit.add(entry);
}

function escapeHtml(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

setupControls();
render();
