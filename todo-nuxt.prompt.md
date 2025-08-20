# Nuxt 專案規格（以 Pinia 管理待辦事項）

## 專案與檔案結構（Nuxt 約定）

* `app.vue`：全域殼層（殼頁），放置全域導覽列與 `<NuxtPage>` 容器。
* `layouts/default.vue`（可選）：若需在多頁共用導覽樣式，可將導覽列移至預設版型。
* `pages/`：採用 Nuxt 檔案式路由。

    * `pages/todos/index.vue`：待辦清單頁。
    * `pages/todos/finished.vue`：已完成清單頁。
    * `pages/todos/[id].vue`：單筆待辦詳情頁。
* `components/`：放通用元件。

    * `components/ToDoForm.vue`
    * `components/ToDoItem.vue`
    * `components/ToDoItemEditForm.vue`
* `stores/`：放 Pinia store。

    * `stores/todoStore.ts`（或 `.js`）
* `plugins/`（可選）：若未用 `@pinia/nuxt` 模組，則以外掛初始化 Pinia。
* `nuxt.config.ts`：啟用 `@pinia/nuxt` 模組（或其他必要設定）。

---

## 狀態管理設計（Pinia Store：`stores/todoStore`）

**用途**：集中管理待辦事項的資料與操作。

**state**

* `todoItems`：陣列，存放所有待辦事項。

    * 初始含四筆資料。
    * `id` 格式採用 `"todo-" + nanoid` 前綴。
    * 每筆項目至少包含：`id`、`label`（名稱）、`done`（布林值）、`createdAt`（建立時間）。

**actions**

* `addTodoItem(label)`：新增待辦事項；以傳入名稱建立一筆未完成的新項目並加入清單。
* `updateTodoStatus(id, done)`：更新指定項目的完成狀態。
* `editTodoItem(id, newLabel)`：更新指定項目的名稱。
* `deleteTodoItem(id)`：刪除指定項目。

**getters**

* `completedCount`：回傳已完成的項目數。
* `totalCount`：回傳所有項目總數。
* `finishedTodos`：回傳篩選後的已完成項目陣列。
* `getTodoById(id)`：依 `id` 取得單一項目。

**補充（Nuxt/SSR 注意）**

* `nanoid` 的 `id` 產生建議於客戶端執行；若需在伺服端預產資料，請確保輸出與水合一致。
* 若將初始四筆資料視為種子資料，可於 store 初始化時寫死，或在 `onMounted`/啟動流程載入。

---

## 全域殼層與導覽（`app.vue` 或 `layouts/default.vue`）

**目的**：提供一致的頁面骨架與導覽，並承載 Nuxt 頁面切換。

**導覽列內容**

* 連結到「所有待辦事項」頁：`/todos`（NuxtLink）
* 連結到「已完成事項」頁：`/todos/finished`（NuxtLink）

**頁面容器**

* 使用 Nuxt 的頁面顯示容器（等同於傳統 Vue 的 `<router-view>`），承載各頁面元件。

---

## 路由頁面規格（採 Nuxt 檔案式路由）

### 1) 待辦清單頁（`pages/todos/index.vue`）

**資料來源與操作**

* 讀取 `todoStore` 中的 `todoItems` 顯示列表。
* 顯示完成狀況：使用 `completedCount` 與 `totalCount`。
* 內含新增表單：嵌入 `ToDoForm` 元件。
* 列表項目使用 `ToDoItem` 元件呈現。

**導航**

* 於頁面內提供連結前往「已完成事項」頁（`/todos/finished`）。

### 2) 已完成事項頁（`pages/todos/finished.vue`）

**資料來源**

* 使用 `todoStore.finishedTodos` 取得完成清單。
* 使用 `ToDoItem` 元件呈現每筆已完成項目。

**導航**

* 於頁面內提供連結返回「所有待辦事項」頁（`/todos`）。

### 3) 單筆詳情頁（`pages/todos/[id].vue`）

**資料取得**

* 以動態路由參數 `id` 取得目前項目識別。
* 使用 `todoStore.getTodoById(id)` 取得目標待辦。

**顯示內容**

* 呈現名稱、狀態（完成/未完成）、建立時間等詳細資訊。

**頁面內操作**

* 編輯：嵌入 `ToDoItemEditForm`，可更新名稱；完成後保留於本頁顯示。
* 刪除：執行刪除後，導回 `/todos`。

**導航**

* 提供連結返回「待辦清單」頁（`/todos`）。

---

## 基礎元件規格

### A) `ToDoForm.vue`（新增待辦）

**目的**

* 以表單輸入文字並送出新增一筆待辦。

**行為**

* 採 Options API（依你原本需求）。
* 表單含：一組對應的標籤（label）、單一文字輸入欄位、與送出按鈕。
* 與內部表單資料雙向綁定，並使用延遲更新與去除前後空白（lazy、trim）。
* 送出時：

    * 僅在有輸入值時呼叫 `store.addTodoItem(輸入值)`。
    * 新增成功後清空輸入框。

### B) `ToDoItemEditForm.vue`（編輯名稱）

**目的**

* 於項目編輯狀態中，提供名稱修改與取消。

**介面與資料**

* 表單含單一輸入欄位（編輯名稱）、「儲存」按鈕與「取消」按鈕。
* `props`：`todoId`、`currentLabel`。
* 內部直接使用 `todoStore` 進行更新。

**事件**

* 點擊「儲存」：

    * 立即呼叫 `store.editTodoItem(todoId, 新名稱)`。
    * 發出「編輯完成」事件給父層。
* 點擊「取消」：

    * 不異動 store。
    * 發出「取消編輯」事件給父層。

### C) `ToDoItem.vue`（單筆項目列）

**目的**

* 呈現一筆待辦的「核取方塊 + 標籤文字 + 操作按鈕」，以及切換編輯表單。

**介面與資料**

* 以一個區塊（div）包含：

    * 勾選框（核取方塊）及對應的 `label`（`for` 與 `id` 對應）。
    * 顯示文字使用 `label` 值。
    * 「編輯」與「刪除」按鈕。
* `props`：

    * `label`（必填，字串）
    * `done`（布林）
    * `id`（必填，字串）
* 內部狀態（Data）：

    * `isDone`：初值與 `props.done` 一致，用於單向呈現。
    * `isEditing`：控制是否進入編輯模式。

**行為**

* 勾選框變更時：

    * 直接呼叫 `store.updateTodoStatus(id, 勾選狀態)`。
* 點擊「刪除」：

    * 直接呼叫 `store.deleteTodoItem(id)`。
* 點擊「編輯」：

    * 切換成編輯模式，改為顯示 `ToDoItemEditForm`，不顯示原本的展示區塊。

**與子元件互動**

* 監聽 `ToDoItemEditForm` 的「編輯完成」事件：

    * 將 `isEditing` 設回 `false`。
    * 將焦點移回「編輯」按鈕（可及性細節）。
* 監聽 `ToDoItemEditForm` 的「取消編輯」事件：

    * 將 `isEditing` 設回 `false`。
    * 將焦點移回「編輯」按鈕。

---

## 全域設定與模組（Nuxt）

* 在 `nuxt.config` 中啟用 `@pinia/nuxt` 模組，以自動建立並注入 Pinia。
* 若不使用模組，需於 `plugins` 以 Nuxt 外掛型式初始化 Pinia（建議直接使用模組方案）。
* 由於 Nuxt 無 `main.js`，路由由 `pages/` 檔案式路由自動產生；`<NuxtLink>` 取代 `router-link`，`<NuxtPage>` 取代 `router-view`。
* 全域樣式、SEO 設定與中介（middleware）可視需求於 `nuxt.config` 或頁面層加入。

---

## 互動流程摘要

1. 使用者在 `/todos`：

    * 透過 `ToDoForm` 新增代辦 → `todoStore.addTodoItem` → 列表即時更新。
    * 在清單中勾選核取方塊 → `todoStore.updateTodoStatus` → 完成數與清單狀態即時更新。
    * 點擊「編輯」→ 切換至 `ToDoItemEditForm` → 儲存或取消編輯。
    * 點擊「刪除」→ `todoStore.deleteTodoItem` → 項目從列表移除。
2. 使用者切換至 `/todos/finished`：

    * 以 `finishedTodos` 顯示已完成清單。
3. 使用者進入 `/todos/[id]`：

    * 依路由 `id` 以 `getTodoById` 顯示詳情。
    * 可在此頁進行名稱編輯或刪除；刪除後導回 `/todos`。
4. 導覽列固定提供兩個主要連結：`/todos` 與 `/todos/finished`，位於 `app.vue` 或 `layouts/default.vue`，確保全站一致可達性。

---

## 可及性與體驗建議（非必須但加分）

* 讓「編輯完成／取消」後焦點回到「編輯」按鈕（已納入規格）。
* 表單元件（輸入框、按鈕）皆有對應標籤與 ARIA 屬性（名稱/角色/狀態清楚）。
* 錯誤與成功訊息以即時文字或視覺提示呈現（例如：新增成功後的輕量提示）。

---

