"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type Source = { title: string; url?: string };
type Slide = { id: string; section: string; label: string; sources?: Source[]; content: React.ReactNode };

const asset = (name: string) => `/assets/jingyitong/${name}`;
const source = {
  launch2012: "https://wjw.beijing.gov.cn/xwzx_20031/wnxw/201912/t20191214_1173903.html",
  launch114: "https://wjw.beijing.gov.cn/xwzx_20031/wnxw/201912/t20191214_1174401.html",
  medicalFund2001: "https://m.cpic.com.cn/c/2021-05-31/1813224.shtml",
  capinfo2011: "https://www.hkexnews.hk/listedco/listconews/sehk/2012/0426/ltn201204261081.pdf",
  bank2015: "https://static.cninfo.com.cn/finalpage/2015-08-26/1201495218.PDF",
  bank2016: "https://static.cninfo.com.cn/finalpage/2017-04-26/1203390254.PDF",
  bank2019: "https://static.cninfo.com.cn/finalpage/2020-04-28/1207648514.PDF",
  bank2020: "https://static.cninfo.com.cn/finalpage/2021-04-30/1209879624.PDF",
  reform2016: "https://wjw.beijing.gov.cn/xwzx_20031/wnxw/201912/t20191214_1171287.html",
  paymentDifference: "https://fgw.beijing.gov.cn/gzdt/fgzs/mtbdx/bzwlxw/201912/t20191221_1394324.htm",
  icbcChaoyang: "https://www.icbc.com.cn/page/721852288070352932.html",
  nineChannels: "https://health.people.com.cn/n1/2017/0329/c14739-29176804.html",
  nonlocal2018: "https://www.beijing.gov.cn/fuwu/bmfw/jhsyfwzdzx/jkbj/dt/201905/t20190516_1838966.html",
  pandemic: "https://paper.people.com.cn/zgcsbwap/html/2022-05/02/content_25916378.htm",
  tiantanApp: "https://wjw.beijing.gov.cn/xwzx_20031/jcdt/202005/t20200513_1896624.html",
  sharedPool: "https://wjw.beijing.gov.cn/xwzx_20031/jcdt/202012/t20201208_2159597.html",
  budget114: "https://czj.beijing.gov.cn/zwxx/czyw/201912/t20191209_971200.html",
  budget114Report: "https://news.ifeng.com/a/20160304/47683946_0.shtml",
  official2022: "https://wjw.beijing.gov.cn/xwzx_20031/wnxw/202204/t20220419_2680571.html",
  medicalAccount2022: "https://ybj.beijing.gov.cn/2020_zwfw/2020_cjwt/202208/t20220819_2796267.html",
  shanghaiAccount: "https://www.shanghai.gov.cn/nw3936/20200813/0001-3936_121.html",
  shenzhenAccount: "https://www.sz.gov.cn/zfgb/2003/gb341/content/post_4986564.html",
  xiamenCard: "https://www.nhc.gov.cn/mohwsbwstjxxzx/s10775/201801/0af4477d0acd431da12970bb07838b7a.shtml",
  offline2023: "https://www.bjmy.gov.cn/zwgk/ztbd/bmfw/bmxx/202304/t20230417_175336.html",
  platform114: "https://www.beijing.gov.cn/fuwu/bmfw/sy/jrts/202304/t20230413_3031431.html",
  zhihuContract: "https://zhuanlan.zhihu.com/p/503275891",
};

function SlideImage({ src, alt, className = "", position }: { src: string; alt: string; className?: string; position?: string }) {
  // Slides use local source images at their original aspect ratio.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} className={`slide-image ${className}`} draggable={false} style={position ? { objectPosition: position } : undefined} />;
}

function Arrow() { return <span className="arrow" aria-hidden="true">→</span>; }

const slides: Slide[] = [
  {
    id: "cover", section: "开场", label: "从一台机器开始",
    sources: [{ title: "医院现场照片：用户提供素材" }],
    content: (
      <div className="cover-slide">
        <div className="cover-copy">
          <p className="eyebrow">京医通</p>
          <h1>我为什么还能在医院<br />看到已经停运的京医通？</h1>
          <div className="cover-rule" />
          <p>从一台还在工作的旧机器，一路查到卡、系统和那笔没谈清的运营费。</p>
        </div>
        <figure className="cover-photo"><SlideImage src={asset("kiosks-current.jpg")} alt="医院内排列的京医通终端" position="55% center" /></figure>
      </div>
    ),
  },
  {
    id: "odd-machine", section: "我看到的", label: "机器还在工作",
    sources: [{ title: "医院现场照片：用户提供素材" }],
    content: (
      <div className="photo-slide">
        <SlideImage src={asset("kiosks-current.jpg")} alt="仍在医院正常使用的京医通自助终端" className="photo-fill" position="58% center" />
        <div className="photo-overlay" />
        <div className="photo-copy">
          <p className="eyebrow light">最近，我又在医院看见它</p>
          <h2>一家已经“没钱”的公司，<br />机器却还在正常工作。</h2>
          <p className="lead-light">这和我熟悉的互联网公司剧情对不上。</p>
          <div className="memory-line">
            <span><b>2020</b>办京医通卡</span><span><b>2021</b>换用社保卡</span><span><b>2022</b>听说要停</span><span><b>最近</b>机器还在</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "card-first", section: "2012", label: "京医通最早是一张卡",
    sources: [{ title: "北京市医院管理局：启动京医通", url: source.launch2012 }, { title: "排队与京医通卡照片：用户提供素材" }],
    content: (
      <div className="split-slide card-origin">
        <figure className="origin-photo"><SlideImage src={asset("hospital-queue.jpg")} alt="医院窗口前排队的患者" /></figure>
        <div className="origin-copy">
          <p className="eyebrow">先回到 2012 年</p><h2>京医通最早是一张卡。</h2>
          <p className="lead">没有北京医保卡的人，每去一家医院都可能重新建卡、排队、缴费。</p>
          <div className="journey"><span>跨院识别</span><Arrow /><span>充值</span><Arrow /><span>挂号</span><Arrow /><span>缴费</span></div>
          <div className="origin-fact"><strong>约 40%</strong><span>当时市属医院门诊患者可能受益</span></div>
        </div>
        <figure className="floating-card"><SlideImage src={asset("jingyitong-card.jpg")} alt="京医通实体卡" /></figure>
      </div>
    ),
  },
  {
    id: "money-enters", section: "卡背后的钱", label: "充值让银行进入故事",
    sources: [{ title: "北京市医院管理局：京医通充值与结算说明", url: source.launch2012 }],
    content: (
      <div className="paper-slide money-slide">
        <header className="slide-head"><p className="eyebrow">充值这一步，容易被忽略</p><h2>充值和缴费，把北京银行带进了故事。</h2></header>
        <div className="money-path">
          <div className="money-node"><span className="node-icon">人</span><b>患者</b><small>先把钱充进账户</small></div><Arrow />
          <div className="money-node bank-node"><span className="node-icon">￥</span><b>京医通账户</b><small>余额停留 · 交易经过</small></div><Arrow />
          <div className="money-node"><span className="node-icon">医</span><b>医院</b><small>挂号 · 检查 · 药品</small></div>
        </div>
        <div className="money-answer"><span>银行投入的回报</span><strong>患者账户 + 医院结算 + 后续对公业务</strong></div>
      </div>
    ),
  },
  {
    id: "bank-prehistory", section: "2001 → 2012", label: "北京银行早已在这条线上",
    sources: [{ title: "2001 年北京市医保基金银行账户通知", url: source.medicalFund2001 }, { title: "北京银行 2020 年社会责任报告", url: source.bank2020 }],
    content: (
      <div className="visual-split-slide bank-history">
        <div className="visual-copy">
          <p className="eyebrow">为什么是北京银行</p>
          <h2>它早已站在北京医疗资金的两条线上。</h2>
          <div className="visual-facts"><div><strong>2001</strong><span>开始承担医保基金结算和存储</span></div><div><strong>2400 万+</strong><span>第一代北京社保卡</span></div><div><strong>3000+</strong><span>定点医疗机构</span></div></div>
        </div>
        <figure className="visual-main"><SlideImage src={asset("beijing-medical-money-lines-handdrawn.png")} alt="北京银行连接医保个人账户与医院基金结算的两条资金线" /></figure>
      </div>
    ),
  },
  {
    id: "two-layers", section: "2012 / 2015", label: "同名的两套系统",
    sources: [{ title: "首都信息 2011 年年报", url: source.capinfo2011 }, { title: "北京银行 2015 年半年度报告", url: source.bank2015 }, { title: "京医通 App 截图：用户提供素材" }],
    content: (
      <div className="visual-split-slide layer-story">
        <div className="visual-copy">
          <p className="eyebrow">我熟悉的京医通，2015 年以后才进手机</p>
          <h2>同一个名字下面，是两套东西。</h2>
          <p className="visual-caption"><b>首都信息</b>维护卡、账户和医院接口；<b>怡合春天</b>负责微信、App、预约和线上运营。</p>
          <figure className="copy-app-shot"><SlideImage src={asset("jingyitong-app.png")} alt="京医通 App 按医院挂号页面" /></figure>
        </div>
        <figure className="visual-main"><SlideImage src={asset("jingyitong-role-layers-handdrawn.png")} alt="京医通卡与结算底座、移动服务入口的两层分工" /></figure>
      </div>
    ),
  },
  {
    id: "before-2016", section: "114 早已存在", label: "两边最初各管一段",
    sources: [{ title: "北京市统一预约挂号平台试运行", url: source.launch114 }, { title: "北京市医改问答：114 与京医通缴费区别", url: source.paymentDifference }],
    content: (
      <div className="visual-split-slide before-slide">
        <div className="visual-copy">
          <p className="eyebrow">京医通进手机以前，北京人也能提前挂号</p>
          <h2>114 先管“挂哪家”，京医通先管“到了医院怎么办”。</h2>
          <p className="visual-caption">114 从电话起家，先锁号，到院再缴费。京医通手里有账户和结算，才能提前收钱。</p>
        </div>
        <figure className="visual-main"><SlideImage src={asset("jingyitong-114-vs-card-handdrawn.png")} alt="114 与京医通卡分别处理到院前和到院后的流程" /></figure>
      </div>
    ),
  },
  {
    id: "meet-2016", section: "2016", label: "两个入口开始抢同一批号",
    sources: [{ title: "北京市医院管理局：非急诊全面预约", url: source.reform2016 }, { title: "北京银行 2016 年年报", url: source.bank2016 }, { title: "北京银行 2019 年社会责任报告", url: source.bank2019 }],
    content: (
      <div className="paper-slide meeting-slide">
        <header className="slide-head"><p className="eyebrow">2016 年，号源同时放进京医通和 114</p><h2>两个入口开始抢同一批号池。</h2></header>
        <div className="meeting-graphic">
          <div className="meeting-lane blue"><b>114</b><span>预约号源</span></div>
          <div className="meeting-lane orange"><b>京医通</b><span>预约 + 账户 + 支付</span></div>
          <div className="meeting-join"><span>同一批市属医院</span></div>
        </div>
        <div className="scale-row"><div><strong>818 万+</strong><span>2016 年累计发卡</span></div><div><strong>1690 万</strong><span>2019 年累计发卡</span></div><div><strong>近 90%</strong><span>市属医院总体预约率</span></div></div>
      </div>
    ),
  },
  {
    id: "not-exclusive", section: "这笔账开始变", label: "北京银行没有买下唯一入口",
    sources: [{ title: "工商银行：北京朝阳医院银医卡", url: source.icbcChaoyang }, { title: "2017 年朝阳医院九种预约方式", url: source.nineChannels }],
    content: (
      <div className="paper-slide exclusive-slide">
        <header className="slide-head"><p className="eyebrow">京医通免费，医院为什么还接别的入口</p><h2>北京银行出了钱，也没有买下唯一入口。</h2></header>
        <div className="exclusive-body">
          <div className="case-year"><span>2011</span><strong>工商银行已在朝阳医院上线“银医卡”</strong><p>比京医通早一年。预约、缴费、退余额，都能走工行自己的账户。</p></div>
          <div className="case-arrow" aria-hidden="true">→</div>
          <div className="case-year important"><span>2017</span><strong>朝阳医院同时提供 9 种预约方式</strong><p>京医通、114、微信、银医卡……患者方便，医院就一起接。</p></div>
        </div>
        <p className="statement">京医通抢到了一条重要的路，但从来没有垄断所有医院入口和金融业务。</p>
      </div>
    ),
  },
  {
    id: "pandemic", section: "2020", label: "核心用户突然少了",
    sources: [{ title: "2018 年京医通运行数据", url: source.nonlocal2018 }, { title: "中国城市报：疫情对京医通的影响", url: source.pandemic }],
    content: (
      <div className="pandemic-slide">
        <div className="pandemic-copy"><p className="eyebrow light">2020</p><h2>人不能随便流动，<br />京医通先少了一批核心用户。</h2><p>它最早重点服务外地来京、没有北京医保卡的人。本地参保人又主要刷社保卡。</p></div>
        <div className="pandemic-number"><span>2018 年外地患者挂号</span><strong>590.8 万次</strong><b>约占京医通总挂号量 27%</b></div>
        <div className="barrier one" /><div className="barrier two" /><div className="barrier three" />
      </div>
    ),
  },
  {
    id: "hospital-channels", section: "医院也在变化", label: "为什么医院都做自己的入口",
    sources: [{ title: "北京天坛医院 App 上线公告", url: source.tiantanApp }, { title: "天坛医院：多种渠道共享同一号池", url: source.sharedPool }],
    content: (
      <div className="visual-split-slide hospital-channel-slide">
        <div className="visual-copy">
          <p className="eyebrow">挂完号以后，事情才刚开始</p>
          <h2>医院自己的入口，离真实诊疗更近。</h2>
          <p className="visual-caption">跨院找号交给全市平台；候诊、报告、处方、复诊和配送，医院更愿意自己接回去。</p>
        </div>
        <figure className="visual-main"><SlideImage src={asset("city-platform-vs-hospital-app-handdrawn.png")} alt="全市公共入口与医院自有入口分工" /></figure>
      </div>
    ),
  },
  {
    id: "contract", section: "真正卡住的地方", label: "长期运营费一直没定",
    sources: [{ title: "北京银行 2015 年半年度报告", url: source.bank2015 }, { title: "媒体调查：京医通长期运营费争议", url: source.zhihuContract }],
    content: (
      <div className="visual-split-slide contract-slide">
        <div className="visual-copy">
          <p className="eyebrow">用户在少，入口在散，维护还在多</p>
          <h2>拖住平台的，是一笔长期运营费。</h2>
          <p className="visual-caption">系统先上线，用户先增长；价格、周期、验收和退出，全部等着后面再签。</p>
        </div>
        <figure className="visual-main"><SlideImage src={asset("jingyitong-money-flow-handdrawn.png")} alt="京医通医疗费用与项目服务费用的两条关系" /></figure>
      </div>
    ),
  },
  {
    id: "three-yuan", section: "114 的三元钱", label: "免费背后要有人付钱",
    sources: [{ title: "2016 年 114 运行补助预算报道", url: source.budget114Report }, { title: "北京市财政局：统一预约挂号平台运行预算", url: source.budget114 }],
    content: (
      <div className="paper-slide three-yuan-slide">
        <header className="slide-head"><p className="eyebrow">为什么 114 没陷入同样的争议</p><h2>“每成功预约一次，财政付 3 元。”</h2></header>
        <div className="payment-contrast">
          <section className="public-purchase"><div className="price"><strong>3</strong><span>元 / 次</span></div><div className="purchase-flow"><span>卫健部门提需求</span><Arrow /><span>财政购买</span><Arrow /><span>北京联通运营</span></div></section>
          <section className="private-arrangement"><span className="dashed-line" /><strong>京医通没有这条线</strong><p>长期运营费仍要在北京银行和怡合春天的合作框架里解决。</p></section>
        </div>
        <p className="statement">同样对患者免费，114 的需求、验收和付款方都写清了。</p>
      </div>
    ),
  },
  {
    id: "crisis-2022", section: "2022", label: "商业纠纷撞上公共服务",
    sources: [{ title: "怡合春天停运通知：用户提供素材" }, { title: "北京市卫健委回应", url: source.official2022 }],
    content: (
      <div className="paper-slide crisis-slide">
        <header className="slide-head"><p className="eyebrow">2022 年，矛盾摆到台面上</p><h2>平台不能突然停，旧账还得回合同里算。</h2></header>
        <div className="crisis-body">
          <figure className="crisis-notice"><SlideImage src={asset("crisis-notice-2022.png")} alt="怡合春天发布的京医通停运通知" /></figure>
          <div className="crisis-divider" aria-hidden="true">→</div>
          <div className="official-response"><span>北京市卫健委回应</span><strong>先保证患者可以继续预约</strong><div className="response-rule" /><strong>双方纠纷依法解决</strong><p>公共服务连续性和两家公司的旧账，被明确分开处理。</p></div>
        </div>
      </div>
    ),
  },
  {
    id: "identity-shift", section: "同一个 2022", label: "入口离开卡和存折",
    sources: [
      { title: "上海市城镇职工基本医疗保险办法", url: source.shanghaiAccount },
      { title: "深圳市城镇职工社会医疗保险办法", url: source.shenzhenAccount },
      { title: "北京市医保局：2022 年个人账户定向使用", url: source.medicalAccount2022 },
      { title: "国家卫健委：厦门电子健康卡建设", url: source.xiamenCard },
    ],
    content: (
      <div className="paper-slide identity-slide">
        <header className="slide-head"><p className="eyebrow">京医通停运的同一年</p><h2>医疗入口也在离开一家银行的存折和一张专属卡。</h2></header>
        <div className="city-comparison">
          <section className="city-case blue-case">
            <span>上海 / 深圳</span><strong>个人账户一直留在医保系统</strong>
            <div className="city-path"><b>个人账户</b><Arrow /><b>定点看病 / 买药</b></div>
            <p>通常不能当成现金取走。</p>
          </section>
          <section className="city-case beijing-case">
            <span>北京 · 2022.09</span><strong>新增资金不再进入医保存折</strong>
            <div className="city-path"><b>北京银行存折</b><Arrow /><b>医保系统记账</b></div>
            <p>此前已经进入存折的钱仍可支取。</p>
          </section>
          <section className="city-case orange-case">
            <span>厦门 · 2018</span><strong>多张卡被关联到电子健康卡</strong>
            <div className="city-path"><b>就诊卡 / 社保卡</b><Arrow /><b>手机里的统一身份</b></div>
            <p>跨院识别、预约、报告和支付开始进手机。</p>
          </section>
        </div>
        <p className="statement">账户回到医保系统，入口交给公共数字身份。银行还能做结算，但很难再天然占住患者入口。</p>
      </div>
    ),
  },
  {
    id: "migration-2023", section: "2023 → 今天", label: "挂号入口被接走",
    sources: [{ title: "2023 年京医通线上预约挂号下线公告", url: source.offline2023 }, { title: "升级后的北京 114 平台", url: source.platform114 }, { title: "京医通当前页面截图：用户提供素材" }],
    content: (
      <div className="paper-slide migration-slide">
        <header className="slide-head"><p className="eyebrow">今天再打开京医通小程序</p><h2>页面还在，挂号入口已经转走。</h2></header>
        <div className="phone-flow">
          <figure className="phone-frame"><SlideImage src={asset("jingyitong-current-system-notice.png")} alt="京医通小程序当前系统公告" /></figure>
          <div className="phone-arrow"><span>点击<br />预约挂号</span><b>→</b></div>
          <figure className="phone-frame"><SlideImage src={asset("jingyitong-current-114-entry.png")} alt="京医通当前页面将预约入口引导至 114" /></figure>
          <div className="phone-result"><b>114</b><span>全市公共入口</span><b>医院 App / 小程序</b><span>本院服务入口</span></div>
        </div>
        <p className="slide-line">京医通继续处理公告、实体卡和历史业务；一旦要挂号，用户就会被送到新的入口。</p>
      </div>
    ),
  },
  {
    id: "answer", section: "回到那台机器", label: "它为什么还在医院里",
    sources: [{ title: "医院现场照片：用户提供素材" }, { title: "2023 年京医通线上预约挂号下线公告", url: source.offline2023 }],
    content: (
      <div className="answer-slide">
        <SlideImage src={asset("kiosks-current.jpg")} alt="仍在医院工作的京医通自助终端" className="answer-photo" position="56% center" /><div className="answer-overlay" />
        <div className="answer-copy">
          <p className="eyebrow light">所以，我看到的到底是什么</p><h2>一个 App 可以在某天凌晨停掉，<br />医院系统不能一起关机。</h2>
          <div className="exit-steps"><span><b>线上挂号</b>先转到 114 和医院渠道</span><span><b>卡与账户</b>继续查询、退费和结算</span><span><b>机器与接口</b>跟着各家医院慢慢替换</span></div>
          <p className="final-line">京医通的离开花了很多年。我今天看到的，是还没走完的那一部分。</p>
        </div>
      </div>
    ),
  },
];

export default function Home() {
  const [current, setCurrent] = useState(0);
  const [showSources, setShowSources] = useState(false);
  const [showOverview, setShowOverview] = useState(false);
  const touchStart = useRef<number | null>(null);
  const goTo = useCallback((index: number) => { setCurrent(Math.max(0, Math.min(slides.length - 1, index))); setShowSources(false); }, []);
  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const previous = useCallback(() => goTo(current - 1), [current, goTo]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (["ArrowRight", "PageDown", " "].includes(event.key)) { event.preventDefault(); next(); }
      else if (["ArrowLeft", "PageUp"].includes(event.key)) { event.preventDefault(); previous(); }
      else if (event.key === "Home") goTo(0);
      else if (event.key === "End") goTo(slides.length - 1);
      else if (event.key.toLowerCase() === "o") setShowOverview((value) => !value);
      else if (event.key === "Escape") { setShowOverview(false); setShowSources(false); }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goTo, next, previous]);

  const slide = slides[current];
  const progress = useMemo(() => ((current + 1) / slides.length) * 100, [current]);
  const toggleFullscreen = async () => { if (document.fullscreenElement) await document.exitFullscreen?.(); else await document.documentElement.requestFullscreen?.(); };

  return (
    <main className="presentation-shell" onTouchStart={(event) => { touchStart.current = event.touches[0]?.clientX ?? null; }} onTouchEnd={(event) => {
      if (touchStart.current === null) return;
      const end = event.changedTouches[0]?.clientX ?? touchStart.current;
      const distance = end - touchStart.current;
      if (Math.abs(distance) > 48) {
        if (distance < 0) next();
        else previous();
      }
      touchStart.current = null;
    }}>
      <section className="slide-canvas" aria-live="polite" aria-label={`第 ${current + 1} 页：${slide.section}`}>
        <div key={`${slide.id}-${current}`} className={`slide-content slide-${slide.id}`}>{slide.content}</div>
        <div className="slide-chrome"><span>{slide.section}</span><span>{String(current + 1).padStart(2, "0")} / {slides.length}</span></div>
        {showSources && slide.sources && <aside className="source-panel" aria-label="本页资料来源"><div className="source-head"><strong>本页资料来源</strong><button type="button" onClick={() => setShowSources(false)} aria-label="关闭资料来源">×</button></div><ol>{slide.sources.map((item) => <li key={item.title}>{item.url ? <a href={item.url} target="_blank" rel="noreferrer">{item.title}</a> : item.title}</li>)}</ol></aside>}
      </section>

      <nav className="deck-controls" aria-label="演示控制">
        <button type="button" onClick={previous} disabled={current === 0} aria-label="上一页">←</button><div className="progress" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div><button type="button" onClick={next} disabled={current === slides.length - 1} aria-label="下一页">→</button>
        <button type="button" className="text-control" onClick={() => setShowOverview(true)}>总览</button>{slide.sources && <button type="button" className="text-control" onClick={() => setShowSources((value) => !value)}>来源</button>}<button type="button" className="text-control" onClick={toggleFullscreen}>全屏</button>
      </nav>

      {showOverview && <div className="overview" role="dialog" aria-modal="true" aria-label="幻灯片总览"><div className="overview-head"><div><span>SLIDE MAP</span><strong>全部 {slides.length} 页</strong></div><button type="button" onClick={() => setShowOverview(false)} aria-label="关闭总览">×</button></div><div className="overview-grid">{slides.map((item, index) => <button type="button" key={item.id} className={index === current ? "active" : ""} onClick={() => { goTo(index); setShowOverview(false); }}><span>{String(index + 1).padStart(2, "0")}</span><strong>{item.section}</strong><small>{item.label}</small></button>)}</div><p>键盘 ← → 翻页 · O 打开总览 · Esc 关闭</p></div>}
    </main>
  );
}
