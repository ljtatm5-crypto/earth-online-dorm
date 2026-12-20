package edu.gzcc.util;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

/**
 * 数据库连接与业务规则工具类（地球 Online）
 * ------------------------------------------------------------
 * 数据库连接配置位置：本文件顶部常量区（课程报告运行说明直接指向此处）
 * 说明：使用本项目专属的本地课程测试数据库账号 earth_user，不包含任何个人真实密码。
 */
public class ShuJuKuGongJu {

    // ================= 一、MySQL 数据库连接配置 =================
    private static final String SHU_JU_KU_URL =
            "jdbc:mysql://127.0.0.1:3306/earth_online?useUnicode=true&characterEncoding=UTF-8&serverTimezone=Asia/Shanghai&allowPublicKeyRetrieval=true&useSSL=false";
    private static final String SHU_JU_KU_YONG_HU = "earth_user";
    private static final String SHU_JU_KU_MI_MA = "123456";

    // 静态代码块：显式加载 MySQL JDBC 驱动，保证在 Tomcat 容器下稳定识别
    static {
        try {
            Class.forName("com.mysql.cj.jdbc.Driver");
        } catch (ClassNotFoundException e) {
            throw new ExceptionInInitializerError("未找到 MySQL JDBC 驱动类 com.mysql.cj.jdbc.Driver: " + e.getMessage());
        }
    }

    /**
     * 获取一条全新的 MySQL 数据库连接（调用方务必配合 try-with-resources 自动关闭）
     */
    public static Connection huoQuLianJie() throws SQLException {
        return DriverManager.getConnection(SHU_JU_KU_URL, SHU_JU_KU_YONG_HU, SHU_JU_KU_MI_MA);
    }

    // ================= 二、密码安全哈希工具（SHA-256） =================

    /**
     * 计算明文密码的 SHA-256 十六进制摘要（避免数据库明文存密码）
     */
    public static String jiSuanSha256(String mingWen) {
        if (mingWen == null) {
            return "";
        }
        try {
            MessageDigest zhaiYao = MessageDigest.getInstance("SHA-256");
            byte[] ziJieShuZu = zhaiYao.digest(mingWen.getBytes(StandardCharsets.UTF_8));
            StringBuilder jieGuo = new StringBuilder(ziJieShuZu.length * 2);
            for (byte b : ziJieShuZu) {
                jieGuo.append(String.format("%02x", b));
            }
            return jieGuo.toString();
        } catch (NoSuchAlgorithmException e) {
            throw new RuntimeException("当前 JDK 不支持 SHA-256 算法", e);
        }
    }

    // ================= 三、地球 Online 经验值与等级称号统一计算规则 =================

    /** 每 200 经验升 1 级，起始为 Lv.1 */
    public static int jiSuanDengJi(int zongJingYan) {
        int youXiao = Math.max(0, zongJingYan);
        return (youXiao / 200) + 1;
    }

    /** 当前等级内的经验进度（0 ~ 199） */
    public static int jiSuanDangQianJiJinDu(int zongJingYan) {
        int youXiao = Math.max(0, zongJingYan);
        return youXiao % 200;
    }

    /** 当前等级进度百分比（0 ~ 100） */
    public static int jiSuanJinDuBaiFenBi(int zongJingYan) {
        return (int) Math.round(jiSuanDangQianJiJinDu(zongJingYan) * 100.0 / 200.0);
    }

    /** 根据等级返回宿主专属称号 */
    public static String huoQuChengHao(int dengJi) {
        if (dengJi >= 6) return "星辰领航员";
        if (dengJi == 5) return "地球漫游者";
        if (dengJi == 4) return "全能生活家";
        if (dengJi == 3) return "自律践行者";
        if (dengJi == 2) return "晨曦探索者";
        return "宿舍新手村";
    }

    /** 学习系统经验公式：每 2 分钟约 +1 经验 */
    public static int jiSuanXueXiJingYan(int shiChangFenZhong) {
        return (int) Math.round(Math.max(0, shiChangFenZhong) * 0.5);
    }

    /** 运动系统经验公式：每分钟 +1 经验 */
    public static int jiSuanYunDongJingYan(int shiChangFenZhong) {
        return Math.max(0, shiChangFenZhong);
    }

    /** 运动系统热量估算：约 8.6 kcal / 分钟 */
    public static int jiSuanYunDongReLiang(int shiChangFenZhong) {
        return (int) Math.round(Math.max(0, shiChangFenZhong) * 8.6);
    }

    /** 旅游系统经验公式：已完成足迹 +80 经验，计划中 0 经验 */
    public static int jiSuanLvYouJingYan(String zhuangTai) {
        return "done".equals(zhuangTai) ? 80 : 0;
    }

    /**
     * 睡眠时长与精力经验计算结果封装
     */
    public static class ShuiMianJiSuanJieGuo {
        public final boolean heFa;
        public final double xiaoShi;
        public final int jingYan;
        public final boolean zaoShuiDaBiao;
        public final String cuoWuTiShi;

        public ShuiMianJiSuanJieGuo(boolean heFa, double xiaoShi, int jingYan, boolean zaoShuiDaBiao, String cuoWuTiShi) {
            this.heFa = heFa;
            this.xiaoShi = xiaoShi;
            this.jingYan = jingYan;
            this.zaoShuiDaBiao = zaoShuiDaBiao;
            this.cuoWuTiShi = cuoWuTiShi;
        }
    }

    /**
     * 根据入睡时间与起床时间计算跨午夜睡眠小时数、早睡达标与精力经验值
     * 规则：基础 +15；睡足 7~9h 额外 +15（>=6h 额外 +8）；20:00~23:59 早睡额外 +10；深睡优质 +5（单日上限 45）
     */
    public static ShuiMianJiSuanJieGuo jiSuanShuiMian(String ruShui, String qiChuang, String zhiLiang) {
        if (ruShui == null || qiChuang == null || !ruShui.contains(":") || !qiChuang.contains(":")) {
            return new ShuiMianJiSuanJieGuo(false, 0, 0, false, "请输入有效的入睡和起床时间");
        }
        try {
            String[] ru = ruShui.split(":");
            String[] qi = qiChuang.split(":");
            int ruShi = Integer.parseInt(ru[0].trim());
            int ruFen = Integer.parseInt(ru[1].trim());
            int qiShi = Integer.parseInt(qi[0].trim());
            int qiFen = Integer.parseInt(qi[1].trim());

            int kaiShiFen = ruShi * 60 + ruFen;
            int jieShuFen = qiShi * 60 + qiFen;
            if (kaiShiFen == jieShuFen) {
                return new ShuiMianJiSuanJieGuo(false, 0, 0, false, "入睡时间与起床时间不能完全相同");
            }
            int zongFen = jieShuFen - kaiShiFen;
            if (zongFen < 0) {
                zongFen += 24 * 60;
            }
            double xiaoShi = Math.round((zongFen / 60.0) * 10.0) / 10.0;
            if (xiaoShi < 1.0 || xiaoShi > 18.0) {
                return new ShuiMianJiSuanJieGuo(false, xiaoShi, 0, false, "单次睡眠时长需在 1 ~ 18 小时之间");
            }

            int jingYan = 15;
            if (xiaoShi >= 7.0 && xiaoShi <= 9.0) {
                jingYan += 15;
            } else if (xiaoShi >= 6.0) {
                jingYan += 8;
            }
            boolean shiZaoShui = (ruShi >= 20 && ruShi <= 23);
            if (shiZaoShui) {
                jingYan += 10;
            }
            if ("深睡优质".equals(zhiLiang)) {
                jingYan += 5;
            }
            jingYan = Math.min(45, jingYan);
            boolean zaoShuiDaBiao = shiZaoShui && xiaoShi >= 7.0;
            return new ShuiMianJiSuanJieGuo(true, xiaoShi, jingYan, zaoShuiDaBiao, "");
        } catch (NumberFormatException e) {
            return new ShuiMianJiSuanJieGuo(false, 0, 0, false, "时间格式不正确");
        }
    }

    /**
     * 安全解析整数，解析失败返回默认值
     */
    public static int jieXiZhengShu(String wenBen, int moRenZhi) {
        if (wenBen == null || wenBen.trim().isEmpty()) {
            return moRenZhi;
        }
        try {
            return Integer.parseInt(wenBen.trim());
        } catch (NumberFormatException e) {
            return moRenZhi;
        }
    }
}
