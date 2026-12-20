package edu.gzcc.model;

import edu.gzcc.util.ShuJuKuGongJu;

/**
 * 宿主用户 JavaBean（对应 yong_hu 表，并封装实时计算出的成长与雷达图属性供 JSP EL 读取）
 */
public class YongHu {

    // 数据库持久化字段
    private int id;
    private String yongHuMing;
    private String miMaHaXi;
    private String niCheng;
    private String suSheHao;
    private String muBiaoBang;
    private String xuanYan;
    private String jueSe;

    // 实时聚合的成长统计字段（来自四大业务表 SQL 汇总）
    private int xueXiJingYan;
    private int yunDongJingYan;
    private int lvYouJingYan;
    private int shuiMianJingYan;
    private int xueXiCiShu;
    private int yunDongFenZhong;
    private int lvYouWanChengShu;
    private int zaoShuiTianShu;

    public int getId() { return id; }
    public void setId(int id) { this.id = id; }

    public String getYongHuMing() { return yongHuMing; }
    public void setYongHuMing(String yongHuMing) { this.yongHuMing = yongHuMing; }

    public String getMiMaHaXi() { return miMaHaXi; }
    public void setMiMaHaXi(String miMaHaXi) { this.miMaHaXi = miMaHaXi; }

    public String getNiCheng() { return niCheng; }
    public void setNiCheng(String niCheng) { this.niCheng = niCheng; }

    public String getSuSheHao() { return suSheHao; }
    public void setSuSheHao(String suSheHao) { this.suSheHao = suSheHao; }

    public String getMuBiaoBang() { return muBiaoBang; }
    public void setMuBiaoBang(String muBiaoBang) { this.muBiaoBang = muBiaoBang; }

    public String getXuanYan() { return xuanYan; }
    public void setXuanYan(String xuanYan) { this.xuanYan = xuanYan; }

    public String getJueSe() { return jueSe; }
    public void setJueSe(String jueSe) { this.jueSe = jueSe; }

    public int getXueXiJingYan() { return xueXiJingYan; }
    public void setXueXiJingYan(int xueXiJingYan) { this.xueXiJingYan = xueXiJingYan; }

    public int getYunDongJingYan() { return yunDongJingYan; }
    public void setYunDongJingYan(int yunDongJingYan) { this.yunDongJingYan = yunDongJingYan; }

    public int getLvYouJingYan() { return lvYouJingYan; }
    public void setLvYouJingYan(int lvYouJingYan) { this.lvYouJingYan = lvYouJingYan; }

    public int getShuiMianJingYan() { return shuiMianJingYan; }
    public void setShuiMianJingYan(int shuiMianJingYan) { this.shuiMianJingYan = shuiMianJingYan; }

    public int getXueXiCiShu() { return xueXiCiShu; }
    public void setXueXiCiShu(int xueXiCiShu) { this.xueXiCiShu = xueXiCiShu; }

    public int getYunDongFenZhong() { return yunDongFenZhong; }
    public void setYunDongFenZhong(int yunDongFenZhong) { this.yunDongFenZhong = yunDongFenZhong; }

    public int getLvYouWanChengShu() { return lvYouWanChengShu; }
    public void setLvYouWanChengShu(int lvYouWanChengShu) { this.lvYouWanChengShu = lvYouWanChengShu; }

    public int getZaoShuiTianShu() { return zaoShuiTianShu; }
    public void setZaoShuiTianShu(int zaoShuiTianShu) { this.zaoShuiTianShu = zaoShuiTianShu; }

    // ================= 衍生 EL 便捷只读属性（JSP 直接 ${yongHu.zongJingYan} 读取） =================

    /** 累计总经验值 = 学识 + 体能 + 探索 + 精力 */
    public int getZongJingYan() {
        return xueXiJingYan + yunDongJingYan + lvYouJingYan + shuiMianJingYan;
    }

    /** 当前等级（每 200 经验升 1 级） */
    public int getDengJi() {
        return ShuJuKuGongJu.jiSuanDengJi(getZongJingYan());
    }

    /** 当前等级已积累经验（0~199） */
    public int getDangQianJiJinDu() {
        return ShuJuKuGongJu.jiSuanDangQianJiJinDu(getZongJingYan());
    }

    /** 当前等级进度百分比（0~100） */
    public int getJinDuBaiFenBi() {
        return ShuJuKuGongJu.jiSuanJinDuBaiFenBi(getZongJingYan());
    }

    /** 宿主专属称号 */
    public String getChengHao() {
        return ShuJuKuGongJu.huoQuChengHao(getDengJi());
    }

    /** 四维能力条各自占比百分比（以最大值或 200 为基准，至少给 4% 便于视觉识别） */
    private int jiSuanWeiDuBiLi(int zhi) {
        if (zhi <= 0) return 0;
        int jiZhun = Math.max(200, Math.max(Math.max(xueXiJingYan, yunDongJingYan), Math.max(lvYouJingYan, shuiMianJingYan)));
        return Math.min(100, Math.max(6, (int) Math.round(zhi * 100.0 / jiZhun)));
    }

    public int getXueXiBiLi() { return jiSuanWeiDuBiLi(xueXiJingYan); }
    public int getYunDongBiLi() { return jiSuanWeiDuBiLi(yunDongJingYan); }
    public int getLvYouBiLi() { return jiSuanWeiDuBiLi(lvYouJingYan); }
    public int getShuiMianBiLi() { return jiSuanWeiDuBiLi(shuiMianJingYan); }

    /**
     * 计算四维能力 SVG 雷达图多边形坐标 points（中心 90,90，最大半径 66）
     * 上：学识 | 右：体能 | 下：探索 | 左：精力
     */
    public String getLeiDaZuoBiao() {
        int jiZhun = Math.max(200, Math.max(Math.max(xueXiJingYan, yunDongJingYan), Math.max(lvYouJingYan, shuiMianJingYan)));
        double rShang = xueXiJingYan <= 0 ? 8 : Math.max(12, Math.min(66, xueXiJingYan * 66.0 / jiZhun));
        double rYou = yunDongJingYan <= 0 ? 8 : Math.max(12, Math.min(66, yunDongJingYan * 66.0 / jiZhun));
        double rXia = lvYouJingYan <= 0 ? 8 : Math.max(12, Math.min(66, lvYouJingYan * 66.0 / jiZhun));
        double rZuo = shuiMianJingYan <= 0 ? 8 : Math.max(12, Math.min(66, shuiMianJingYan * 66.0 / jiZhun));
        return String.format("90,%.1f %.1f,90 90,%.1f %.1f,90",
                90.0 - rShang, 90.0 + rYou, 90.0 + rXia, 90.0 - rZuo);
    }

    // ================= 6 枚成就徽章实时解锁状态与进度百分比 =================

    public boolean isHuiZhangChuRu() { return getZongJingYan() > 0; }
    public int getJinDuChuRu() { return isHuiZhangChuRu() ? 100 : 0; }

    public boolean isHuiZhangXueBa() { return xueXiCiShu >= 5; }
    public int getJinDuXueBa() { return Math.min(100, (int) Math.round(xueXiCiShu * 100.0 / 5.0)); }

    public boolean isHuiZhangZiYou() { return yunDongFenZhong >= 300; }
    public int getJinDuZiYou() { return Math.min(100, (int) Math.round(yunDongFenZhong * 100.0 / 300.0)); }

    public boolean isHuiZhangLvXing() { return lvYouWanChengShu >= 3; }
    public int getJinDuLvXing() { return Math.min(100, (int) Math.round(lvYouWanChengShu * 100.0 / 3.0)); }

    public boolean isHuiZhangShuiShen() { return zaoShuiTianShu >= 7; }
    public int getJinDuShuiShen() { return Math.min(100, (int) Math.round(zaoShuiTianShu * 100.0 / 7.0)); }

    public boolean isHuiZhangQuanNeng() { return getZongJingYan() >= 1000; }
    public int getJinDuQuanNeng() { return Math.min(100, (int) Math.round(getZongJingYan() * 100.0 / 1000.0)); }
}
