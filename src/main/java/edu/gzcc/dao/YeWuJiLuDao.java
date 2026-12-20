package edu.gzcc.dao;

import edu.gzcc.model.LvYouJiLu;
import edu.gzcc.model.PaiHangXiang;
import edu.gzcc.model.RongYuJiLu;
import edu.gzcc.model.ShuiMianJiLu;
import edu.gzcc.model.XueXiJiLu;
import edu.gzcc.model.YunDongJiLu;
import edu.gzcc.util.ShuJuKuGongJu;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * 四大生活系统记录 + 五大排行榜聚合查询 DAO
 * ------------------------------------------------------------
 * 统一封装学习、运动、旅游、睡眠的增删改查（严格带 yong_hu_id 权限隔离），
 * 以及成长历史总榜、睡神榜、自由神榜、旅行家榜、学霸榜的真实 SQL 聚合排行。
 */
public class YeWuJiLuDao {

    // =========================================================================
    // 一、学习系统（xue_xi_ji_lu）增删改查与统计
    // =========================================================================

    public Map<String, Integer> tongJiXueXi(int yongHuId) throws SQLException {
        Map<String, Integer> jieGuo = new HashMap<>();
        String sql = "SELECT COALESCE(SUM(shi_chang),0), COUNT(*), COALESCE(SUM(jing_yan_zhi),0) FROM xue_xi_ji_lu WHERE yong_hu_id = ?";
        try (Connection conn = ShuJuKuGongJu.huoQuLianJie();
             PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setInt(1, yongHuId);
            try (ResultSet rs = ps.executeQuery()) {
                if (rs.next()) {
                    jieGuo.put("zongShiChang", rs.getInt(1));
                    jieGuo.put("ciShu", rs.getInt(2));
                    jieGuo.put("zongJingYan", rs.getInt(3));
                }
            }
        }
        return jieGuo;
    }

    public List<XueXiJiLu> chaXunXueXi(int yongHuId, String guanJianCi, String fenLei, String paiXu,
                                       int yeMa, int meiYe, int[] zongShuOut) throws SQLException {
        StringBuilder where = new StringBuilder(" WHERE yong_hu_id = ? ");
        List<Object> params = new ArrayList<>();
        params.add(yongHuId);

        if (fenLei != null && !fenLei.isEmpty() && !"all".equals(fenLei)) {
            where.append(" AND fen_lei = ? ");
            params.add(fenLei);
        }
        if (guanJianCi != null && !guanJianCi.trim().isEmpty()) {
            where.append(" AND (ke_cheng_ming LIKE ? OR bei_zhu LIKE ?) ");
            String kw = "%" + guanJianCi.trim() + "%";
            params.add(kw);
            params.add(kw);
        }

        String orderBy = "exp_desc".equals(paiXu) ? " ORDER BY jing_yan_zhi DESC, id DESC "
                : "dur_desc".equals(paiXu) ? " ORDER BY shi_chang DESC, id DESC "
                : " ORDER BY ji_lu_ri_qi DESC, id DESC ";

        List<XueXiJiLu> list = new ArrayList<>();
        try (Connection conn = ShuJuKuGongJu.huoQuLianJie()) {
            zongShuOut[0] = chaXunZongShu(conn, "SELECT COUNT(*) FROM xue_xi_ji_lu" + where, params);
            String sql = "SELECT id, yong_hu_id, ke_cheng_ming, fen_lei, shi_chang, jing_yan_zhi, ji_lu_ri_qi, bei_zhu "
                    + "FROM xue_xi_ji_lu" + where + orderBy + " LIMIT ? OFFSET ?";
            try (PreparedStatement ps = conn.prepareStatement(sql)) {
                int i = tianChongCanShu(ps, params);
                ps.setInt(i++, meiYe);
                ps.setInt(i, Math.max(0, (yeMa - 1) * meiYe));
                try (ResultSet rs = ps.executeQuery()) {
                    while (rs.next()) {
                        XueXiJiLu item = new XueXiJiLu();
                        item.setId(rs.getInt("id"));
                        item.setYongHuId(rs.getInt("yong_hu_id"));
                        item.setKeChengMing(rs.getString("ke_cheng_ming"));
                        item.setFenLei(rs.getString("fen_lei"));
                        item.setShiChang(rs.getInt("shi_chang"));
                        item.setJingYanZhi(rs.getInt("jing_yan_zhi"));
                        item.setJiLuRiQi(rs.getString("ji_lu_ri_qi"));
                        item.setBeiZhu(rs.getString("bei_zhu"));
                        list.add(item);
                    }
                }
            }
        }
        return list;
    }

    public boolean xinZengXueXi(XueXiJiLu jiLu) throws SQLException {
        String sql = "INSERT INTO xue_xi_ji_lu (yong_hu_id, ke_cheng_ming, fen_lei, shi_chang, jing_yan_zhi, ji_lu_ri_qi, bei_zhu) "
                + "VALUES (?, ?, ?, ?, ?, ?, ?)";
        try (Connection conn = ShuJuKuGongJu.huoQuLianJie();
             PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setInt(1, jiLu.getYongHuId());
            ps.setString(2, jiLu.getKeChengMing());
            ps.setString(3, jiLu.getFenLei());
            ps.setInt(4, jiLu.getShiChang());
            ps.setInt(5, jiLu.getJingYanZhi());
            ps.setString(6, jiLu.getJiLuRiQi());
            ps.setString(7, jiLu.getBeiZhu());
            return ps.executeUpdate() > 0;
        }
    }

    public boolean xiuGaiXueXi(XueXiJiLu jiLu) throws SQLException {
        String sql = "UPDATE xue_xi_ji_lu SET ke_cheng_ming=?, fen_lei=?, shi_chang=?, jing_yan_zhi=?, ji_lu_ri_qi=?, bei_zhu=? "
                + "WHERE id=? AND yong_hu_id=?";
        try (Connection conn = ShuJuKuGongJu.huoQuLianJie();
             PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setString(1, jiLu.getKeChengMing());
            ps.setString(2, jiLu.getFenLei());
            ps.setInt(3, jiLu.getShiChang());
            ps.setInt(4, jiLu.getJingYanZhi());
            ps.setString(5, jiLu.getJiLuRiQi());
            ps.setString(6, jiLu.getBeiZhu());
            ps.setInt(7, jiLu.getId());
            ps.setInt(8, jiLu.getYongHuId());
            return ps.executeUpdate() > 0;
        }
    }

    public boolean shanChuXueXi(int id, int yongHuId) throws SQLException {
        return zhiXingShanChu("DELETE FROM xue_xi_ji_lu WHERE id=? AND yong_hu_id=?", id, yongHuId);
    }

    // =========================================================================
    // 二、运动系统（yun_dong_ji_lu）增删改查与统计
    // =========================================================================

    public Map<String, Integer> tongJiYunDong(int yongHuId) throws SQLException {
        Map<String, Integer> jieGuo = new HashMap<>();
        String sql = "SELECT COALESCE(SUM(shi_chang),0), COALESCE(SUM(re_liang),0), COALESCE(SUM(jing_yan_zhi),0) FROM yun_dong_ji_lu WHERE yong_hu_id = ?";
        try (Connection conn = ShuJuKuGongJu.huoQuLianJie();
             PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setInt(1, yongHuId);
            try (ResultSet rs = ps.executeQuery()) {
                if (rs.next()) {
                    jieGuo.put("zongShiChang", rs.getInt(1));
                    jieGuo.put("zongReLiang", rs.getInt(2));
                    jieGuo.put("zongJingYan", rs.getInt(3));
                }
            }
        }
        return jieGuo;
    }

    public List<YunDongJiLu> chaXunYunDong(int yongHuId, String guanJianCi, String xiangMu, String paiXu,
                                           int yeMa, int meiYe, int[] zongShuOut) throws SQLException {
        StringBuilder where = new StringBuilder(" WHERE yong_hu_id = ? ");
        List<Object> params = new ArrayList<>();
        params.add(yongHuId);

        if (xiangMu != null && !xiangMu.isEmpty() && !"all".equals(xiangMu)) {
            where.append(" AND xiang_mu = ? ");
            params.add(xiangMu);
        }
        if (guanJianCi != null && !guanJianCi.trim().isEmpty()) {
            where.append(" AND (xiang_mu LIKE ? OR bei_zhu LIKE ?) ");
            String kw = "%" + guanJianCi.trim() + "%";
            params.add(kw);
            params.add(kw);
        }

        String orderBy = "exp_desc".equals(paiXu) ? " ORDER BY jing_yan_zhi DESC, id DESC "
                : "dur_desc".equals(paiXu) ? " ORDER BY shi_chang DESC, id DESC "
                : " ORDER BY ji_lu_ri_qi DESC, id DESC ";

        List<YunDongJiLu> list = new ArrayList<>();
        try (Connection conn = ShuJuKuGongJu.huoQuLianJie()) {
            zongShuOut[0] = chaXunZongShu(conn, "SELECT COUNT(*) FROM yun_dong_ji_lu" + where, params);
            String sql = "SELECT id, yong_hu_id, xiang_mu, shi_chang, re_liang, jing_yan_zhi, ji_lu_ri_qi, bei_zhu "
                    + "FROM yun_dong_ji_lu" + where + orderBy + " LIMIT ? OFFSET ?";
            try (PreparedStatement ps = conn.prepareStatement(sql)) {
                int i = tianChongCanShu(ps, params);
                ps.setInt(i++, meiYe);
                ps.setInt(i, Math.max(0, (yeMa - 1) * meiYe));
                try (ResultSet rs = ps.executeQuery()) {
                    while (rs.next()) {
                        YunDongJiLu item = new YunDongJiLu();
                        item.setId(rs.getInt("id"));
                        item.setYongHuId(rs.getInt("yong_hu_id"));
                        item.setXiangMu(rs.getString("xiang_mu"));
                        item.setShiChang(rs.getInt("shi_chang"));
                        item.setReLiang(rs.getInt("re_liang"));
                        item.setJingYanZhi(rs.getInt("jing_yan_zhi"));
                        item.setJiLuRiQi(rs.getString("ji_lu_ri_qi"));
                        item.setBeiZhu(rs.getString("bei_zhu"));
                        list.add(item);
                    }
                }
            }
        }
        return list;
    }

    public boolean xinZengYunDong(YunDongJiLu jiLu) throws SQLException {
        String sql = "INSERT INTO yun_dong_ji_lu (yong_hu_id, xiang_mu, shi_chang, re_liang, jing_yan_zhi, ji_lu_ri_qi, bei_zhu) "
                + "VALUES (?, ?, ?, ?, ?, ?, ?)";
        try (Connection conn = ShuJuKuGongJu.huoQuLianJie();
             PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setInt(1, jiLu.getYongHuId());
            ps.setString(2, jiLu.getXiangMu());
            ps.setInt(3, jiLu.getShiChang());
            ps.setInt(4, jiLu.getReLiang());
            ps.setInt(5, jiLu.getJingYanZhi());
            ps.setString(6, jiLu.getJiLuRiQi());
            ps.setString(7, jiLu.getBeiZhu());
            return ps.executeUpdate() > 0;
        }
    }

    public boolean xiuGaiYunDong(YunDongJiLu jiLu) throws SQLException {
        String sql = "UPDATE yun_dong_ji_lu SET xiang_mu=?, shi_chang=?, re_liang=?, jing_yan_zhi=?, ji_lu_ri_qi=?, bei_zhu=? "
                + "WHERE id=? AND yong_hu_id=?";
        try (Connection conn = ShuJuKuGongJu.huoQuLianJie();
             PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setString(1, jiLu.getXiangMu());
            ps.setInt(2, jiLu.getShiChang());
            ps.setInt(3, jiLu.getReLiang());
            ps.setInt(4, jiLu.getJingYanZhi());
            ps.setString(5, jiLu.getJiLuRiQi());
            ps.setString(6, jiLu.getBeiZhu());
            ps.setInt(7, jiLu.getId());
            ps.setInt(8, jiLu.getYongHuId());
            return ps.executeUpdate() > 0;
        }
    }

    public boolean shanChuYunDong(int id, int yongHuId) throws SQLException {
        return zhiXingShanChu("DELETE FROM yun_dong_ji_lu WHERE id=? AND yong_hu_id=?", id, yongHuId);
    }

    // =========================================================================
    // 三、旅游系统（lv_you_ji_lu）增删改查与统计
    // =========================================================================

    public Map<String, Integer> tongJiLvYou(int yongHuId) throws SQLException {
        Map<String, Integer> jieGuo = new HashMap<>();
        String sql = "SELECT COALESCE(SUM(IF(zhuang_tai='done',1,0)),0), COALESCE(SUM(IF(zhuang_tai='plan',1,0)),0), COALESCE(SUM(jing_yan_zhi),0) "
                + "FROM lv_you_ji_lu WHERE yong_hu_id = ?";
        try (Connection conn = ShuJuKuGongJu.huoQuLianJie();
             PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setInt(1, yongHuId);
            try (ResultSet rs = ps.executeQuery()) {
                if (rs.next()) {
                    jieGuo.put("yiWanCheng", rs.getInt(1));
                    jieGuo.put("jiHuaZhong", rs.getInt(2));
                    jieGuo.put("zongJingYan", rs.getInt(3));
                }
            }
        }
        return jieGuo;
    }

    public List<LvYouJiLu> chaXunLvYou(int yongHuId, String guanJianCi, String zhuangTai, String paiXu,
                                       int yeMa, int meiYe, int[] zongShuOut) throws SQLException {
        StringBuilder where = new StringBuilder(" WHERE yong_hu_id = ? ");
        List<Object> params = new ArrayList<>();
        params.add(yongHuId);

        if (zhuangTai != null && !zhuangTai.isEmpty() && !"all".equals(zhuangTai)) {
            where.append(" AND zhuang_tai = ? ");
            params.add(zhuangTai);
        }
        if (guanJianCi != null && !guanJianCi.trim().isEmpty()) {
            where.append(" AND (mu_di_di LIKE ? OR bei_zhu LIKE ?) ");
            String kw = "%" + guanJianCi.trim() + "%";
            params.add(kw);
            params.add(kw);
        }

        String orderBy = "exp_desc".equals(paiXu) ? " ORDER BY jing_yan_zhi DESC, id DESC "
                : "cost_desc".equals(paiXu) ? " ORDER BY fei_yong DESC, id DESC "
                : " ORDER BY ji_lu_ri_qi DESC, id DESC ";

        List<LvYouJiLu> list = new ArrayList<>();
        try (Connection conn = ShuJuKuGongJu.huoQuLianJie()) {
            zongShuOut[0] = chaXunZongShu(conn, "SELECT COUNT(*) FROM lv_you_ji_lu" + where, params);
            String sql = "SELECT id, yong_hu_id, mu_di_di, zhuang_tai, ji_lu_ri_qi, fei_yong, jing_yan_zhi, bei_zhu "
                    + "FROM lv_you_ji_lu" + where + orderBy + " LIMIT ? OFFSET ?";
            try (PreparedStatement ps = conn.prepareStatement(sql)) {
                int i = tianChongCanShu(ps, params);
                ps.setInt(i++, meiYe);
                ps.setInt(i, Math.max(0, (yeMa - 1) * meiYe));
                try (ResultSet rs = ps.executeQuery()) {
                    while (rs.next()) {
                        LvYouJiLu item = new LvYouJiLu();
                        item.setId(rs.getInt("id"));
                        item.setYongHuId(rs.getInt("yong_hu_id"));
                        item.setMuDiDi(rs.getString("mu_di_di"));
                        item.setZhuangTai(rs.getString("zhuang_tai"));
                        item.setJiLuRiQi(rs.getString("ji_lu_ri_qi"));
                        item.setFeiYong(rs.getDouble("fei_yong"));
                        item.setJingYanZhi(rs.getInt("jing_yan_zhi"));
                        item.setBeiZhu(rs.getString("bei_zhu"));
                        list.add(item);
                    }
                }
            }
        }
        return list;
    }

    public boolean xinZengLvYou(LvYouJiLu jiLu) throws SQLException {
        String sql = "INSERT INTO lv_you_ji_lu (yong_hu_id, mu_di_di, zhuang_tai, ji_lu_ri_qi, fei_yong, jing_yan_zhi, bei_zhu) "
                + "VALUES (?, ?, ?, ?, ?, ?, ?)";
        try (Connection conn = ShuJuKuGongJu.huoQuLianJie();
             PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setInt(1, jiLu.getYongHuId());
            ps.setString(2, jiLu.getMuDiDi());
            ps.setString(3, jiLu.getZhuangTai());
            ps.setString(4, jiLu.getJiLuRiQi());
            ps.setDouble(5, jiLu.getFeiYong());
            ps.setInt(6, jiLu.getJingYanZhi());
            ps.setString(7, jiLu.getBeiZhu());
            return ps.executeUpdate() > 0;
        }
    }

    public boolean xiuGaiLvYou(LvYouJiLu jiLu) throws SQLException {
        String sql = "UPDATE lv_you_ji_lu SET mu_di_di=?, zhuang_tai=?, ji_lu_ri_qi=?, fei_yong=?, jing_yan_zhi=?, bei_zhu=? "
                + "WHERE id=? AND yong_hu_id=?";
        try (Connection conn = ShuJuKuGongJu.huoQuLianJie();
             PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setString(1, jiLu.getMuDiDi());
            ps.setString(2, jiLu.getZhuangTai());
            ps.setString(3, jiLu.getJiLuRiQi());
            ps.setDouble(4, jiLu.getFeiYong());
            ps.setInt(5, jiLu.getJingYanZhi());
            ps.setString(6, jiLu.getBeiZhu());
            ps.setInt(7, jiLu.getId());
            ps.setInt(8, jiLu.getYongHuId());
            return ps.executeUpdate() > 0;
        }
    }

    public boolean shanChuLvYou(int id, int yongHuId) throws SQLException {
        return zhiXingShanChu("DELETE FROM lv_you_ji_lu WHERE id=? AND yong_hu_id=?", id, yongHuId);
    }

    // =========================================================================
    // 四、睡眠管理系统（shui_mian_ji_lu）增删改查、统计与近 7 天趋势
    // =========================================================================

    public Map<String, Object> tongJiShuiMian(int yongHuId) throws SQLException {
        Map<String, Object> jieGuo = new HashMap<>();
        String sql = "SELECT COALESCE(ROUND(AVG(shui_mian_xiao_shi), 1), 0), COALESCE(SUM(zao_shui_da_biao), 0), COALESCE(SUM(jing_yan_zhi), 0) "
                + "FROM shui_mian_ji_lu WHERE yong_hu_id = ?";
        try (Connection conn = ShuJuKuGongJu.huoQuLianJie();
             PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setInt(1, yongHuId);
            try (ResultSet rs = ps.executeQuery()) {
                if (rs.next()) {
                    jieGuo.put("pingJunXiaoShi", rs.getDouble(1));
                    jieGuo.put("zaoShuiTianShu", rs.getInt(2));
                    jieGuo.put("zongJingYan", rs.getInt(3));
                }
            }
        }
        return jieGuo;
    }

    /** 查询最近 7 条睡眠记录（按日期正序排列，供 7 日趋势柱状图渲染） */
    public List<ShuiMianJiLu> chaXunJinQiShuiMianQuShi(int yongHuId) throws SQLException {
        List<ShuiMianJiLu> list = new ArrayList<>();
        String sql = "SELECT id, yong_hu_id, ji_lu_ri_qi, ru_shui_shi_jian, qi_chuang_shi_jian, shui_mian_xiao_shi, zhi_liang, zao_shui_da_biao, jing_yan_zhi, bei_zhu "
                + "FROM shui_mian_ji_lu WHERE yong_hu_id = ? ORDER BY ji_lu_ri_qi DESC, id DESC LIMIT 7";
        try (Connection conn = ShuJuKuGongJu.huoQuLianJie();
             PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setInt(1, yongHuId);
            try (ResultSet rs = ps.executeQuery()) {
                while (rs.next()) {
                    list.add(yingSheShuiMian(rs));
                }
            }
        }
        Collections.reverse(list);
        return list;
    }

    public List<ShuiMianJiLu> chaXunShuiMian(int yongHuId, String guanJianCi, String zhiLiang, String paiXu,
                                             int yeMa, int meiYe, int[] zongShuOut) throws SQLException {
        StringBuilder where = new StringBuilder(" WHERE yong_hu_id = ? ");
        List<Object> params = new ArrayList<>();
        params.add(yongHuId);

        if (zhiLiang != null && !zhiLiang.isEmpty() && !"all".equals(zhiLiang)) {
            where.append(" AND zhi_liang = ? ");
            params.add(zhiLiang);
        }
        if (guanJianCi != null && !guanJianCi.trim().isEmpty()) {
            where.append(" AND (bei_zhu LIKE ? OR zhi_liang LIKE ? OR ji_lu_ri_qi LIKE ?) ");
            String kw = "%" + guanJianCi.trim() + "%";
            params.add(kw);
            params.add(kw);
            params.add(kw);
        }

        String orderBy = "exp_desc".equals(paiXu) ? " ORDER BY jing_yan_zhi DESC, id DESC "
                : "hours_desc".equals(paiXu) ? " ORDER BY shui_mian_xiao_shi DESC, id DESC "
                : " ORDER BY ji_lu_ri_qi DESC, id DESC ";

        List<ShuiMianJiLu> list = new ArrayList<>();
        try (Connection conn = ShuJuKuGongJu.huoQuLianJie()) {
            zongShuOut[0] = chaXunZongShu(conn, "SELECT COUNT(*) FROM shui_mian_ji_lu" + where, params);
            String sql = "SELECT id, yong_hu_id, ji_lu_ri_qi, ru_shui_shi_jian, qi_chuang_shi_jian, shui_mian_xiao_shi, zhi_liang, zao_shui_da_biao, jing_yan_zhi, bei_zhu "
                    + "FROM shui_mian_ji_lu" + where + orderBy + " LIMIT ? OFFSET ?";
            try (PreparedStatement ps = conn.prepareStatement(sql)) {
                int i = tianChongCanShu(ps, params);
                ps.setInt(i++, meiYe);
                ps.setInt(i, Math.max(0, (yeMa - 1) * meiYe));
                try (ResultSet rs = ps.executeQuery()) {
                    while (rs.next()) {
                        list.add(yingSheShuiMian(rs));
                    }
                }
            }
        }
        return list;
    }

    public boolean xinZengShuiMian(ShuiMianJiLu jiLu) throws SQLException {
        String sql = "INSERT INTO shui_mian_ji_lu (yong_hu_id, ji_lu_ri_qi, ru_shui_shi_jian, qi_chuang_shi_jian, shui_mian_xiao_shi, zhi_liang, zao_shui_da_biao, jing_yan_zhi, bei_zhu) "
                + "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";
        try (Connection conn = ShuJuKuGongJu.huoQuLianJie();
             PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setInt(1, jiLu.getYongHuId());
            ps.setString(2, jiLu.getJiLuRiQi());
            ps.setString(3, jiLu.getRuShuiShiJian());
            ps.setString(4, jiLu.getQiChuangShiJian());
            ps.setDouble(5, jiLu.getShuiMianXiaoShi());
            ps.setString(6, jiLu.getZhiLiang());
            ps.setInt(7, jiLu.isZaoShuiDaBiao() ? 1 : 0);
            ps.setInt(8, jiLu.getJingYanZhi());
            ps.setString(9, jiLu.getBeiZhu());
            return ps.executeUpdate() > 0;
        }
    }

    public boolean xiuGaiShuiMian(ShuiMianJiLu jiLu) throws SQLException {
        String sql = "UPDATE shui_mian_ji_lu SET ji_lu_ri_qi=?, ru_shui_shi_jian=?, qi_chuang_shi_jian=?, shui_mian_xiao_shi=?, zhi_liang=?, zao_shui_da_biao=?, jing_yan_zhi=?, bei_zhu=? "
                + "WHERE id=? AND yong_hu_id=?";
        try (Connection conn = ShuJuKuGongJu.huoQuLianJie();
             PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setString(1, jiLu.getJiLuRiQi());
            ps.setString(2, jiLu.getRuShuiShiJian());
            ps.setString(3, jiLu.getQiChuangShiJian());
            ps.setDouble(4, jiLu.getShuiMianXiaoShi());
            ps.setString(5, jiLu.getZhiLiang());
            ps.setInt(6, jiLu.isZaoShuiDaBiao() ? 1 : 0);
            ps.setInt(7, jiLu.getJingYanZhi());
            ps.setString(8, jiLu.getBeiZhu());
            ps.setInt(9, jiLu.getId());
            ps.setInt(10, jiLu.getYongHuId());
            return ps.executeUpdate() > 0;
        }
    }

    public boolean shanChuShuiMian(int id, int yongHuId) throws SQLException {
        return zhiXingShanChu("DELETE FROM shui_mian_ji_lu WHERE id=? AND yong_hu_id=?", id, yongHuId);
    }

    // =========================================================================
    // 五、五大排行榜实时 SQL 聚合查询（成长总榜 / 睡神榜 / 自由神榜 / 旅行家榜 / 学霸榜）
    // =========================================================================

    public List<PaiHangXiang> chaXunPaiHangBang(String bangDan, String guanJianCi, String paiXu) throws SQLException {
        String baseSql;
        if ("sleep".equals(bangDan)) {
            baseSql = "SELECT u.id, u.ni_cheng, u.su_she_hao, "
                    + "CONCAT(COALESCE(ROUND(AVG(s.shui_mian_xiao_shi),1),0), 'h · 早睡 ', COALESCE(SUM(s.zao_shui_da_biao),0), '天') AS fu_zhi_biao, "
                    + "COALESCE(SUM(s.jing_yan_zhi),0) AS zhu_jing_yan, "
                    + "COALESCE(DATE_FORMAT(MAX(s.ji_lu_ri_qi),'%Y-%m-%d'), '暂无打卡') AS zui_jin "
                    + "FROM yong_hu u LEFT JOIN shui_mian_ji_lu s ON u.id = s.yong_hu_id GROUP BY u.id, u.ni_cheng, u.su_she_hao";
        } else if ("free".equals(bangDan)) {
            baseSql = "SELECT u.id, u.ni_cheng, u.su_she_hao, "
                    + "CONCAT(COALESCE(SUM(y.shi_chang),0), ' 分钟') AS fu_zhi_biao, "
                    + "COALESCE(SUM(y.jing_yan_zhi),0) AS zhu_jing_yan, "
                    + "COALESCE(DATE_FORMAT(MAX(y.ji_lu_ri_qi),'%Y-%m-%d'), '暂无打卡') AS zui_jin "
                    + "FROM yong_hu u LEFT JOIN yun_dong_ji_lu y ON u.id = y.yong_hu_id GROUP BY u.id, u.ni_cheng, u.su_she_hao";
        } else if ("travel".equals(bangDan)) {
            baseSql = "SELECT u.id, u.ni_cheng, u.su_she_hao, "
                    + "CONCAT(COALESCE(SUM(IF(l.zhuang_tai='done',1,0)),0), ' 座城市') AS fu_zhi_biao, "
                    + "COALESCE(SUM(l.jing_yan_zhi),0) AS zhu_jing_yan, "
                    + "COALESCE(DATE_FORMAT(MAX(l.ji_lu_ri_qi),'%Y-%m-%d'), '暂无打卡') AS zui_jin "
                    + "FROM yong_hu u LEFT JOIN lv_you_ji_lu l ON u.id = l.yong_hu_id GROUP BY u.id, u.ni_cheng, u.su_she_hao";
        } else if ("study".equals(bangDan)) {
            baseSql = "SELECT u.id, u.ni_cheng, u.su_she_hao, "
                    + "CONCAT(COALESCE(SUM(x.shi_chang),0), ' 分钟') AS fu_zhi_biao, "
                    + "COALESCE(SUM(x.jing_yan_zhi),0) AS zhu_jing_yan, "
                    + "COALESCE(DATE_FORMAT(MAX(x.ji_lu_ri_qi),'%Y-%m-%d'), '暂无打卡') AS zui_jin "
                    + "FROM yong_hu u LEFT JOIN xue_xi_ji_lu x ON u.id = x.yong_hu_id GROUP BY u.id, u.ni_cheng, u.su_she_hao";
        } else {
            // 成长历史总榜：按四大系统总经验汇总
            baseSql = "SELECT u.id, u.ni_cheng, u.su_she_hao, "
                    + "CONCAT('Lv.', FLOOR((COALESCE(x.e,0)+COALESCE(y.e,0)+COALESCE(l.e,0)+COALESCE(s.e,0))/200)+1) AS fu_zhi_biao, "
                    + "(COALESCE(x.e,0)+COALESCE(y.e,0)+COALESCE(l.e,0)+COALESCE(s.e,0)) AS zhu_jing_yan, "
                    + "COALESCE(NULLIF(GREATEST(COALESCE(x.d,'0000-00-00'),COALESCE(y.d,'0000-00-00'),COALESCE(l.d,'0000-00-00'),COALESCE(s.d,'0000-00-00')),'0000-00-00'), '暂无打卡') AS zui_jin "
                    + "FROM yong_hu u "
                    + "LEFT JOIN (SELECT yong_hu_id, SUM(jing_yan_zhi) e, DATE_FORMAT(MAX(ji_lu_ri_qi),'%Y-%m-%d') d FROM xue_xi_ji_lu GROUP BY yong_hu_id) x ON u.id = x.yong_hu_id "
                    + "LEFT JOIN (SELECT yong_hu_id, SUM(jing_yan_zhi) e, DATE_FORMAT(MAX(ji_lu_ri_qi),'%Y-%m-%d') d FROM yun_dong_ji_lu GROUP BY yong_hu_id) y ON u.id = y.yong_hu_id "
                    + "LEFT JOIN (SELECT yong_hu_id, SUM(jing_yan_zhi) e, DATE_FORMAT(MAX(ji_lu_ri_qi),'%Y-%m-%d') d FROM lv_you_ji_lu GROUP BY yong_hu_id) l ON u.id = l.yong_hu_id "
                    + "LEFT JOIN (SELECT yong_hu_id, SUM(jing_yan_zhi) e, DATE_FORMAT(MAX(ji_lu_ri_qi),'%Y-%m-%d') d FROM shui_mian_ji_lu GROUP BY yong_hu_id) s ON u.id = s.yong_hu_id";
        }

        String orderBy = "recent_desc".equals(paiXu)
                ? " ORDER BY zui_jin DESC, zhu_jing_yan DESC, id ASC "
                : " ORDER BY zhu_jing_yan DESC, zui_jin DESC, id ASC ";

        List<PaiHangXiang> quanBu = new ArrayList<>();
        try (Connection conn = ShuJuKuGongJu.huoQuLianJie();
             PreparedStatement ps = conn.prepareStatement("SELECT * FROM (" + baseSql + ") r " + orderBy);
             ResultSet rs = ps.executeQuery()) {
            int paiMing = 1;
            while (rs.next()) {
                PaiHangXiang xiang = new PaiHangXiang();
                xiang.setPaiMing(paiMing++);
                xiang.setYongHuId(rs.getInt("id"));
                xiang.setNiCheng(rs.getString("ni_cheng"));
                xiang.setSuSheHao(rs.getString("su_she_hao"));
                xiang.setFuZhiBiaoWenAn(rs.getString("fu_zhi_biao"));
                xiang.setZhuJingYan(rs.getInt("zhu_jing_yan"));
                xiang.setZuiJinHuoYue(rs.getString("zui_jin"));
                quanBu.add(xiang);
            }
        }

        if (guanJianCi == null || guanJianCi.trim().isEmpty()) {
            return quanBu;
        }
        String kw = guanJianCi.trim().toLowerCase();
        List<PaiHangXiang> guoLvHou = new ArrayList<>();
        for (PaiHangXiang x : quanBu) {
            if (x.getNiCheng().toLowerCase().contains(kw) || x.getSuSheHao().toLowerCase().contains(kw)) {
                guoLvHou.add(x);
            }
        }
        return guoLvHou;
    }

    // =========================================================================
    // 六、荣誉墙（奖状相册 rong_yu_qiang）增删查与级别统计
    // =========================================================================

    public Map<String, Integer> tongJiRongYu(int yongHuId) throws SQLException {
        Map<String, Integer> jieGuo = new HashMap<>();
        String sql = "SELECT COUNT(*), "
                + "COALESCE(SUM(IF(ji_bie='省级',1,0)),0), "
                + "COALESCE(SUM(IF(ji_bie='校级',1,0)),0), "
                + "COALESCE(SUM(IF(ji_bie='院级',1,0)),0), "
                + "COALESCE(SUM(IF(ji_bie='体育赛事',1,0)),0) "
                + "FROM rong_yu_qiang WHERE yong_hu_id = ?";
        try (Connection conn = ShuJuKuGongJu.huoQuLianJie();
             PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setInt(1, yongHuId);
            try (ResultSet rs = ps.executeQuery()) {
                if (rs.next()) {
                    jieGuo.put("zongShu", rs.getInt(1));
                    jieGuo.put("shengJi", rs.getInt(2));
                    jieGuo.put("xiaoJi", rs.getInt(3));
                    jieGuo.put("yuanJi", rs.getInt(4));
                    jieGuo.put("tiYu", rs.getInt(5));
                }
            }
        }
        return jieGuo;
    }

    public List<RongYuJiLu> chaXunRongYu(int yongHuId, String guanJianCi, String jiBie, String paiXu) throws SQLException {
        StringBuilder where = new StringBuilder(" WHERE yong_hu_id = ? ");
        List<Object> params = new ArrayList<>();
        params.add(yongHuId);

        if (jiBie != null && !jiBie.isEmpty() && !"all".equals(jiBie)) {
            where.append(" AND ji_bie = ? ");
            params.add(jiBie);
        }
        if (guanJianCi != null && !guanJianCi.trim().isEmpty()) {
            where.append(" AND (ming_cheng LIKE ? OR fa_zheng_dan_wei LIKE ? OR shuo_ming LIKE ?) ");
            String kw = "%" + guanJianCi.trim() + "%";
            params.add(kw);
            params.add(kw);
            params.add(kw);
        }

        String orderBy = "date_asc".equals(paiXu)
                ? " ORDER BY huo_jiang_ri_qi ASC, id ASC "
                : "level_desc".equals(paiXu)
                ? " ORDER BY FIELD(ji_bie,'省级','校级','体育赛事','院级'), huo_jiang_ri_qi DESC, id DESC "
                : " ORDER BY huo_jiang_ri_qi DESC, id DESC ";

        List<RongYuJiLu> lieBiao = new ArrayList<>();
        String sql = "SELECT id, yong_hu_id, ming_cheng, ji_bie, DATE_FORMAT(huo_jiang_ri_qi,'%Y-%m-%d') AS ri_qi, "
                + "fa_zheng_dan_wei, tu_pian_lu_jing, shuo_ming "
                + "FROM rong_yu_qiang" + where + orderBy;
        try (Connection conn = ShuJuKuGongJu.huoQuLianJie();
             PreparedStatement ps = conn.prepareStatement(sql)) {
            tianChongCanShu(ps, params);
            try (ResultSet rs = ps.executeQuery()) {
                while (rs.next()) {
                    RongYuJiLu xiang = new RongYuJiLu();
                    xiang.setId(rs.getInt("id"));
                    xiang.setYongHuId(rs.getInt("yong_hu_id"));
                    xiang.setMingCheng(rs.getString("ming_cheng"));
                    xiang.setJiBie(rs.getString("ji_bie"));
                    xiang.setHuoJiangRiQi(rs.getString("ri_qi"));
                    xiang.setFaZhengDanWei(rs.getString("fa_zheng_dan_wei"));
                    xiang.setTuPianLuJing(rs.getString("tu_pian_lu_jing"));
                    xiang.setShuoMing(rs.getString("shuo_ming"));
                    lieBiao.add(xiang);
                }
            }
        }
        return lieBiao;
    }

    public boolean xinZengRongYu(RongYuJiLu jiLu) throws SQLException {
        String sql = "INSERT INTO rong_yu_qiang (yong_hu_id, ming_cheng, ji_bie, huo_jiang_ri_qi, fa_zheng_dan_wei, tu_pian_lu_jing, shuo_ming) "
                + "VALUES (?, ?, ?, ?, ?, ?, ?)";
        try (Connection conn = ShuJuKuGongJu.huoQuLianJie();
             PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setInt(1, jiLu.getYongHuId());
            ps.setString(2, jiLu.getMingCheng());
            ps.setString(3, jiLu.getJiBie());
            ps.setString(4, jiLu.getHuoJiangRiQi());
            ps.setString(5, jiLu.getFaZhengDanWei());
            ps.setString(6, jiLu.getTuPianLuJing());
            ps.setString(7, jiLu.getShuoMing());
            return ps.executeUpdate() > 0;
        }
    }

    public boolean xiuGaiRongYu(RongYuJiLu jiLu) throws SQLException {
        String sql = "UPDATE rong_yu_qiang SET ming_cheng=?, ji_bie=?, huo_jiang_ri_qi=?, fa_zheng_dan_wei=?, shuo_ming=? "
                + "WHERE id=? AND yong_hu_id=?";
        try (Connection conn = ShuJuKuGongJu.huoQuLianJie();
             PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setString(1, jiLu.getMingCheng());
            ps.setString(2, jiLu.getJiBie());
            ps.setString(3, jiLu.getHuoJiangRiQi());
            ps.setString(4, jiLu.getFaZhengDanWei());
            ps.setString(5, jiLu.getShuoMing());
            ps.setInt(6, jiLu.getId());
            ps.setInt(7, jiLu.getYongHuId());
            return ps.executeUpdate() > 0;
        }
    }

    public boolean shanChuRongYu(int id, int yongHuId) throws SQLException {
        return zhiXingShanChu("DELETE FROM rong_yu_qiang WHERE id=? AND yong_hu_id=?", id, yongHuId);
    }

    // ================= 内部辅助方法 =================

    private ShuiMianJiLu yingSheShuiMian(ResultSet rs) throws SQLException {
        ShuiMianJiLu item = new ShuiMianJiLu();
        item.setId(rs.getInt("id"));
        item.setYongHuId(rs.getInt("yong_hu_id"));
        item.setJiLuRiQi(rs.getString("ji_lu_ri_qi"));
        item.setRuShuiShiJian(rs.getString("ru_shui_shi_jian"));
        item.setQiChuangShiJian(rs.getString("qi_chuang_shi_jian"));
        item.setShuiMianXiaoShi(rs.getDouble("shui_mian_xiao_shi"));
        item.setZhiLiang(rs.getString("zhi_liang"));
        item.setZaoShuiDaBiao(rs.getInt("zao_shui_da_biao") == 1);
        item.setJingYanZhi(rs.getInt("jing_yan_zhi"));
        item.setBeiZhu(rs.getString("bei_zhu"));
        return item;
    }

    private boolean zhiXingShanChu(String sql, int id, int yongHuId) throws SQLException {
        try (Connection conn = ShuJuKuGongJu.huoQuLianJie();
             PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setInt(1, id);
            ps.setInt(2, yongHuId);
            return ps.executeUpdate() > 0;
        }
    }

    private int chaXunZongShu(Connection conn, String sql, List<Object> params) throws SQLException {
        try (PreparedStatement ps = conn.prepareStatement(sql)) {
            tianChongCanShu(ps, params);
            try (ResultSet rs = ps.executeQuery()) {
                return rs.next() ? rs.getInt(1) : 0;
            }
        }
    }

    private int tianChongCanShu(PreparedStatement ps, List<Object> params) throws SQLException {
        int i = 1;
        for (Object p : params) {
            ps.setObject(i++, p);
        }
        return i;
    }
}
