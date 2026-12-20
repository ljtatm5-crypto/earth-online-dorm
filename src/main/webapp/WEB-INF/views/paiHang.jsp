<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>

<%-- 根据当前选中榜单设置主题色、标题与冲榜目标系统 --%>
<c:choose>
  <c:when test="${bangDan eq 'sleep'}">
    <c:set var="bangBiaoTi" value="睡神榜（睡眠管理系统）" />
    <c:set var="bangGuiZe" value="对应【睡眠管理系统】，按规律作息达标天数、平均睡眠时长与精力恢复经验综合排行。" />
    <c:set var="bangZhiBiao" value="睡眠精力经验" />
    <c:set var="bangFuLie" value="作息与达标" />
    <c:set var="bangSeRgb" value="167, 139, 250" />
    <c:set var="muBiaoMoKuai" value="sleep" />
    <c:set var="muBiaoMing" value="睡眠管理系统" />
  </c:when>
  <c:when test="${bangDan eq 'free'}">
    <c:set var="bangBiaoTi" value="自由神榜（运动系统）" />
    <c:set var="bangGuiZe" value="对应【运动系统】，致敬奔跑、球场与自律挥汗的自由灵魂，按累计运动时长与体能经验排行。" />
    <c:set var="bangZhiBiao" value="体能运动经验" />
    <c:set var="bangFuLie" value="累计运动时长" />
    <c:set var="bangSeRgb" value="251, 146, 60" />
    <c:set var="muBiaoMoKuai" value="sport" />
    <c:set var="muBiaoMing" value="运动系统" />
  </c:when>
  <c:when test="${bangDan eq 'travel'}">
    <c:set var="bangBiaoTi" value="旅行家榜（旅游系统）" />
    <c:set var="bangGuiZe" value="对应【旅游系统】，按已点亮探索城市数与探索经验综合排行。" />
    <c:set var="bangZhiBiao" value="地球探索经验" />
    <c:set var="bangFuLie" value="已探索城市数" />
    <c:set var="bangSeRgb" value="52, 211, 153" />
    <c:set var="muBiaoMoKuai" value="travel" />
    <c:set var="muBiaoMing" value="旅游系统" />
  </c:when>
  <c:when test="${bangDan eq 'study'}">
    <c:set var="bangBiaoTi" value="学霸榜（学习系统）" />
    <c:set var="bangGuiZe" value="对应【学习系统】，按累计课程打卡、专注学习时长与学识经验综合排行。" />
    <c:set var="bangZhiBiao" value="学识修炼经验" />
    <c:set var="bangFuLie" value="累计专注时长" />
    <c:set var="bangSeRgb" value="56, 189, 248" />
    <c:set var="muBiaoMoKuai" value="study" />
    <c:set var="muBiaoMing" value="学习系统" />
  </c:when>
  <c:otherwise>
    <c:set var="bangBiaoTi" value="成长历史总榜" />
    <c:set var="bangGuiZe" value="按宿主历史累计总经验值（学习 + 运动 + 旅游 + 睡眠）由高到低实时聚合排行，每 200 经验升 1 级。" />
    <c:set var="bangZhiBiao" value="历史累计总经验" />
    <c:set var="bangFuLie" value="当前等级" />
    <c:set var="bangSeRgb" value="251, 191, 36" />
    <c:set var="muBiaoMoKuai" value="profile" />
    <c:set var="muBiaoMing" value="个人档案" />
  </c:otherwise>
</c:choose>

<!-- 1. 五大分榜切换标签（点击向 MianBanServlet 发 GET 请求重新查库聚合） -->
<div class="rank-tabs" role="tablist" aria-label="五大宿主排行榜切换">
  <button type="button" role="tab" class="rank-tab ${bangDan eq 'total' ? 'active' : ''}" data-qie-bang="total" style="--board-rgb:251, 191, 36;">🏆 成长历史总榜</button>
  <button type="button" role="tab" class="rank-tab ${bangDan eq 'sleep' ? 'active' : ''}" data-qie-bang="sleep" style="--board-rgb:167, 139, 250;">🌙 睡神榜</button>
  <button type="button" role="tab" class="rank-tab ${bangDan eq 'free' ? 'active' : ''}" data-qie-bang="free" style="--board-rgb:251, 146, 60;">⚡ 自由神榜</button>
  <button type="button" role="tab" class="rank-tab ${bangDan eq 'travel' ? 'active' : ''}" data-qie-bang="travel" style="--board-rgb:52, 211, 153;">🧭 旅行家榜</button>
  <button type="button" role="tab" class="rank-tab ${bangDan eq 'study' ? 'active' : ''}" data-qie-bang="study" style="--board-rgb:56, 189, 248;">📚 学霸榜</button>
</div>

<!-- 2. 当前分榜规则说明 + 一键去对应系统冲榜 -->
<div class="ui-notice" style="border-color: rgba(${bangSeRgb}, 0.45); background: rgba(${bangSeRgb}, 0.1);">
  <span>📋 <b>${bangBiaoTi}</b>：${bangGuiZe}</span>
  <button type="button" class="btn-primary" data-tiao-zhuan="${muBiaoMoKuai}">去${muBiaoMing}冲榜 →</button>
</div>

<!-- 3. 真实数据库前三名高低错落领奖台 -->
<div class="podium-grid" style="--board-rgb:${bangSeRgb};">
  <div class="podium-card second">
    <div class="podium-avatar">🥈</div>
    <div class="podium-name">
      <c:choose>
        <c:when test="${not empty yaJun}"><c:out value="${yaJun.niCheng}" /></c:when>
        <c:otherwise>亚军 · 虚位以待</c:otherwise>
      </c:choose>
    </div>
    <div class="podium-val">
      ${bangZhiBiao}：<b>${not empty yaJun ? yaJun.zhuJingYan : '--'}</b>
      <c:if test="${not empty yaJun}"> · <c:out value="${yaJun.fuZhiBiaoWenAn}" /></c:if>
    </div>
  </div>
  <div class="podium-card first">
    <div class="podium-avatar">🥇</div>
    <div class="podium-name">
      <c:choose>
        <c:when test="${not empty guanJun}"><c:out value="${guanJun.niCheng}" /></c:when>
        <c:otherwise>冠军 · 虚位以待</c:otherwise>
      </c:choose>
    </div>
    <div class="podium-val">
      ${bangZhiBiao}：<b style="color:#fde68a;">${not empty guanJun ? guanJun.zhuJingYan : '--'}</b>
      <c:if test="${not empty guanJun}"> · <c:out value="${guanJun.fuZhiBiaoWenAn}" /></c:if>
    </div>
  </div>
  <div class="podium-card third">
    <div class="podium-avatar">🥉</div>
    <div class="podium-name">
      <c:choose>
        <c:when test="${not empty jiJun}"><c:out value="${jiJun.niCheng}" /></c:when>
        <c:otherwise>季军 · 虚位以待</c:otherwise>
      </c:choose>
    </div>
    <div class="podium-val">
      ${bangZhiBiao}：<b>${not empty jiJun ? jiJun.zhuJingYan : '--'}</b>
      <c:if test="${not empty jiJun}"> · <c:out value="${jiJun.fuZhiBiaoWenAn}" /></c:if>
    </div>
  </div>
</div>

<!-- 4. 实时榜单明细表 -->
<div class="ui-section">
  <div class="table-toolbar">
    <h3>📊 ${bangBiaoTi} · 榜单明细</h3>
    <form class="toolbar-controls cha-xun-biao-dan" data-mo-kuai="rank" data-bang-dan="${bangDan}">
      <input type="text" class="search-input" name="guanJianCi" value="<c:out value='${guanJianCi}' />" placeholder="按宿主昵称/床位搜索..." />
      <select class="toolbar-select" name="paiXu">
        <option value="exp_desc" ${paiXu eq 'exp_desc' ? 'selected' : ''}>按经验值降序</option>
        <option value="recent_desc" ${paiXu eq 'recent_desc' ? 'selected' : ''}>按最近活跃排序</option>
      </select>
      <button type="submit" class="btn-secondary">查询</button>
      <button type="button" class="btn-secondary an-niu-chong-zhi" data-mo-kuai="rank" data-bang-dan="${bangDan}">重置</button>
    </form>
  </div>
  <div class="data-table-wrap">
    <table class="data-table">
      <thead>
        <tr><th>排名</th><th>宿主昵称</th><th>宿舍床位</th><th>${bangFuLie}</th><th>${bangZhiBiao}</th><th>最近活跃</th></tr>
      </thead>
      <tbody>
        <c:forEach var="item" items="${bangDanLieBiao}">
          <tr style="${sessionScope.yongHuId eq item.yongHuId ? 'background: rgba(56,189,248,0.12);' : ''}">
            <td><b>#${item.paiMing}</b></td>
            <td>
              <c:out value="${item.niCheng}" />
              <c:if test="${sessionScope.yongHuId eq item.yongHuId}">
                <span class="ui-badge-pill" style="margin-left:6px;">我</span>
              </c:if>
            </td>
            <td><c:out value="${item.suSheHao}" /></td>
            <td><c:out value="${item.fuZhiBiaoWenAn}" /></td>
            <td><b style="color:#fde68a;">${item.zhuJingYan} 经验</b></td>
            <td><c:out value="${item.zuiJinHuoYue}" /></td>
          </tr>
        </c:forEach>
        <c:if test="${empty bangDanLieBiao}">
          <tr><td colspan="6" class="empty-cell">未搜索到匹配的宿主记录。</td></tr>
        </c:if>
      </tbody>
    </table>
  </div>
</div>

<!-- 5. 底部当前登录宿主实时排名条 -->
<div class="my-rank-bar">
  <span>
    <c:choose>
      <c:when test="${not empty woDePaiMing}">
        👤 我在【${bangBiaoTi}】当前排名：<b>第 ${woDePaiMing.paiMing} 名</b>（${woDePaiMing.zhuJingYan} 经验 · <c:out value="${woDePaiMing.fuZhiBiaoWenAn}" />）
      </c:when>
      <c:otherwise>
        👤 我的【${bangBiaoTi}】排名：请登录后实时定位你的榜单席位
      </c:otherwise>
    </c:choose>
  </span>
  <div class="ui-notice-actions">
    <c:if test="${not yiDengLu}">
      <button type="button" class="btn-secondary" data-tiao-zhuan="auth">🔐 登录查看排名</button>
    </c:if>
    <button type="button" class="btn-secondary" data-tiao-zhuan="honors">🎖️ 打开荣誉墙</button>
    <button type="button" class="btn-secondary" data-tiao-zhuan="profile">返回个人档案</button>
  </div>
</div>
