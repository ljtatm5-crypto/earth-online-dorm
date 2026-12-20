<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>

<div class="ui-notice">
  <span>🌍 <b>地球 Online · 宿主个人生活成长管理系统</b>：把真实宿舍映射为个人成长据点，每次学习、运动、旅行与规律睡眠都会沉淀为真实成长经验！</span>
</div>

<div class="rules-grid">
  <div class="rule-card">
    <strong>💻 学习系统（电脑 → 学霸榜）</strong>
    每学习 2 分钟约获得 <b>+1 经验</b>（单次有效范围 5~600 分钟）。内置 25 分钟番茄专注计时器，结束后可一键回填时长并提交入库。
  </div>
  <div class="rule-card">
    <strong>🏀 运动系统（篮球 → 自由神榜）</strong>
    每运动 1 分钟获得 <b>+1 经验</b>（单次有效范围 5~360 分钟），并自动按约 8.6 kcal/分钟估算热量消耗。
  </div>
  <div class="rule-card">
    <strong>🎒 旅游系统（书包 → 旅行家榜）</strong>
    支持「已完成足迹」与「计划中旅程」管理；每完成 1 次城市探索奖励 <b>+80 经验</b>，计划完成后修改状态即时结算。
  </div>
  <div class="rule-card">
    <strong>🛏️ 睡眠管理系统（上铺床 → 睡神榜）</strong>
    基础打卡 +15 经验；睡足 7~9h 额外 +15 经验（6h 以上 +8）；20:00~23:59 早睡额外 +10 经验；深睡优质 +5 经验（单日上限 +45 经验）。
  </div>
</div>

<div class="ui-section">
  <div class="ui-section-head">
    <h3>⬆️ 等级升级与称号阶梯（每 200 经验升 1 级）</h3>
    <span class="ui-badge-pill">修改或删除记录时，总经验与等级实时重算</span>
  </div>
  <div class="data-table-wrap">
    <table class="data-table">
      <thead>
        <tr><th>等级</th><th>累计总经验门槛</th><th>宿主专属称号</th><th>说明</th></tr>
      </thead>
      <tbody>
        <tr><td>Lv. 1</td><td>0 ~ 199 经验</td><td>宿舍新手村</td><td>开启四大系统日常打卡</td></tr>
        <tr><td>Lv. 2</td><td>200 ~ 399 经验</td><td>晨曦探索者</td><td>参与五大排行榜角逐</td></tr>
        <tr><td>Lv. 3</td><td>400 ~ 599 经验</td><td>自律践行者</td><td>解锁进阶成长评价</td></tr>
        <tr><td>Lv. 4</td><td>600 ~ 799 经验</td><td>全能生活家</td><td>四维能力均衡评估</td></tr>
        <tr><td>Lv. 5+</td><td>800 经验及以上</td><td>地球漫游者 / 星辰领航员</td><td>冲击成长历史总榜前排</td></tr>
      </tbody>
    </table>
  </div>
</div>

<div class="ui-section">
  <div class="ui-section-head">
    <h3>✨ 宿舍 6 处互动入口与快捷指南</h3>
  </div>
  <p style="font-size: 12.5px; color: var(--text-sub); line-height: 1.75;">
    1. <b>6 处场景热区</b>：书架（个人档案）、奖牌（五大排行榜）、电脑（学习系统）、篮球（运动系统）、书包（旅游系统）、上铺床（睡眠管理）。<br />
    2. <b>快捷交互</b>：悬停左侧导航时对应物品会同步发光；点击「👁️ 热区」可常驻显示全部可点击区域，点击左下角壁挂开关可切换白天 / 宿舍夜灯模式。<br />
    3. <b>键盘支持</b>：所有弹窗均支持 <code>Tab</code> 焦点切换与 <code>Esc</code> 一键关闭。
  </p>
</div>
