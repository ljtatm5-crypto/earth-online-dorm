package edu.gzcc.dao;

import edu.gzcc.model.YongHu;
import edu.gzcc.model.ZongHeJiLu;
import edu.gzcc.util.ShuJuKuGongJu;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;

/**
 * 宿主用户与个人成长档案数据访问对象（DAO）
 * ------------------------------------------------------------
 * 全部采用 JDBC PreparedStatement 参数化 SQL + try-with-resources 自动释放连接，
 * 杜绝 SQL 注入，并严格按照当前登录用户的 yong_hu_id 隔离个人数据。
 */
public class YongHuDao {

    /**
     * 按登录用户名查询宿主记录（用于登录验证与注册查重）
     */
    public YongHu anYongHuMingChaXun(String yongHuMing) throws SQLException {
        String sql = "SELECT id, yong_hu_ming, mi_ma_ha_xi, ni_cheng, su_she_hao, mu_biao_bang, xuan_yan, jue_se "
                + "FROM yong_hu WHERE yong_hu_ming = ?";
        try (Connection lianJie = ShuJuKuGongJu.huoQuLianJie();
             PreparedStatement yuJu = lianJie.prepareStatement(sql)) {
            yuJu.setString(1, yongHuMing);
            try (ResultSet jieGuo = yuJu.executeQuery()) {
                if (jieGuo.next()) {
                    return yingSheYongHu(jieGuo);
                }
            }
        }
        return null;
    }

    /**
     * 按主键 ID 查询宿主基本信息，并自动聚合四大业务表的实时经验、四维能力与成就统计
     */
    public YongHu anIdChaXunDaiTongJi(int yongHuId) throws SQLException {
        String sql = "SELECT id, yong_hu_ming, mi_ma_ha_xi, ni_cheng, su_she_hao, mu_biao_bang, xuan_yan, jue_se "
                + "FROM yong_hu WHERE id = ?";
        YongHu yongHu = null;
        try (Connection lianJie = ShuJuKuGongJu.huoQuLianJie();
             PreparedStatement yuJu = lianJie.prepareStatement(sql)) {
            yuJu.setInt(1, yongHuId);
            try (ResultSet jieGuo = yuJu.executeQuery()) {
                if (jieGuo.next()) {
                    yongHu = yingSheYongHu(jieGuo);
                }
            }
            if (yongHu != null) {
                tianChongSiWeiTongJi(lianJie, yongHu);
            }
        }
        return yongHu;
    }

    /**
     * 新用户注册写入 yong_hu 表，返回自增主键 ID
     */
    public int zhuCeYongHu(String yongHuMing, String miMaMingWen, String niCheng, String suSheHao) throws SQLException {
        String sql = "INSERT INTO yong_hu (yong_hu_ming, mi_ma_ha_xi, ni_cheng, su_she_hao, mu_biao_bang, xuan_yan, jue_se) "
                + "VALUES (?, ?, ?, ?, '冲刺成长历史总榜', '欢迎来到地球 Online，开启每日成长打卡！', 'user')";
        try (Connection lianJie = ShuJuKuGongJu.huoQuLianJie();
             PreparedStatement yuJu = lianJie.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {
            yuJu.setString(1, yongHuMing);
            yuJu.setString(2, ShuJuKuGongJu.jiSuanSha256(miMaMingWen));
            yuJu.setString(3, niCheng);
            yuJu.setString(4, suSheHao == null || suSheHao.trim().isEmpty() ? "01号床位" : suSheHao.trim());
            yuJu.executeUpdate();
            try (ResultSet zhuJian = yuJu.getGeneratedKeys()) {
                if (zhuJian.next()) {
                    return zhuJian.getInt(1);
                }
            }
        }
        return -1;
    }

    /**
     * 更新宿主个人档案资料（限定当前登录用户 ID）
     */
    public boolean gengXinDangAn(int yongHuId, String niCheng, String suSheHao, String muBiaoBang, String xuanYan) throws SQLException {
        String sql = "UPDATE yong_hu SET ni_cheng = ?, su_she_hao = ?, mu_biao_bang = ?, xuan_yan = ? WHERE id = ?";
        try (Connection lianJie = ShuJuKuGongJu.huoQuLianJie();
             PreparedStatement yuJu = lianJie.prepareStatement(sql)) {
            yuJu.setString(1, niCheng);
            yuJu.setString(2, suSheHao);
            yuJu.setString(3, muBiaoBang);
            yuJu.setString(4, xuanYan);
            yuJu.setInt(5, yongHuId);
            return yuJu.executeUpdate() > 0;
        }
    }

    /**
     * 汇总查询宿主在四大业务表中的实时成长明细（支持关键词、系统筛选、排序与分页）
     */
    public List<ZongHeJiLu> chaXunGeRenZongMingXi(int yongHuId, String guanJianCi, String laiYuan,
                                                  String paiXu, int yeMa, int meiYeTiaoShu, int[] zongTiaoShuOut) throws SQLException {
        String zongBiao =
                "SELECT 'study' AS xi_tong_jian, '学习系统' AS xi_tong_ming, ke_cheng_ming AS biao_ti, "
                        + "CONCAT(shi_chang, ' 分钟 · ', fen_lei) AS zhi_biao, jing_yan_zhi, ji_lu_ri_qi "
                        + "FROM xue_xi_ji_lu WHERE yong_hu_id = ? "
                        + "UNION ALL "
                        + "SELECT 'sport', '运动系统', xiang_mu, CONCAT(shi_chang, ' 分钟 · ', re_liang, ' kcal'), jing_yan_zhi, ji_lu_ri_qi "
                        + "FROM yun_dong_ji_lu WHERE yong_hu_id = ? "
                        + "UNION ALL "
                        + "SELECT 'travel', '旅游系统', mu_di_di, IF(zhuang_tai='done','已完成足迹','计划中旅程'), jing_yan_zhi, ji_lu_ri_qi "
                        + "FROM lv_you_ji_lu WHERE yong_hu_id = ? "
                        + "UNION ALL "
                        + "SELECT 'sleep', '睡眠系统', CONCAT(ru_shui_shi_jian, ' ~ ', qi_chuang_shi_jian), "
                        + "CONCAT(shui_mian_xiao_shi, ' 小时 · ', zhi_liang), jing_yan_zhi, ji_lu_ri_qi "
                        + "FROM shui_mian_ji_lu WHERE yong_hu_id = ?";

        StringBuilder tiaoJian = new StringBuilder(" WHERE 1=1 ");
        List<Object> canShu = new ArrayList<>();
        canShu.add(yongHuId);
        canShu.add(yongHuId);
        canShu.add(yongHuId);
        canShu.add(yongHuId);

        if (laiYuan != null && !laiYuan.isEmpty() && !"all".equals(laiYuan)) {
            tiaoJian.append(" AND t.xi_tong_jian = ? ");
            canShu.add(laiYuan);
        }
        if (guanJianCi != null && !guanJianCi.trim().isEmpty()) {
            tiaoJian.append(" AND (t.biao_ti LIKE ? OR t.zhi_biao LIKE ?) ");
            String moHu = "%" + guanJianCi.trim() + "%";
            canShu.add(moHu);
            canShu.add(moHu);
        }

        // 排序白名单校验（杜绝动态 ORDER BY 注入）
        String orderBy;
        if ("exp_desc".equals(paiXu)) {
            orderBy = " ORDER BY t.jing_yan_zhi DESC, t.ji_lu_ri_qi DESC ";
        } else if ("date_asc".equals(paiXu)) {
            orderBy = " ORDER BY t.ji_lu_ri_qi ASC ";
        } else {
            orderBy = " ORDER BY t.ji_lu_ri_qi DESC, t.jing_yan_zhi DESC ";
        }

        List<ZongHeJiLu> lieBiao = new ArrayList<>();
        try (Connection lianJie = ShuJuKuGongJu.huoQuLianJie()) {
            // 先查总条数
            String countSql = "SELECT COUNT(*) FROM (" + zongBiao + ") t " + tiaoJian;
            try (PreparedStatement ps = lianJie.prepareStatement(countSql)) {
                for (int i = 0; i < canShu.size(); i++) {
                    ps.setObject(i + 1, canShu.get(i));
                }
                try (ResultSet rs = ps.executeQuery()) {
                    if (rs.next()) {
                        zongTiaoShuOut[0] = rs.getInt(1);
                    }
                }
            }

            // 再查当前页数据
            int pianYi = Math.max(0, (yeMa - 1) * meiYeTiaoShu);
            String pageSql = "SELECT t.xi_tong_jian, t.xi_tong_ming, t.biao_ti, t.zhi_biao, t.jing_yan_zhi, t.ji_lu_ri_qi "
                    + "FROM (" + zongBiao + ") t " + tiaoJian + orderBy + " LIMIT ? OFFSET ?";
            try (PreparedStatement ps = lianJie.prepareStatement(pageSql)) {
                int idx = 1;
                for (Object v : canShu) {
                    ps.setObject(idx++, v);
                }
                ps.setInt(idx++, meiYeTiaoShu);
                ps.setInt(idx, pianYi);
                try (ResultSet rs = ps.executeQuery()) {
                    while (rs.next()) {
                        ZongHeJiLu x = new ZongHeJiLu();
                        x.setXiTongJian(rs.getString("xi_tong_jian"));
                        x.setXiTongMing(rs.getString("xi_tong_ming"));
                        x.setNeiRongBiaoTi(rs.getString("biao_ti"));
                        x.setLiangHuaZhiBiao(rs.getString("zhi_biao"));
                        x.setJingYanZhi(rs.getInt("jing_yan_zhi"));
                        x.setJiLuRiQi(rs.getString("ji_lu_ri_qi"));
                        lieBiao.add(x);
                    }
                }
            }
        }
        return lieBiao;
    }

    /**
     * 内部方法：通过四条聚合 SQL 实时统计宿主在四个系统的经验与成就达成数
     */
    private void tianChongSiWeiTongJi(Connection lianJie, YongHu yongHu) throws SQLException {
        // 1. 学习系统汇总
        try (PreparedStatement ps = lianJie.prepareStatement(
                "SELECT COALESCE(SUM(jing_yan_zhi),0), COUNT(*) FROM xue_xi_ji_lu WHERE yong_hu_id = ?")) {
            ps.setInt(1, yongHu.getId());
            try (ResultSet rs = ps.executeQuery()) {
                if (rs.next()) {
                    yongHu.setXueXiJingYan(rs.getInt(1));
                    yongHu.setXueXiCiShu(rs.getInt(2));
                }
            }
        }
        // 2. 运动系统汇总
        try (PreparedStatement ps = lianJie.prepareStatement(
                "SELECT COALESCE(SUM(jing_yan_zhi),0), COALESCE(SUM(shi_chang),0) FROM yun_dong_ji_lu WHERE yong_hu_id = ?")) {
            ps.setInt(1, yongHu.getId());
            try (ResultSet rs = ps.executeQuery()) {
                if (rs.next()) {
                    yongHu.setYunDongJingYan(rs.getInt(1));
                    yongHu.setYunDongFenZhong(rs.getInt(2));
                }
            }
        }
        // 3. 旅游系统汇总
        try (PreparedStatement ps = lianJie.prepareStatement(
                "SELECT COALESCE(SUM(jing_yan_zhi),0), COALESCE(SUM(IF(zhuang_tai='done',1,0)),0) FROM lv_you_ji_lu WHERE yong_hu_id = ?")) {
            ps.setInt(1, yongHu.getId());
            try (ResultSet rs = ps.executeQuery()) {
                if (rs.next()) {
                    yongHu.setLvYouJingYan(rs.getInt(1));
                    yongHu.setLvYouWanChengShu(rs.getInt(2));
                }
            }
        }
        // 4. 睡眠系统汇总
        try (PreparedStatement ps = lianJie.prepareStatement(
                "SELECT COALESCE(SUM(jing_yan_zhi),0), COALESCE(SUM(zao_shui_da_biao),0) FROM shui_mian_ji_lu WHERE yong_hu_id = ?")) {
            ps.setInt(1, yongHu.getId());
            try (ResultSet rs = ps.executeQuery()) {
                if (rs.next()) {
                    yongHu.setShuiMianJingYan(rs.getInt(1));
                    yongHu.setZaoShuiTianShu(rs.getInt(2));
                }
            }
        }
    }

    private YongHu yingSheYongHu(ResultSet rs) throws SQLException {
        YongHu y = new YongHu();
        y.setId(rs.getInt("id"));
        y.setYongHuMing(rs.getString("yong_hu_ming"));
        y.setMiMaHaXi(rs.getString("mi_ma_ha_xi"));
        y.setNiCheng(rs.getString("ni_cheng"));
        y.setSuSheHao(rs.getString("su_she_hao"));
        y.setMuBiaoBang(rs.getString("mu_biao_bang"));
        y.setXuanYan(rs.getString("xuan_yan"));
        y.setJueSe(rs.getString("jue_se"));
        return y;
    }
}
