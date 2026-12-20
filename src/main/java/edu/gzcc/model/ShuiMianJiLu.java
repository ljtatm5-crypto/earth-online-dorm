package edu.gzcc.model;

/**
 * 睡眠管理系统记录 JavaBean（对应 shui_mian_ji_lu 表）
 */
public class ShuiMianJiLu {
    private int id;
    private int yongHuId;
    private String jiLuRiQi;
    private String ruShuiShiJian;
    private String qiChuangShiJian;
    private double shuiMianXiaoShi;
    private String zhiLiang;
    private boolean zaoShuiDaBiao;
    private int jingYanZhi;
    private String beiZhu;

    public int getId() { return id; }
    public void setId(int id) { this.id = id; }

    public int getYongHuId() { return yongHuId; }
    public void setYongHuId(int yongHuId) { this.yongHuId = yongHuId; }

    public String getJiLuRiQi() { return jiLuRiQi; }
    public void setJiLuRiQi(String jiLuRiQi) { this.jiLuRiQi = jiLuRiQi; }

    public String getRuShuiShiJian() { return ruShuiShiJian; }
    public void setRuShuiShiJian(String ruShuiShiJian) { this.ruShuiShiJian = ruShuiShiJian; }

    public String getQiChuangShiJian() { return qiChuangShiJian; }
    public void setQiChuangShiJian(String qiChuangShiJian) { this.qiChuangShiJian = qiChuangShiJian; }

    public double getShuiMianXiaoShi() { return shuiMianXiaoShi; }
    public void setShuiMianXiaoShi(double shuiMianXiaoShi) { this.shuiMianXiaoShi = shuiMianXiaoShi; }

    /** 柱状图高度像素（最多 100px，按 10 小时满高换算，供近 7 天趋势图渲染） */
    public int getZhuZhuangGaoDu() {
        return Math.min(96, Math.max(14, (int) Math.round(shuiMianXiaoShi * 10.0)));
    }

    /** 简短日期（MM-dd）用于柱状图横轴标签 */
    public String getDuanRiQi() {
        if (jiLuRiQi != null && jiLuRiQi.length() >= 10) {
            return jiLuRiQi.substring(5, 10);
        }
        return jiLuRiQi == null ? "" : jiLuRiQi;
    }

    public String getZhiLiang() { return zhiLiang; }
    public void setZhiLiang(String zhiLiang) { this.zhiLiang = zhiLiang; }

    public boolean isZaoShuiDaBiao() { return zaoShuiDaBiao; }
    public void setZaoShuiDaBiao(boolean zaoShuiDaBiao) { this.zaoShuiDaBiao = zaoShuiDaBiao; }

    public int getJingYanZhi() { return jingYanZhi; }
    public void setJingYanZhi(int jingYanZhi) { this.jingYanZhi = jingYanZhi; }

    public String getBeiZhu() { return beiZhu; }
    public void setBeiZhu(String beiZhu) { this.beiZhu = beiZhu; }
}
