<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>

<%-- ================= 个人档案动态视图（由 MianBanServlet 查库封装 YongHu JavaBean 后转发） ================= --%>
<c:choose>
  <%-- 未登录状态：友好提示并引导通过 Session 登录或注册 --%>
  <c:when test="${not yiDengLu or empty yongHu}">
    <div class="ui-notice">
      <span>🔐 当前尚未登录宿主账号，登录后即可查看个人成长档案、四维能力雷达图与成长明细。</span>
      <div class="ui-notice-actions">
        <button type="button" class="btn-secondary" data-tiao-zhuan="auth">🔐 立即登录 / 注册</button>
        <button type="button" class="btn-secondary" data-tiao-zhuan="rank">🏆 先看看五大排行榜</button>
      </div>
    </div>
  </c:when>

  <%-- 已登录状态：全部使用 EL + JSTL 动态渲染 MySQL 真实聚合数据 --%>
  <c:otherwise>
    <!-- 1. 宿主身份信息与实时等级进度条 -->
    <div class="profile-banner">
      <div class="profile-avatar">宿主</div>
      <div class="profile-meta">
        <h3>
          <c:out value="${yongHu.niCheng}" />
          <span class="lv-tag">Lv. ${yongHu.dengJi}</span>
        </h3>
        <p>
          账号：<c:out value="${yongHu.yongHuMing}" />
          ｜ 称号：<b><c:out value="${yongHu.chengHao}" /></b>
          ｜ 宿舍坐标：<c:out value="${yongHu.suSheHao}" />
          ｜ 主攻：<c:out value="${yongHu.muBiaoBang}" />
        </p>
        <c:if test="${not empty yongHu.xuanYan}">
          <p style="margin-top:3px; color:#fde68a;">“<c:out value="${yongHu.xuanYan}" />”</p>
        </c:if>
      </div>
      <div class="profile-banner-btns">
        <button type="button" class="btn-secondary" data-tiao-zhuan="honors">🎖️ 荣誉墙</button>
        <button type="button" class="btn-secondary" data-tiao-zhuan="rank">🏆 五大排行榜</button>
        <button type="button" class="btn-secondary" data-tiao-zhuan="rules">📖 经验规则</button>
      </div>
      <div class="exp-box">
        <div class="exp-row">
          <span>地球 Online · 当前等级成长进度（每 200 经验升 1 级，改删记录实时重算）</span>
          <strong>${yongHu.dangQianJiJinDu} / 200 经验（累计总经验：${yongHu.zongJingYan}）</strong>
        </div>
        <div class="exp-track">
          <div class="exp-fill" style="width: ${yongHu.jinDuBaiFenBi}%;"></div>
        </div>
      </div>
    </div>

    <!-- 2. 四维能力分布可视化（真实 SVG 动态雷达图 + 2x2 彩色四维经验卡片） -->
    <div class="ui-section">
      <div class="ui-section-head">
        <h3>🧭 四维能力分布可视化</h3>
        <span class="ui-badge-pill">点击卡片按钮可直达对应系统</span>
      </div>
      <div class="viz-row">
        <div class="radar-wrap">
          <svg class="radar-svg" viewBox="0 0 180 180" aria-label="四维能力分布雷达图">
            <polygon points="90,22 158,90 90,158 22,90" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="1.2" />
            <polygon points="90,45 135,90 90,135 45,90" fill="none" stroke="rgba(255,255,255,0.1)" stroke-dasharray="3 3" />
            <polygon points="90,68 112,90 90,112 68,90" fill="none" stroke="rgba(255,255,255,0.08)" />
            <line x1="90" y1="22" x2="90" y2="158" stroke="rgba(255,255,255,0.12)" />
            <line x1="22" y1="90" x2="158" y2="90" stroke="rgba(255,255,255,0.12)" />
            <!-- 后端 JavaBean 根据数据库四维经验实时计算的雷达图顶点坐标 -->
            <polygon points="${yongHu.leiDaZuoBiao}" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="2" />
            <text x="90" y="14" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">学识</text>
            <text x="169" y="94" text-anchor="middle" fill="#fb923c" font-size="11" font-weight="700">体能</text>
            <text x="90" y="174" text-anchor="middle" fill="#34d399" font-size="11" font-weight="700">探索</text>
            <text x="11" y="94" text-anchor="middle" fill="#a78bfa" font-size="11" font-weight="700">精力</text>
          </svg>
          <span style="font-size:11px; color: var(--text-muted);">四维能力动态雷达图</span>
        </div>

        <div class="stat-grid">
          <div class="stat-card accent-study">
            <div class="s-label"><span>💻 学识经验</span><button type="button" class="link-chip" data-tiao-zhuan="study">去打卡 →</button></div>
            <div class="s-val">${yongHu.xueXiJingYan} 经验</div>
            <div class="s-hint">对应【学霸榜】 · 打卡 ${yongHu.xueXiCiShu} 次</div>
            <div class="mini-attr-bar"><i style="width:${yongHu.xueXiBiLi}%; background:#38bdf8;"></i></div>
          </div>
          <div class="stat-card accent-sport">
            <div class="s-label"><span>🏀 体能经验</span><button type="button" class="link-chip" data-tiao-zhuan="sport">去打卡 →</button></div>
            <div class="s-val">${yongHu.yunDongJingYan} 经验</div>
            <div class="s-hint">对应【自由神榜】 · 累计 ${yongHu.yunDongFenZhong} 分钟</div>
            <div class="mini-attr-bar"><i style="width:${yongHu.yunDongBiLi}%; background:#fb923c;"></i></div>
          </div>
          <div class="stat-card accent-travel">
            <div class="s-label"><span>🎒 探索经验</span><button type="button" class="link-chip" data-tiao-zhuan="travel">去打卡 →</button></div>
            <div class="s-val">${yongHu.lvYouJingYan} 经验</div>
            <div class="s-hint">对应【旅行家榜】 · 足迹 ${yongHu.lvYouWanChengShu} 处</div>
            <div class="mini-attr-bar"><i style="width:${yongHu.lvYouBiLi}%; background:#34d399;"></i></div>
          </div>
          <div class="stat-card accent-sleep">
            <div class="s-label"><span>🛏️ 精力经验</span><button type="button" class="link-chip" data-tiao-zhuan="sleep">去打卡 →</button></div>
            <div class="s-val">${yongHu.shuiMianJingYan} 经验</div>
            <div class="s-hint">对应【睡神榜】 · 早睡达标 ${yongHu.zaoShuiTianShu} 天</div>
            <div class="mini-attr-bar"><i style="width:${yongHu.shuiMianBiLi}%; background:#a78bfa;"></i></div>
          </div>
        </div>
      </div>
    </div>

    <!-- 3. 宿主个人档案资料编辑表单（POST /yongHu?caoZuo=updateProfile 持久化更新 MySQL） -->
    <div class="ui-section">
      <div class="ui-section-head">
        <h3>📝 宿主档案资料设置</h3>
        <span class="ui-badge-pill">修改后实时保存</span>
      </div>
      <form class="form-grid" id="dangAnBiaoDan" action="${pageContext.request.contextPath}/yongHu" method="post" novalidate>
        <input type="hidden" name="caoZuo" value="updateProfile" />
        <div class="field">
          <label for="dangAnNiCheng">宿主昵称 *</label>
          <input id="dangAnNiCheng" name="nickname" type="text" value="<c:out value='${yongHu.niCheng}' />" placeholder="2~20 个字符" required />
          <span class="field-error-msg" role="alert"></span>
        </div>
        <div class="field">
          <label for="dangAnSuShe">宿舍编号</label>
          <input id="dangAnSuShe" name="dormRoom" type="text" value="<c:out value='${yongHu.suSheHao}' />" placeholder="例如：01号床位" />
        </div>
        <div class="field">
          <label for="dangAnMuBiao">主攻榜单目标</label>
          <select id="dangAnMuBiao" name="goal">
            <option value="冲刺成长历史总榜" ${yongHu.muBiaoBang eq '冲刺成长历史总榜' ? 'selected' : ''}>冲刺成长历史总榜</option>
            <option value="主攻睡神榜（睡眠）" ${yongHu.muBiaoBang eq '主攻睡神榜（睡眠）' ? 'selected' : ''}>主攻睡神榜（睡眠）</option>
            <option value="主攻自由神榜（运动）" ${yongHu.muBiaoBang eq '主攻自由神榜（运动）' ? 'selected' : ''}>主攻自由神榜（运动）</option>
            <option value="主攻旅行家榜（旅游）" ${yongHu.muBiaoBang eq '主攻旅行家榜（旅游）' ? 'selected' : ''}>主攻旅行家榜（旅游）</option>
            <option value="主攻学霸榜（学习）" ${yongHu.muBiaoBang eq '主攻学霸榜（学习）' ? 'selected' : ''}>主攻学霸榜（学习）</option>
          </select>
        </div>
        <div class="field span-2">
          <label for="dangAnXuanYan">个人成长宣言</label>
          <input id="dangAnXuanYan" name="motto" type="text" value="<c:out value='${yongHu.xuanYan}' />" placeholder="写一句给自己打气的地球 Online 宣言" />
        </div>
        <div class="form-actions">
          <button type="submit" class="btn-primary">保存档案资料</button>
        </div>
      </form>
    </div>

    <!-- 4. 成就徽章馆（根据数据库真实聚合进度动态解锁与绘制进度条） -->
    <div class="ui-section">
      <div class="ui-section-head">
        <h3>🏅 宿主成就徽章</h3>
        <span class="ui-badge-pill">依据累计打卡自动解锁</span>
      </div>
      <div class="badge-grid">
        <div class="ach-slot ${yongHu.huiZhangChuRu ? 'unlocked' : ''}">
          <span class="ach-ico">🌱</span>
          <div class="ach-info">
            <strong>初入地球 Online ${yongHu.huiZhangChuRu ? '✓' : ''}</strong>
            <small>完成任意系统第 1 次真实打卡</small>
            <div class="ach-prog-track"><i style="display:block;height:100%;width:${yongHu.jinDuChuRu}%;background:#fbbf24;border-radius:999px;"></i></div>
          </div>
        </div>
        <div class="ach-slot ${yongHu.huiZhangXueBa ? 'unlocked' : ''}">
          <span class="ach-ico">📚</span>
          <div class="ach-info">
            <strong>学霸起步 ${yongHu.huiZhangXueBa ? '✓' : ''}</strong>
            <small>累计学习打卡满 5 次（当前 ${yongHu.xueXiCiShu}/5）</small>
            <div class="ach-prog-track"><i style="display:block;height:100%;width:${yongHu.jinDuXueBa}%;background:#38bdf8;border-radius:999px;"></i></div>
          </div>
        </div>
        <div class="ach-slot ${yongHu.huiZhangZiYou ? 'unlocked' : ''}">
          <span class="ach-ico">⚡</span>
          <div class="ach-info">
            <strong>自由之翼 ${yongHu.huiZhangZiYou ? '✓' : ''}</strong>
            <small>累计运动时长达 300 分钟（当前 ${yongHu.yunDongFenZhong}m）</small>
            <div class="ach-prog-track"><i style="display:block;height:100%;width:${yongHu.jinDuZiYou}%;background:#fb923c;border-radius:999px;"></i></div>
          </div>
        </div>
        <div class="ach-slot ${yongHu.huiZhangLvXing ? 'unlocked' : ''}">
          <span class="ach-ico">🧭</span>
          <div class="ach-info">
            <strong>小小旅行家 ${yongHu.huiZhangLvXing ? '✓' : ''}</strong>
            <small>点亮 3 座以上探索城市（当前 ${yongHu.lvYouWanChengShu}/3）</small>
            <div class="ach-prog-track"><i style="display:block;height:100%;width:${yongHu.jinDuLvXing}%;background:#34d399;border-radius:999px;"></i></div>
          </div>
        </div>
        <div class="ach-slot ${yongHu.huiZhangShuiShen ? 'unlocked' : ''}">
          <span class="ach-ico">🌙</span>
          <div class="ach-info">
            <strong>规律睡神 ${yongHu.huiZhangShuiShen ? '✓' : ''}</strong>
            <small>累计早睡达标满 7 天（当前 ${yongHu.zaoShuiTianShu}/7）</small>
            <div class="ach-prog-track"><i style="display:block;height:100%;width:${yongHu.jinDuShuiShen}%;background:#a78bfa;border-radius:999px;"></i></div>
          </div>
        </div>
        <div class="ach-slot ${yongHu.huiZhangQuanNeng ? 'unlocked' : ''}">
          <span class="ach-ico">🌟</span>
          <div class="ach-info">
            <strong>全能宿主 ${yongHu.huiZhangQuanNeng ? '✓' : ''}</strong>
            <small>总成长经验突破 1000（当前 ${yongHu.zongJingYan}）</small>
            <div class="ach-prog-track"><i style="display:block;height:100%;width:${yongHu.jinDuQuanNeng}%;background:#f59e0b;border-radius:999px;"></i></div>
          </div>
        </div>
      </div>
    </div>

    <!-- 5. 个人全部成长明细表（联合查询四大业务表 + 搜索/筛选/排序/分页） -->
    <div class="ui-section">
      <div class="table-toolbar">
        <h3>📜 我的全部成长记录</h3>
        <form class="toolbar-controls cha-xun-biao-dan" data-mo-kuai="profile">
          <input type="text" class="search-input" name="guanJianCi" value="<c:out value='${guanJianCi}' />" placeholder="搜索记录名称..." />
          <select class="toolbar-select" name="shaiXuan">
            <option value="all" ${shaiXuan eq 'all' ? 'selected' : ''}>全部系统</option>
            <option value="study" ${shaiXuan eq 'study' ? 'selected' : ''}>学习系统</option>
            <option value="sport" ${shaiXuan eq 'sport' ? 'selected' : ''}>运动系统</option>
            <option value="travel" ${shaiXuan eq 'travel' ? 'selected' : ''}>旅游系统</option>
            <option value="sleep" ${shaiXuan eq 'sleep' ? 'selected' : ''}>睡眠系统</option>
          </select>
          <select class="toolbar-select" name="paiXu">
            <option value="date_desc" ${paiXu eq 'date_desc' ? 'selected' : ''}>按日期最新</option>
            <option value="exp_desc" ${paiXu eq 'exp_desc' ? 'selected' : ''}>按经验值降序</option>
            <option value="date_asc" ${paiXu eq 'date_asc' ? 'selected' : ''}>按日期最早</option>
          </select>
          <button type="submit" class="btn-secondary">查询</button>
          <button type="button" class="btn-secondary an-niu-chong-zhi" data-mo-kuai="profile">重置</button>
        </form>
      </div>
      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr><th>来源系统</th><th>记录名称</th><th>核心指标</th><th>获得经验</th><th>打卡日期</th><th>直达管理</th></tr>
          </thead>
          <tbody>
            <c:forEach var="row" items="${zongMingXi}">
              <tr>
                <td><span class="ui-badge-pill"><c:out value="${row.xiTongMing}" /></span></td>
                <td><c:out value="${row.neiRongBiaoTi}" /></td>
                <td><c:out value="${row.liangHuaZhiBiao}" /></td>
                <td><b style="color:#fde68a;">+${row.jingYanZhi} 经验</b></td>
                <td><c:out value="${row.jiLuRiQi}" /></td>
                <td><button type="button" class="link-chip" data-tiao-zhuan="${row.xiTongJian}">去管理 →</button></td>
              </tr>
            </c:forEach>
            <c:if test="${empty zongMingXi}">
              <tr>
                <td colspan="6" class="empty-cell">暂无符合条件的成长记录，点击上方四大系统即可开始打卡！</td>
              </tr>
            </c:if>
          </tbody>
        </table>
      </div>
      <div class="pagination-bar">
        <span>共 ${zongTiaoShu} 条记录 · 第 ${yeMa} / ${zongYeShu} 页</span>
        <div class="page-btns">
          <button type="button" class="page-btn fen-ye-an-niu" data-mo-kuai="profile" data-ye-ma="${yeMa - 1}" ${yeMa <= 1 ? 'disabled' : ''}>上一页</button>
          <button type="button" class="page-btn fen-ye-an-niu" data-mo-kuai="profile" data-ye-ma="${yeMa + 1}" ${yeMa >= zongYeShu ? 'disabled' : ''}>下一页</button>
        </div>
      </div>
    </div>
  </c:otherwise>
</c:choose>
