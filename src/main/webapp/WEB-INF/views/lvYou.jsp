<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>

<c:if test="${not yiDengLu}">
  <div class="ui-notice">
    <span>🔐 请先登录宿主账号以查看和管理你的旅行足迹。</span>
    <button type="button" class="btn-secondary" data-tiao-zhuan="auth">🔐 立即登录</button>
  </div>
</c:if>

<div class="stat-grid">
  <div class="stat-card accent-travel">
    <div class="s-label">已探索城市 / 景点</div>
    <div class="s-val">${not empty tongJi ? tongJi.yiWanCheng : '--'} 处</div>
    <div class="s-hint">关联【旅行家榜】</div>
  </div>
  <div class="stat-card accent-travel">
    <div class="s-label">计划中行程</div>
    <div class="s-val">${not empty tongJi ? tongJi.jiHuaZhong : '--'} 项</div>
    <div class="s-hint">完成后解锁探索经验</div>
  </div>
  <div class="stat-card accent-travel">
    <div class="s-label">累计探索经验</div>
    <div class="s-val">${not empty tongJi ? tongJi.zongJingYan : '--'} 经验</div>
    <div class="s-hint">规则：完成一次探索 +80 经验</div>
  </div>
</div>

<div class="ui-section" id="lvYouBiaoDanQu">
  <div class="ui-section-head">
    <h3 id="lvYouBiaoDanBiaoTi">➕ 新增旅游足迹 / 计划</h3>
    <span class="exp-preview-chip" id="lvYouJingYanYuLan" data-mo-ren-wen-an="完成后立即奖励：+80 经验">完成后立即奖励：+80 经验</span>
  </div>
  <form class="form-grid ye-wu-biao-dan" id="lvYouBiaoDan" data-mo-kuai="travel" action="${pageContext.request.contextPath}/jiLu" method="post" novalidate>
    <input type="hidden" name="moKuai" value="travel" />
    <input type="hidden" name="caoZuo" id="lvYouCaoZuo" value="add" />
    <input type="hidden" name="id" id="lvYouJiLuId" value="" />
    <div class="field">
      <label for="lvYouMuDiDi">目的地 *</label>
      <input id="lvYouMuDiDi" name="destination" type="text" placeholder="例如：广州永庆坊 / 珠海情侣路" required />
      <span class="field-error-msg" role="alert"></span>
    </div>
    <div class="field">
      <label for="lvYouZhuangTai">行程状态</label>
      <select id="lvYouZhuangTai" name="status">
        <option value="done">已完成足迹（+80 经验）</option>
        <option value="plan">计划中旅程（待完成）</option>
      </select>
    </div>
    <div class="field">
      <label for="lvYouRiQi">出发 / 计划日期 *</label>
      <input id="lvYouRiQi" name="travelDate" type="date" value="${jinTian}" required />
      <span class="field-error-msg" role="alert"></span>
    </div>
    <div class="field">
      <label for="lvYouFeiYong">预算 / 费用（元，≥ 0）</label>
      <input id="lvYouFeiYong" name="cost" type="number" min="0" step="0.01" placeholder="选填，例如：350" />
      <span class="field-error-msg" role="alert"></span>
    </div>
    <div class="field span-2">
      <label for="lvYouBeiZhu">打卡亮点 / 攻略备注</label>
      <input id="lvYouBeiZhu" name="note" type="text" placeholder="例如：必吃美食、交通方式或拍照机位" />
    </div>
    <div class="form-actions">
      <button type="submit" class="btn-primary" id="lvYouTiJiaoAnNiu">保存旅游记录</button>
      <button type="button" class="btn-secondary hidden" id="lvYouQuXiaoXiuGai">取消修改</button>
    </div>
  </form>
</div>

<div class="ui-section">
  <div class="table-toolbar">
    <h3>📋 我的旅行足迹与计划</h3>
    <form class="toolbar-controls cha-xun-biao-dan" data-mo-kuai="travel">
      <input type="text" class="search-input" name="guanJianCi" value="<c:out value='${guanJianCi}' />" placeholder="搜索目的地..." />
      <select class="toolbar-select" name="shaiXuan">
        <option value="all" ${shaiXuan eq 'all' ? 'selected' : ''}>全部状态</option>
        <option value="done" ${shaiXuan eq 'done' ? 'selected' : ''}>已完成足迹</option>
        <option value="plan" ${shaiXuan eq 'plan' ? 'selected' : ''}>计划中旅程</option>
      </select>
      <select class="toolbar-select" name="paiXu">
        <option value="date_desc" ${paiXu eq 'date_desc' ? 'selected' : ''}>按日期最新</option>
        <option value="exp_desc" ${paiXu eq 'exp_desc' ? 'selected' : ''}>按经验值降序</option>
        <option value="cost_desc" ${paiXu eq 'cost_desc' ? 'selected' : ''}>按费用降序</option>
      </select>
      <button type="submit" class="btn-secondary">查询</button>
      <button type="button" class="btn-secondary an-niu-chong-zhi" data-mo-kuai="travel">重置</button>
    </form>
  </div>
  <div class="data-table-wrap">
    <table class="data-table">
      <thead>
        <tr><th>目的地</th><th>状态</th><th>日期</th><th>费用</th><th>探索经验</th><th>操作</th></tr>
      </thead>
      <tbody>
        <c:forEach var="item" items="${jiLuLieBiao}">
          <tr>
            <td>
              <b><c:out value="${item.muDiDi}" /></b>
              <c:if test="${not empty item.beiZhu}">
                <div style="font-size:11px; color:var(--text-muted); margin-top:2px;"><c:out value="${item.beiZhu}" /></div>
              </c:if>
            </td>
            <td><span class="ui-badge-pill"><c:out value="${item.zhuangTaiWenAn}" /></span></td>
            <td><c:out value="${item.jiLuRiQi}" /></td>
            <td>¥${item.feiYong}</td>
            <td><b style="color:#34d399;">+${item.jingYanZhi} 经验</b></td>
            <td>
              <div class="row-actions">
                <button
                  type="button"
                  class="table-action-btn btn-edit an-niu-bian-ji-lv-you"
                  data-id="${item.id}"
                  data-dest="<c:out value='${item.muDiDi}' />"
                  data-status="<c:out value='${item.zhuangTai}' />"
                  data-date="<c:out value='${item.jiLuRiQi}' />"
                  data-cost="${item.feiYong}"
                  data-note="<c:out value='${item.beiZhu}' />"
                >✏️ 修改</button>
                <button
                  type="button"
                  class="table-action-btn btn-del an-niu-shan-chu-ji-lu"
                  data-mo-kuai="travel"
                  data-id="${item.id}"
                  data-biao-ti="<c:out value='${item.muDiDi}' />"
                >🗑️ 删除</button>
              </div>
            </td>
          </tr>
        </c:forEach>
        <c:if test="${empty jiLuLieBiao}">
          <tr><td colspan="6" class="empty-cell">暂无旅游足迹，背上双肩包去探索新城市吧！</td></tr>
        </c:if>
      </tbody>
    </table>
  </div>
  <div class="pagination-bar">
    <span>共 ${zongTiaoShu} 条记录 · 第 ${yeMa} / ${zongYeShu} 页</span>
    <div class="page-btns">
      <button type="button" class="page-btn fen-ye-an-niu" data-mo-kuai="travel" data-ye-ma="${yeMa - 1}" ${yeMa <= 1 ? 'disabled' : ''}>上一页</button>
      <button type="button" class="page-btn fen-ye-an-niu" data-mo-kuai="travel" data-ye-ma="${yeMa + 1}" ${yeMa >= zongYeShu ? 'disabled' : ''}>下一页</button>
    </div>
  </div>
</div>
