package edu.gzcc.model;

/**
 * 旅游系统记录 JavaBean（对应 lv_you_ji_lu 表）
 */
public class LvYouJiLu {
    private int id;
    private int yongHuId;
    private String muDiDi;
    private String zhuangTai;
    private String jiLuRiQi;
    private double feiYong;
    private int jingYanZhi;
    private String beiZhu;

    public int getId() { return id; }
    public void setId(int id) { this.id = id; }

    public int getYongHuId() { return yongHuId; }
    public void setYongHuId(int yongHuId) { this.yongHuId = yongHuId; }

    public String getMuDiDi() { return muDiDi; }
    public void setMuDiDi(String muDiDi) { this.muDiDi = muDiDi; }

    public String getZhuangTai() { return zhuangTai; }
    public void setZhuangTai(String zhuangTai) { this.zhuangTai = zhuangTai; }

    public String getZhuangTaiWenAn() {
        return "done".equals(zhuangTai) ? "已完成足迹" : "计划中旅程";
    }

    public String getJiLuRiQi() { return jiLuRiQi; }
    public void setJiLuRiQi(String jiLuRiQi) { this.jiLuRiQi = jiLuRiQi; }

    public double getFeiYong() { return feiYong; }
    public void setFeiYong(double feiYong) { this.feiYong = feiYong; }

    public int getJingYanZhi() { return jingYanZhi; }
    public void setJingYanZhi(int jingYanZhi) { this.jingYanZhi = jingYanZhi; }

    public String getBeiZhu() { return beiZhu; }
    public void setBeiZhu(String beiZhu) { this.beiZhu = beiZhu; }
}
