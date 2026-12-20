package edu.gzcc.model;

/**
 * 运动系统记录 JavaBean（对应 yun_dong_ji_lu 表）
 */
public class YunDongJiLu {
    private int id;
    private int yongHuId;
    private String xiangMu;
    private int shiChang;
    private int reLiang;
    private int jingYanZhi;
    private String jiLuRiQi;
    private String beiZhu;

    public int getId() { return id; }
    public void setId(int id) { this.id = id; }

    public int getYongHuId() { return yongHuId; }
    public void setYongHuId(int yongHuId) { this.yongHuId = yongHuId; }

    public String getXiangMu() { return xiangMu; }
    public void setXiangMu(String xiangMu) { this.xiangMu = xiangMu; }

    public int getShiChang() { return shiChang; }
    public void setShiChang(int shiChang) { this.shiChang = shiChang; }

    public int getReLiang() { return reLiang; }
    public void setReLiang(int reLiang) { this.reLiang = reLiang; }

    public int getJingYanZhi() { return jingYanZhi; }
    public void setJingYanZhi(int jingYanZhi) { this.jingYanZhi = jingYanZhi; }

    public String getJiLuRiQi() { return jiLuRiQi; }
    public void setJiLuRiQi(String jiLuRiQi) { this.jiLuRiQi = jiLuRiQi; }

    public String getBeiZhu() { return beiZhu; }
    public void setBeiZhu(String beiZhu) { this.beiZhu = beiZhu; }
}
