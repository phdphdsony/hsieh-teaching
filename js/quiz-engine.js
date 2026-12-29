// 謝松霖教學網站 — 自我測驗引擎
// 資料來源：各課程 quiz-data-*.js 定義於 window.QUIZ_DATA
// 用法：測驗頁面中 <div id="quiz-app" data-course="investments"></div>
(function () {
  var app = document.getElementById("quiz-app");
  if (!app) return;

  var courseKey = app.getAttribute("data-course");
  var data = window.QUIZ_DATA && window.QUIZ_DATA[courseKey];
  if (!data) {
    app.innerHTML = "<p>測驗資料載入失敗，請重新整理頁面。</p>";
    return;
  }

  var LETTERS = ["A", "B", "C", "D", "E"];
  var submitted = false;
  var state = data.questions.map(function () { return null; }); // 每題使用者選項

  // ---------- 產生題目 HTML ----------
  function build() {
    var html = "";
    data.questions.forEach(function (q, qi) {
      html += '<div class="question-card" data-qi="' + qi + '">';
      html += '<span class="q-num">第 ' + (qi + 1) + ' 題</span>';
      html += '<div class="q-text">' + q.q + "</div>";
      q.options.forEach(function (opt, oi) {
        html +=
          '<div class="opt-row"><label class="opt-label" data-qi="' + qi + '" data-oi="' + oi + '">' +
          '<input type="radio" name="q' + qi + '" value="' + oi + '">' +
          '<span class="opt-letter">' + LETTERS[oi] + '.</span>' +
          "<span>" + opt + "</span></label></div>";
      });
      html +=
        '<div class="q-feedback" id="fb-' + qi + '"></div>';
      html += "</div>";
    });

    html +=
      '<div class="quiz-submit-row">' +
      '<button class="btn btn-primary" id="quiz-submit">交卷批改</button>' +
      '<button class="btn btn-outline" id="quiz-reset">重新作答</button>' +
      '<span id="quiz-progress" style="color:var(--ink-faint);font-size:14.5px"></span>' +
      "</div>";

    html +=
      '<div class="quiz-result" id="quiz-result">' +
      '<div class="qr-score" id="qr-score"></div>' +
      '<div class="qr-msg" id="qr-msg"></div>' +
      '<div style="margin-top:16px"><button class="btn btn-outline btn-sm" id="quiz-retake">再測一次</button></div>' +
      "</div>";

    app.innerHTML = html;

    // 事件
    app.querySelectorAll(".opt-label").forEach(function (label) {
      label.addEventListener("click", function () {
        if (submitted) return;
        var qi = +label.getAttribute("data-qi");
        var oi = +label.getAttribute("data-oi");
        state[qi] = oi;
        app.querySelectorAll('.opt-label[data-qi="' + qi + '"]').forEach(function (l) {
          l.classList.remove("correct", "wrong");
        });
        label.classList.add("correct");
        updateProgress();
      });
    });

    document.getElementById("quiz-submit").addEventListener("click", grade);
    document.getElementById("quiz-reset").addEventListener("click", retake);
    document.getElementById("quiz-retake").addEventListener("click", retake);
    updateProgress();
  }

  function updateProgress() {
    var done = state.filter(function (s) { return s !== null; }).length;
    var el = document.getElementById("quiz-progress");
    if (el) el.textContent = "已作答 " + done + " / " + state.length + " 題";
  }

  function grade() {
    var unanswered = state.filter(function (s) { return s === null; }).length;
    if (unanswered > 0 && !confirm("尚有 " + unanswered + " 題未作答，確定交卷嗎？")) return;
    submitted = true;

    var score = 0;
    data.questions.forEach(function (q, qi) {
      var pick = state[qi];
      var fb = document.getElementById("fb-" + qi);
      var labels = app.querySelectorAll('.opt-label[data-qi="' + qi + '"]');
      labels.forEach(function (l) {
        var oi = +l.getAttribute("data-oi");
        l.classList.remove("correct", "wrong");
        if (oi === q.answer) l.classList.add("correct");
        else if (oi === pick) l.classList.add("wrong");
        else l.classList.add("dim");
        l.querySelector("input").disabled = true;
      });
      var ok = pick === q.answer;
      if (ok) score++;
      fb.className = "q-feedback show " + (ok ? "ok" : "ng");
      fb.innerHTML =
        '<div class="fb-head">' +
        (ok ? "✔ 答對了！" : (pick === null ? "未作答。" : "✘ 答錯了，正確答案為 " + LETTERS[q.answer] + "。")) +
        "</div>" + q.explain;
    });

    var total = data.questions.length;
    var pct = Math.round((score / total) * 100);
    document.getElementById("quiz-result").classList.add("show");
    document.getElementById("qr-score").textContent = score + " / " + total + "（" + pct + " 分）";
    var msg;
    if (pct === 100) msg = "滿分！這個主題你已經完全掌握了。";
    else if (pct >= 80) msg = "很棒的成績！建議複習答錯題目的觀念。";
    else if (pct >= 60) msg = "基礎觀念已有輪廓，請搭配投影片與影片再複習一次。";
    else msg = "別氣餒！先看完該單元的教學投影片與自學影片，再回來挑戰。";
    document.getElementById("qr-msg").textContent = msg;
    document.getElementById("quiz-submit").disabled = true;
    document.getElementById("quiz-result").scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function retake() {
    submitted = false;
    state = data.questions.map(function () { return null; });
    document.getElementById("quiz-submit").disabled = false;
    build();
    window.scrollTo({ top: app.offsetTop - 80, behavior: "smooth" });
  }

  build();
})();
