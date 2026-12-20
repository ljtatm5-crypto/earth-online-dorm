<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>

<c:if test="${not yiDengLu}">
  <div class="ui-notice">
    <span>🔐 请先登录宿主账号以查看和管理你的学习记录。</span>
    <button type="button" class="btn-secondary" data-tiao-zhuan="auth">🔐 立即登录</button>
  </div>
</c:if>

<!-- 1. 来自 MySQL 的实时学习汇总指标卡 -->
<div class="stat-grid">
  <div class="stat-card accent-study">
    <div class="s-label">累计学习时长</div>
    <div class="s-val">${not empty tongJi ? tongJi.zongShiChang : '--'} 分钟</div>
    <div class="s-hint">关联【学霸榜】</div>
  </div>
  <div class="stat-card accent-study">
    <div class="s-label">学习打卡次数</div>
    <div class="s-val">${not empty tongJi ? tongJi.ciShu : '--'} 次</div>
    <div class="s-hint">累计专注打卡</div>
  </div>
  <div class="stat-card accent-study">
    <div class="s-label">累计学识经验</div>
    <div class="s-val">${not empty tongJi ? tongJi.zongJingYan : '--'} 经验</div>
    <div class="s-hint">规则：每 2 分钟约 +1 经验</div>
  </div>
</div>

<!-- 2. 25 分钟宿舍番茄专注计时器 -->
<div class="pomodoro-bar">
  <div>
    <div style="font-size:12px; color:var(--text-sub); display:flex; align-items:center; gap:6px;">
      🍅 宿舍番茄专注计时器
      <span class="pomo-status-pill" id="fanQieZhuangTaiBiaoQian">待开始</span>
    </div>
    <div class="pomo-clock" id="fanQieShiJianXianShi">25:00</div>
  </div>
  <div class="pomo-btns">
    <button type="button" class="btn-primary" id="anNiuKaiShiFanQie">开始专注</button>
    <button type="button" class="btn-secondary" id="anNiuZanTingFanQie">暂停</button>
    <button type="button" class="btn-secondary" id="anNiuTianRuShiChang">填入时长</button>
    <button type="button" class="btn-secondary" id="anNiuChongZhiFanQie">重置 25:00</button>
  </div>
</div>

<!-- 3. 新增 / 修改学习记录双模式表单（提交 POST /jiLu 真实写入或更新 MySQL） -->
<div class="ui-section" id="xueXiBiaoDanQu">
  <div class="ui-section-head">
    <h3 id="xueXiBiaoDanBiaoTi">➕ 新增学习记录</h3>
    <span class="exp-preview-chip" id="xueXiJingYanYuLan" data-mo-ren-wen-an="预计获得：+30 经验">预计获得：+30 经验</span>
  </div>
  <form class="form-grid ye-wu-biao-dan" id="xueXiBiaoDan" data-mo-kuai="study" action="${pageContext.request.contextPath}/jiLu" method="post" novalidate>
    <input type="hidden" name="moKuai" value="study" />
    <input type="hidden" name="caoZuo" id="xueXiCaoZuo" value="add" />
    <input type="hidden" name="id" id="xueXiJiLuId" value="" />
    <div class="field span-2">
      <label for="xueXiNeiRong">学习内容 / 课程名称 *</label>
      <input id="xueXiNeiRong" name="title" type="text" placeholder="例如：Java Servlet 与 JDBC 复习" required />
      <span class="field-error-msg" role="alert"></span>
    </div>
    <div class="field">
      <label for="xueXiFenLei">分类</label>
      <select id="xueXiFenLei" name="category">
        <option value="专业课程">专业课程</option>
        <option value="算法编程">算法编程</option>
        <option value="英语外语">英语外语</option>
        <option value="考证阅读">考证阅读</option>
      </select>
    </div>
    <div class="field">
      <label for="xueXiShiChang">学习时长（5~600分钟） *</label>
      <input id="xueXiShiChang" name="duration" type="number" min="5" max="600" value="60" required />
      <span class="field-error-msg" role="alert"></span>
    </div>
    <div class="field">
      <label for="xueXiRiQi">学习日期 *</label>
      <input id="xueXiRiQi" name="studyDate" type="date" value="${jinTian}" required />
      <span class="field-error-msg" role="alert"></span>
    </div>
    <div class="field span-2">
      <label for="xueXiBeiZhu">学习备注 / 收获</label>
      <input id="xueXiBeiZhu" name="note" type="text" placeholder="选填，记录重点收获或待解决的问题" />
    </div>
    <div class="form-actions">
      <button type="submit" class="btn-primary" id="xueXiTiJiaoAnNiu">提交学习记录</button>
      <button type="button" class="btn-secondary hidden" id="xueXiQuXiaoXiuGai">取消修改</button>
    </div>
  </form>
</div>

<!-- 4. 我的学习记录明细表（JSTL c:forEach 动态展示 MySQL 真实查询结果） -->
<div class="ui-section">
  <div class="table-toolbar">
    <h3>📋 我的学习记录</h3>
    <form class="toolbar-controls cha-xun-biao-dan" data-mo-kuai="study">
      <input type="text" class="search-input" name="guanJianCi" value="<c:out value='${guanJianCi}' />" placeholder="搜索学习内容..." />
      <select class="toolbar-select" name="shaiXuan">
        <option value="all" ${shaiXuan eq 'all' ? 'selected' : ''}>全部分类</option>
        <option value="专业课程" ${shaiXuan eq '专业课程' ? 'selected' : ''}>专业课程</option>
        <option value="算法编程" ${shaiXuan eq '算法编程' ? 'selected' : ''}>算法编程</option>
        <option value="英语外语" ${shaiXuan eq '英语外语' ? 'selected' : ''}>英语外语</option>
        <option value="考证阅读" ${shaiXuan eq '考证阅读' ? 'selected' : ''}>考证阅读</option>
      </select>
      <select class="toolbar-select" name="paiXu">
        <option value="date_desc" ${paiXu eq 'date_desc' ? 'selected' : ''}>按日期最新</option>
        <option value="exp_desc" ${paiXu eq 'exp_desc' ? 'selected' : ''}>按经验值降序</option>
        <option value="dur_desc" ${paiXu eq 'dur_desc' ? 'selected' : ''}>按时长降序</option>
      </select>
      <button type="submit" class="btn-secondary">查询</button>
      <button type="button" class="btn-secondary an-niu-chong-zhi" data-mo-kuai="study">重置</button>
    </form>
  </div>
  <div class="data-table-wrap">
    <table class="data-table">
      <thead>
        <tr><th>学习内容</th><th>分类</th><th>时长</th><th>经验值</th><th>日期</th><th>操作</th></tr>
      </thead>
      <tbody>
        <c:forEach var="item" items="${jiLuLieBiao}">
          <tr>
            <td>
              <b><c:out value="${item.keChengMing}" /></b>
              <c:if test="${not empty item.beiZhu}">
                <div style="font-size:11px; color:var(--text-muted); margin-top:2px;"><c:out value="${item.beiZhu}" /></div>
              </c:if>
            </td>
            <td><span class="ui-badge-pill"><c:out value="${item.fenLei}" /></span></td>
            <td>${item.shiChang} 分钟</td>
            <td><b style="color:#38bdf8;">+${item.jingYanZhi} 经验</b></td>
            <td><c:out value="${item.jiLuRiQi}" /></td>
            <td>
              <div class="row-actions">
                <button
                  type="button"
                  class="table-action-btn btn-edit an-niu-bian-ji-xue-xi"
                  data-id="${item.id}"
                  data-title="<c:out value='${item.keChengMing}' />"
                  data-category="<c:out value='${item.fenLei}' />"
                  data-duration="${item.shiChang}"
                  data-date="<c:out value='${item.jiLuRiQi}' />"
                  data-note="<c:out value='${item.beiZhu}' />"
                >✏️ 修改</button>
                <button
                  type="button"
                  class="table-action-btn btn-del an-niu-shan-chu-ji-lu"
                  data-mo-kuai="study"
                  data-id="${item.id}"
                  data-biao-ti="<c:out value='${item.keChengMing}' />"
                >🗑️ 删除</button>
              </div>
            </td>
          </tr>
        </c:forEach>
        <c:if test="${empty jiLuLieBiao}">
          <tr><td colspan="6" class="empty-cell">暂无学习记录，可在上方表单新增第一条学习打卡！</td></tr>
        </c:if>
      </tbody>
    </table>
  </div>
  <div class="pagination-bar">
    <span>共 ${zongTiaoShu} 条记录 · 第 ${yeMa} / ${zongYeShu} 页</span>
    <div class="page-btns">
      <button type="button" class="page-btn fen-ye-an-niu" data-mo-kuai="study" data-ye-ma="${yeMa - 1}" ${yeMa <= 1 ? 'disabled' : ''}>上一页</button>
      <button type="button" class="page-btn fen-ye-an-niu" data-mo-kuai="study" data-ye-ma="${yeMa + 1}" ${yeMa >= zongYeShu ? 'disabled' : ''}>下一页</button>
    </div>
  </div>
</div>
