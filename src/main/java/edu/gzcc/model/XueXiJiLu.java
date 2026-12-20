package edu.gzcc.model;

/**
 * 学习系统记录 JavaBean（对应 xue_xi_ji_lu 表）
 */
public class XueXiJiLu {
    private int id;
    private int yongHuId;
    private String keChengMing;
    private String fenLei;
    private int shiChang;
    private int jingYanZhi;
    private String jiLuRiQi;
    private String beiZhu;

    public int getId() { return id; }
    public void setId(int id) { this.id = id; }

    public int getYongHuId() { return yongHuId; }
    public void setYongHuId(int yongHuId) { this.yongHuId = yongHuId; }

    public String getKeChengMing() { return keChengMing; }
    public void setKeChengMing(String keChengMing) { this.keChengMing = keChengMing; }

    public String getFenLei() { return fenLei; }
    public void setFenLei(String fenLei) { this.fenLei = fenLei; }

    public int getShiChang() { return shiChang; }
    public void setShiChang(int shiChang) { this.shiChang = shiChang; }

    public int getJingYanZhi() { return jingYanZhi; }
    public void setJingYanZhi(int jingYanZhi) { this.jingYanZhi = jingYanZhi; }

    public String getJiLuRiQi() { return jiLuRiQi; }
    public void setJiLuRiQi(String jiLuRiQi) { this.jiLuRiQi = jiLuRiQi; }

    public String getBeiZhu() { return beiZhu; }
    public void setBeiZhu(String beiZhu) { this.beiZhu = beiZhu; }
}
