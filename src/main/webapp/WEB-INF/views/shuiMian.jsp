<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>

<c:if test="${not yiDengLu}">
  <div class="ui-notice">
    <span>🔐 请先登录宿主账号以查看和管理你的睡眠记录与近 7 天趋势。</span>
    <button type="button" class="btn-secondary" data-tiao-zhuan="auth">🔐 立即登录</button>
  </div>
</c:if>

<div class="stat-grid">
  <div class="stat-card accent-sleep">
    <div class="s-label">近期平均睡眠</div>
    <div class="s-val">${not empty tongJi ? tongJi.pingJunXiaoShi : '--'} 小时</div>
    <div class="s-hint">关联【睡神榜】</div>
  </div>
  <div class="stat-card accent-sleep">
    <div class="s-label">早睡达标天数</div>
    <div class="s-val">${not empty tongJi ? tongJi.zaoShuiTianShu : '--'} 天</div>
    <div class="s-hint">24:00 前入睡且 ≥ 7h</div>
  </div>
  <div class="stat-card accent-sleep">
    <div class="s-label">累计精力经验</div>
    <div class="s-val">${not empty tongJi ? tongJi.zongJingYan : '--'} 经验</div>
    <div class="s-hint">规律好眠 +15~45 经验</div>
  </div>
</div>

<!-- 近 7 次睡眠时长趋势柱状图（使用 JSTL c:forEach 动态绘制来自 MySQL 的真实数据柱） -->
<div class="ui-section">
  <div class="ui-section-head">
    <h3>📈 近 7 次睡眠时长趋势图</h3>
    <span class="ui-badge-pill">虚线为 7h 健康基准线</span>
  </div>
  <div class="sleep-trend-skeleton" aria-label="近7次睡眠时长趋势图">
    <div class="trend-goal-line"><span>7h</span></div>
    <c:choose>
      <c:when test="${not empty quShiLieBiao}">
        <c:forEach var="bar" items="${quShiLieBiao}">
          <div class="trend-col" title="${bar.jiLuRiQi}：${bar.shuiMianXiaoShi}小时（${bar.zhiLiang}）">
            <span style="font-size:10px; color:#ddd6fe; font-weight:700;">${bar.shuiMianXiaoShi}h</span>
            <div
              class="trend-bar-empty"
              style="height:${bar.zhuZhuangGaoDu}px; border-style:solid; background:${bar.zaoShuiDaBiao ? 'linear-gradient(180deg,#a78bfa,#6366f1)' : 'linear-gradient(180deg,#94a3b8,#475569)'};"
            ></div>
            <span class="trend-day"><c:out value="${bar.duanRiQi}" /></span>
          </div>
        </c:forEach>
      </c:when>
      <c:otherwise>
        <div class="trend-col"><div class="trend-bar-empty"></div><span class="trend-day">周一</span></div>
        <div class="trend-col"><div class="trend-bar-empty"></div><span class="trend-day">周二</span></div>
        <div class="trend-col"><div class="trend-bar-empty"></div><span class="trend-day">周三</span></div>
        <div class="trend-col"><div class="trend-bar-empty"></div><span class="trend-day">周四</span></div>
        <div class="trend-col"><div class="trend-bar-empty"></div><span class="trend-day">周五</span></div>
        <div class="trend-col"><div class="trend-bar-empty"></div><span class="trend-day">周六</span></div>
        <div class="trend-col"><div class="trend-bar-empty"></div><span class="trend-day">周日</span></div>
      </c:otherwise>
    </c:choose>
  </div>
</div>

<div class="ui-section" id="shuiMianBiaoDanQu">
  <div class="ui-section-head">
    <h3 id="shuiMianBiaoDanBiaoTi">➕ 新增睡眠记录</h3>
    <span class="exp-preview-chip" id="shuiMianJingYanYuLan" data-mo-ren-wen-an="预计时长：7.8 小时 · +45 经验">预计时长：7.8 小时 · +45 经验</span>
  </div>
  <form class="form-grid ye-wu-biao-dan" id="shuiMianBiaoDan" data-mo-kuai="sleep" action="${pageContext.request.contextPath}/jiLu" method="post" novalidate>
    <input type="hidden" name="moKuai" value="sleep" />
    <input type="hidden" name="caoZuo" id="shuiMianCaoZuo" value="add" />
    <input type="hidden" name="id" id="shuiMianJiLuId" value="" />
    <div class="field">
      <label for="shuiMianRiQi">打卡日期 *</label>
      <input id="shuiMianRiQi" name="sleepDate" type="date" value="${jinTian}" required />
      <span class="field-error-msg" role="alert"></span>
    </div>
    <div class="field">
      <label for="ruShuiShiJian">入睡时间 *</label>
      <input id="ruShuiShiJian" name="bedTime" type="time" value="23:20" required />
      <span class="field-error-msg" role="alert"></span>
    </div>
    <div class="field">
      <label for="qiChuangShiJian">起床时间 *</label>
      <input id="qiChuangShiJian" name="wakeTime" type="time" value="07:10" required />
      <span class="field-error-msg" role="alert"></span>
    </div>
    <div class="field">
      <label for="shuiMianZhiLiang">睡眠质量</label>
      <select id="shuiMianZhiLiang" name="quality">
        <option value="深睡优质">深睡优质（+5 额外经验）</option>
        <option value="良好安稳">良好安稳</option>
        <option value="轻度浅眠">轻度浅眠</option>
        <option value="熬夜疲惫">熬夜疲惫</option>
      </select>
    </div>
    <div class="field span-2">
      <label for="shuiMianBeiZhu">睡眠备注</label>
      <input id="shuiMianBeiZhu" name="note" type="text" placeholder="例如：拉好深蓝床帘、睡前未刷手机" />
    </div>
    <div class="form-actions">
      <button type="submit" class="btn-primary" id="shuiMianTiJiaoAnNiu">提交睡眠记录</button>
      <button type="button" class="btn-secondary hidden" id="shuiMianQuXiaoXiuGai">取消修改</button>
    </div>
  </form>
</div>

<div class="ui-section">
  <div class="table-toolbar">
    <h3>📋 我的睡眠作息记录</h3>
    <form class="toolbar-controls cha-xun-biao-dan" data-mo-kuai="sleep">
      <input type="text" class="search-input" name="guanJianCi" value="<c:out value='${guanJianCi}' />" placeholder="搜索日期或备注..." />
      <select class="toolbar-select" name="shaiXuan">
        <option value="all" ${shaiXuan eq 'all' ? 'selected' : ''}>全部质量</option>
        <option value="深睡优质" ${shaiXuan eq '深睡优质' ? 'selected' : ''}>深睡优质</option>
        <option value="良好安稳" ${shaiXuan eq '良好安稳' ? 'selected' : ''}>良好安稳</option>
        <option value="轻度浅眠" ${shaiXuan eq '轻度浅眠' ? 'selected' : ''}>轻度浅眠</option>
        <option value="熬夜疲惫" ${shaiXuan eq '熬夜疲惫' ? 'selected' : ''}>熬夜疲惫</option>
      </select>
      <select class="toolbar-select" name="paiXu">
        <option value="date_desc" ${paiXu eq 'date_desc' ? 'selected' : ''}>按日期最新</option>
        <option value="exp_desc" ${paiXu eq 'exp_desc' ? 'selected' : ''}>按经验值降序</option>
        <option value="hours_desc" ${paiXu eq 'hours_desc' ? 'selected' : ''}>按时长降序</option>
      </select>
      <button type="submit" class="btn-secondary">查询</button>
      <button type="button" class="btn-secondary an-niu-chong-zhi" data-mo-kuai="sleep">重置</button>
    </form>
  </div>
  <div class="data-table-wrap">
    <table class="data-table">
      <thead>
        <tr><th>日期</th><th>入睡 ~ 起床</th><th>睡眠时长</th><th>质量评价</th><th>精力经验</th><th>操作</th></tr>
      </thead>
      <tbody>
        <c:forEach var="item" items="${jiLuLieBiao}">
          <tr>
            <td><c:out value="${item.jiLuRiQi}" /></td>
            <td><c:out value="${item.ruShuiShiJian}" /> ~ <c:out value="${item.qiChuangShiJian}" /></td>
            <td>
              <b>${item.shuiMianXiaoShi} 小时</b>
              <c:if test="${item.zaoShuiDaBiao}">
                <span class="ui-badge-pill" style="margin-left:4px;">早睡达标</span>
              </c:if>
            </td>
            <td>
              <c:out value="${item.zhiLiang}" />
              <c:if test="${not empty item.beiZhu}">
                <div style="font-size:11px; color:var(--text-muted); margin-top:2px;"><c:out value="${item.beiZhu}" /></div>
              </c:if>
            </td>
            <td><b style="color:#a78bfa;">+${item.jingYanZhi} 经验</b></td>
            <td>
              <div class="row-actions">
                <button
                  type="button"
                  class="table-action-btn btn-edit an-niu-bian-ji-shui-mian"
                  data-id="${item.id}"
                  data-date="<c:out value='${item.jiLuRiQi}' />"
                  data-bed="<c:out value='${item.ruShuiShiJian}' />"
                  data-wake="<c:out value='${item.qiChuangShiJian}' />"
                  data-quality="<c:out value='${item.zhiLiang}' />"
                  data-note="<c:out value='${item.beiZhu}' />"
                >✏️ 修改</button>
                <button
                  type="button"
                  class="table-action-btn btn-del an-niu-shan-chu-ji-lu"
                  data-mo-kuai="sleep"
                  data-id="${item.id}"
                  data-biao-ti="<c:out value='${item.jiLuRiQi}' /> 睡眠记录"
                >🗑️ 删除</button>
              </div>
            </td>
          </tr>
        </c:forEach>
        <c:if test="${empty jiLuLieBiao}">
          <tr><td colspan="6" class="empty-cell">暂无睡眠记录，记得每晚规律早睡打卡！</td></tr>
        </c:if>
      </tbody>
    </table>
  </div>
  <div class="pagination-bar">
    <span>共 ${zongTiaoShu} 条记录 · 第 ${yeMa} / ${zongYeShu} 页</span>
    <div class="page-btns">
      <button type="button" class="page-btn fen-ye-an-niu" data-mo-kuai="sleep" data-ye-ma="${yeMa - 1}" ${yeMa <= 1 ? 'disabled' : ''}>上一页</button>
      <button type="button" class="page-btn fen-ye-an-niu" data-mo-kuai="sleep" data-ye-ma="${yeMa + 1}" ${yeMa >= zongYeShu ? 'disabled' : ''}>下一页</button>
    </div>
  </div>
</div>
