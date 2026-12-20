<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>

<c:if test="${not yiDengLu}">
  <div class="ui-notice">
    <span>🔐 请先登录宿主账号以查看和管理你的运动记录。</span>
    <button type="button" class="btn-secondary" data-tiao-zhuan="auth">🔐 立即登录</button>
  </div>
</c:if>

<div class="stat-grid">
  <div class="stat-card accent-sport">
    <div class="s-label">累计运动时长</div>
    <div class="s-val">${not empty tongJi ? tongJi.zongShiChang : '--'} 分钟</div>
    <div class="s-hint">关联【自由神榜】</div>
  </div>
  <div class="stat-card accent-sport">
    <div class="s-label">累计消耗热量</div>
    <div class="s-val">${not empty tongJi ? tongJi.zongReLiang : '--'} kcal</div>
    <div class="s-hint">按项目时长实时估算</div>
  </div>
  <div class="stat-card accent-sport">
    <div class="s-label">累计体能经验</div>
    <div class="s-val">${not empty tongJi ? tongJi.zongJingYan : '--'} 经验</div>
    <div class="s-hint">规则：每分钟运动 +1 经验</div>
  </div>
</div>

<div class="ui-section" id="yunDongBiaoDanQu">
  <div class="ui-section-head">
    <h3 id="yunDongBiaoDanBiaoTi">➕ 新增运动记录</h3>
    <span class="exp-preview-chip" id="yunDongJingYanYuLan" data-mo-ren-wen-an="预计获得：+45 经验 · 约 387 kcal">预计获得：+45 经验 · 约 387 kcal</span>
  </div>
  <form class="form-grid ye-wu-biao-dan" id="yunDongBiaoDan" data-mo-kuai="sport" action="${pageContext.request.contextPath}/jiLu" method="post" novalidate>
    <input type="hidden" name="moKuai" value="sport" />
    <input type="hidden" name="caoZuo" id="yunDongCaoZuo" value="add" />
    <input type="hidden" name="id" id="yunDongJiLuId" value="" />
    <div class="field">
      <label for="yunDongXiangMu">运动项目 *</label>
      <select id="yunDongXiangMu" name="sportType">
        <option value="篮球">🏀 篮球</option>
        <option value="跑步">🏃 跑步</option>
        <option value="羽毛球">🏸 羽毛球</option>
        <option value="力量健身">💪 力量健身</option>
        <option value="骑行">🚴 骑行</option>
      </select>
    </div>
    <div class="field">
      <label for="yunDongShiChang">运动时长（5~360分钟） *</label>
      <input id="yunDongShiChang" name="duration" type="number" min="5" max="360" value="45" required />
      <span class="field-error-msg" role="alert"></span>
    </div>
    <div class="field">
      <label for="yunDongRiQi">运动日期 *</label>
      <input id="yunDongRiQi" name="sportDate" type="date" value="${jinTian}" required />
      <span class="field-error-msg" role="alert"></span>
    </div>
    <div class="field span-2">
      <label for="yunDongBeiZhu">运动感受 / 备注</label>
      <input id="yunDongBeiZhu" name="note" type="text" placeholder="例如：操场 3v3 篮球、夜跑 5 公里" />
    </div>
    <div class="form-actions">
      <button type="submit" class="btn-primary" id="yunDongTiJiaoAnNiu">提交运动记录</button>
      <button type="button" class="btn-secondary hidden" id="yunDongQuXiaoXiuGai">取消修改</button>
    </div>
  </form>
</div>

<div class="ui-section">
  <div class="table-toolbar">
    <h3>📋 我的运动记录</h3>
    <form class="toolbar-controls cha-xun-biao-dan" data-mo-kuai="sport">
      <input type="text" class="search-input" name="guanJianCi" value="<c:out value='${guanJianCi}' />" placeholder="搜索项目或备注..." />
      <select class="toolbar-select" name="shaiXuan">
        <option value="all" ${shaiXuan eq 'all' ? 'selected' : ''}>全部项目</option>
        <option value="篮球" ${shaiXuan eq '篮球' ? 'selected' : ''}>篮球</option>
        <option value="跑步" ${shaiXuan eq '跑步' ? 'selected' : ''}>跑步</option>
        <option value="羽毛球" ${shaiXuan eq '羽毛球' ? 'selected' : ''}>羽毛球</option>
        <option value="力量健身" ${shaiXuan eq '力量健身' ? 'selected' : ''}>力量健身</option>
        <option value="骑行" ${shaiXuan eq '骑行' ? 'selected' : ''}>骑行</option>
      </select>
      <select class="toolbar-select" name="paiXu">
        <option value="date_desc" ${paiXu eq 'date_desc' ? 'selected' : ''}>按日期最新</option>
        <option value="exp_desc" ${paiXu eq 'exp_desc' ? 'selected' : ''}>按经验值降序</option>
        <option value="dur_desc" ${paiXu eq 'dur_desc' ? 'selected' : ''}>按时长降序</option>
      </select>
      <button type="submit" class="btn-secondary">查询</button>
      <button type="button" class="btn-secondary an-niu-chong-zhi" data-mo-kuai="sport">重置</button>
    </form>
  </div>
  <div class="data-table-wrap">
    <table class="data-table">
      <thead>
        <tr><th>运动项目</th><th>时长</th><th>估算热量</th><th>体能经验</th><th>日期</th><th>操作</th></tr>
      </thead>
      <tbody>
        <c:forEach var="item" items="${jiLuLieBiao}">
          <tr>
            <td>
              <b><c:out value="${item.xiangMu}" /></b>
              <c:if test="${not empty item.beiZhu}">
                <div style="font-size:11px; color:var(--text-muted); margin-top:2px;"><c:out value="${item.beiZhu}" /></div>
              </c:if>
            </td>
            <td>${item.shiChang} 分钟</td>
            <td>${item.reLiang} kcal</td>
            <td><b style="color:#fb923c;">+${item.jingYanZhi} 经验</b></td>
            <td><c:out value="${item.jiLuRiQi}" /></td>
            <td>
              <div class="row-actions">
                <button
                  type="button"
                  class="table-action-btn btn-edit an-niu-bian-ji-yun-dong"
                  data-id="${item.id}"
                  data-type="<c:out value='${item.xiangMu}' />"
                  data-duration="${item.shiChang}"
                  data-date="<c:out value='${item.jiLuRiQi}' />"
                  data-note="<c:out value='${item.beiZhu}' />"
                >✏️ 修改</button>
                <button
                  type="button"
                  class="table-action-btn btn-del an-niu-shan-chu-ji-lu"
                  data-mo-kuai="sport"
                  data-id="${item.id}"
                  data-biao-ti="<c:out value='${item.xiangMu}' /> (${item.shiChang}分钟)"
                >🗑️ 删除</button>
              </div>
            </td>
          </tr>
        </c:forEach>
        <c:if test="${empty jiLuLieBiao}">
          <tr><td colspan="6" class="empty-cell">暂无运动记录，去球场挥洒汗水并打卡吧！</td></tr>
        </c:if>
      </tbody>
    </table>
  </div>
  <div class="pagination-bar">
    <span>共 ${zongTiaoShu} 条记录 · 第 ${yeMa} / ${zongYeShu} 页</span>
    <div class="page-btns">
      <button type="button" class="page-btn fen-ye-an-niu" data-mo-kuai="sport" data-ye-ma="${yeMa - 1}" ${yeMa <= 1 ? 'disabled' : ''}>上一页</button>
      <button type="button" class="page-btn fen-ye-an-niu" data-mo-kuai="sport" data-ye-ma="${yeMa + 1}" ${yeMa >= zongYeShu ? 'disabled' : ''}>下一页</button>
    </div>
  </div>
</div>
