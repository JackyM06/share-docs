"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type Source = { title: string; url?: string };
type Slide = { id: string; section: string; label: string; sources?: Source[]; content: React.ReactNode };

const asset = (name: string) => `./assets/jingyitong/${name}`;
const source = {
  launch2012: "https://wjw.beijing.gov.cn/xwzx_20031/wnxw/201912/t20191214_1173903.html",
  launch114: "https://wjw.beijing.gov.cn/xwzx_20031/wnxw/201912/t20191214_1174401.html",
  medicalFund2001: "https://m.cpic.com.cn/c/2021-05-31/1813224.shtml",
  capinfo2011: "https://www.hkexnews.hk/listedco/listconews/sehk/2012/0426/ltn201204261081.pdf",
  capinfo2018: "https://www1.hkexnews.hk/listedco/listconews/sehk/2019/0429/ltn20190429515_c.pdf",
  bank2015: "https://static.cninfo.com.cn/finalpage/2015-08-26/1201495218.PDF",
  bank2016: "https://static.cninfo.com.cn/finalpage/2017-04-26/1203390254.PDF",
  bank2019: "https://static.cninfo.com.cn/finalpage/2020-04-28/1207648514.PDF",
  bank2020: "https://static.cninfo.com.cn/finalpage/2021-04-30/1209879624.PDF",
  reform2016: "https://wjw.beijing.gov.cn/xwzx_20031/wnxw/201912/t20191214_1171287.html",
  paymentDifference: "https://fgw.beijing.gov.cn/gzdt/fgzs/mtbdx/bzwlxw/201912/t20191221_1394324.htm",
  icbcChaoyang: "https://www.icbc.com.cn/page/721852288070352932.html",
  nineChannels: "https://health.people.com.cn/n1/2017/0329/c14739-29176804.html",
  tiantanApp: "https://wjw.beijing.gov.cn/xwzx_20031/jcdt/202005/t20200513_1896624.html",
  sharedPool: "https://wjw.beijing.gov.cn/xwzx_20031/jcdt/202012/t20201208_2159597.html",
  budget114: "https://czj.beijing.gov.cn/zwxx/czyw/201912/t20191209_971200.html",
  budget114Report: "https://news.ifeng.com/a/20160304/47683946_0.shtml",
  official2022: "https://wjw.beijing.gov.cn/xwzx_20031/wnxw/202204/t20220419_2680571.html",
  offline2023: "https://www.bjmy.gov.cn/zwgk/ztbd/bmfw/bmxx/202304/t20230417_175336.html",
  platform114: "https://www.beijing.gov.cn/fuwu/bmfw/sy/jrts/202304/t20230413_3031431.html",
  zhihuContract: "https://zhuanlan.zhihu.com/p/503275891",
  baobian2022: "https://finance.sina.cn/2022-04-20/detail-imcwipii5334085.d.html",
  jiemian2022: "https://www.jiemian.com/article/7353343.html",
  nbd2022: "https://www.nbd.com.cn/rss/toutiao/articles/2228631.html",
  stcn2022: "https://stcn.com/article/detail/565998.html",
  healthcare2022: "https://zhuanlan.zhihu.com/p/502331224",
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
    id: "audience-scale", section: "先补一个尺度", label: "它曾经有多大",
    sources: [
      { title: "豹变：京医通停运风波背后的商业困局", url: source.baobian2022 },
      { title: "北京市医院管理局：京医通最初服务对象", url: source.launch2012 },
      { title: "京医通卡、终端与线上页面：用户提供素材" },
    ],
    content: (
      <div className="scale-intro-slide">
        <div className="scale-intro-copy">
          <p className="eyebrow">如果你没用过京医通</p>
          <h2>它曾经是覆盖数千万患者的跨院入口。</h2>
          <div className="scale-intro-number"><strong>5500 万+</strong><span>媒体报道的累计用户口径</span></div>
          <p>累计用户不等于活跃用户。这个数字只说明一件事：它早已超过一家医院自己的小程序。</p>
        </div>
        <div className="scale-intro-forms" aria-label="京医通的三种形态">
          <figure><div><SlideImage src={asset("jingyitong-card.jpg")} alt="京医通实体卡" /></div><figcaption><b>一张卡</b><span>多家医院识别同一个人</span></figcaption></figure>
          <figure><div><SlideImage src={asset("kiosks-current.jpg")} alt="医院里的京医通自助终端" position="55% center" /></div><figcaption><b>一批机器</b><span>挂号、缴费、查询和打印</span></figcaption></figure>
          <figure><div><SlideImage src={asset("jingyitong-app.png")} alt="京医通线上预约页面" /></div><figcaption><b>一个线上入口</b><span>后来进入微信和手机</span></figcaption></figure>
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
          <h2>2001 年起，它就站在北京医疗资金的两条线上。</h2>
          <div className="visual-facts bank-scale-facts"><div><strong>2400 万+</strong><span>第一代北京社保卡</span></div><div><strong>3000+</strong><span>定点医疗机构</span></div></div>
        </div>
        <figure className="visual-main"><SlideImage src={asset("beijing-medical-money-lines-handdrawn.png")} alt="北京银行连接医保个人账户与医院基金结算的两条资金线" /></figure>
      </div>
    ),
  },
  {
    id: "two-layers", section: "2015", label: "马骏第一次出场",
    sources: [{ title: "首都信息 2011 年年报", url: source.capinfo2011 }, { title: "北京银行 2015 年半年度报告", url: source.bank2015 }, { title: "豹变：马骏与京医通线上平台", url: source.baobian2022 }, { title: "京医通公众号认证页面：用户提供素材" }],
    content: (
      <div className="visual-split-slide layer-story">
        <div className="visual-copy">
          <p className="eyebrow">2015 年，一名移动支付从业者进入故事</p>
          <h2>马骏把京医通搬进了手机。</h2>
          <p className="visual-caption">她把微信需要的医院支付场景，和北京银行需要的线上入口接到一起。<b>怡合春天</b>负责线上；<b>首都信息</b>继续维护卡、账户与医院接口。</p>
          <p className="majun-hook">先记住这个名字。七年后，停运通知来自她执掌的公司。</p>
        </div>
        <div className="layer-visual">
          <figure className="visual-main"><SlideImage src={asset("jingyitong-role-layers-handdrawn.png")} alt="京医通卡与结算底座、移动服务入口的两层分工" /></figure>
          <figure className="layer-account-shot"><SlideImage src={asset("jingyitong-official-account.png")} alt="京医通公众号认证主体为北京市医院管理局" /><figcaption><span>公众号认证</span><b>北京市医院管理局</b><i>线上运营：怡合春天</i></figcaption></figure>
        </div>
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
    id: "meet-2016", section: "2016 → 2018", label: "京医通为什么后来居上",
    sources: [{ title: "北京市医院管理局：非急诊全面预约", url: source.reform2016 }, { title: "健康界：京医通与 114 的号源及功能对比", url: source.healthcare2022 }, { title: "北京银行 2016 年年报", url: source.bank2016 }, { title: "北京银行 2019 年社会责任报告", url: source.bank2019 }],
    content: (
      <div className="paper-slide overtake-slide">
        <header className="slide-head"><p className="eyebrow">2016 以后，两个入口开始抢同一批患者</p><h2>京医通后来居上，因为它不只“帮你锁一个号”。</h2></header>
        <div className="overtake-body">
          <figure className="overtake-comparison"><SlideImage src={asset("jingyitong-vs-114-healthcare-2022.jpg")} alt="健康界对比同一医院同一科室在京医通和 114 展示的号源" /><figcaption>健康界 2022 年同院同科实测：左为京医通，右为 114 网页端</figcaption></figure>
          <div className="overtake-reasons">
            <section><span>01 · 号源体验</span><strong>当天号、更多门诊类型</strong><p>报道实测中，京医通有号而 114 网页端无号；业内人士推测，京医通更接近院端号源池。</p></section>
            <section><span>02 · 服务闭环</span><strong>预约以后，还能缴费、退号和查询</strong><p>它把微信入口、患者账户、支付和医院接口接到一起，减少了到院后的断点。</p></section>
            <section><span>03 · 政策窗口</span><strong>全面预约与打击号贩子同时发生</strong><p>2016 年医院扩大预约服务，实名与移动入口正好承接了患者对透明号源的需求。</p></section>
          </div>
        </div>
        <div className="overtake-proof"><div><strong>85.3%</strong><span>2018 年，普通患者通过京医通自助机和微信挂号的占比</span></div><p><b>114 覆盖医院更多</b>；<b>京医通在市属医院做得更深</b>，才逐渐成为更大的流量入口。</p></div>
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
    id: "hospital-channels", section: "医院也在变化", label: "为什么医院都做自己的入口",
    sources: [{ title: "北京天坛医院 App 上线公告", url: source.tiantanApp }, { title: "天坛医院：多种渠道共享同一号池", url: source.sharedPool }],
    content: (
      <div className="visual-split-slide hospital-channel-slide">
        <div className="visual-copy">
          <p className="eyebrow">挂完号以后，事情才刚开始</p>
          <h2>医院自己的入口，离真实诊疗更近。</h2>
          <p className="visual-caption">跨院找号交给全市平台。</p>
        </div>
        <div className="channel-visual">
          <figure className="visual-main"><SlideImage src={asset("city-platform-vs-hospital-app-handdrawn.png")} alt="全市公共入口与医院自有入口分工" /></figure>
          <ol className="channel-list" aria-label="医院自有入口承接的服务"><li><b>候</b><span>候诊</span></li><li><b>报</b><span>报告</span></li><li><b>方</b><span>处方</span></li><li><b>复</b><span>复诊</span></li><li><b>送</b><span>配送</span></li></ol>
        </div>
      </div>
    ),
  },
  {
    id: "contract", section: "北京银行重新算账", label: "这笔买卖越来越不值当",
    sources: [
      { title: "北京市医院管理局：北京银行委托首都信息建设底座", url: source.launch2012 },
      { title: "首都信息 2018 年年报：京医通 7×24 小时运维", url: source.capinfo2018 },
      { title: "北京银行 2015 年半年度报告", url: source.bank2015 },
      { title: "媒体调查：京医通长期运营费争议", url: source.zhihuContract },
    ],
    content: (
      <div className="visual-split-slide contract-slide">
        <div className="visual-copy">
          <p className="eyebrow">收益在变少，底座还得继续养</p>
          <h2>北京银行<br />越算越觉得不值当。</h2>
          <p className="visual-caption">早期投入能换回账户、结算和医院关系；后来支付入口和号源被分走，医院自有渠道又承接了更多服务。<b>首都信息的底座</b>、旧卡结算和线上服务仍要继续花钱。</p>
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
          <section className="private-arrangement"><strong>京医通缺的是一条清楚的付款链</strong><div className="missing-flow"><span>需求方？</span><Arrow /><span>采购方？</span><Arrow /><span>运营方？</span></div><p>长期运营费仍要在北京银行和怡合春天的合作框架里解决。</p></section>
        </div>
        <p className="statement">同样对患者免费，114 的需求、验收和付款方都写清了。</p>
      </div>
    ),
  },
  {
    id: "state-capital-detour", section: "为什么复制不了 114", label: "国资入股补不上三道缺口",
    sources: [
      { title: "健康界：产权、购买服务与商业模式三项障碍", url: source.healthcare2022 },
      { title: "每日经济新闻：裁判文书中的经营资金与控制权争议", url: source.nbd2022 },
      { title: "界面新闻：中青中联入股、资金安排与退出", url: source.jiemian2022 },
      { title: "证券时报：中青中联撤资与法定代表人变更", url: source.stcn2022 },
      { title: "豹变：引入国资方案与马骏取回股份的媒体披露", url: source.baobian2022 },
      { title: "媒体调查：北京银行并购贷款与运营费解决设想", url: source.zhihuContract },
    ],
    content: (
      <div className="paper-slide policy-gap-slide">
        <header className="slide-head"><p className="eyebrow">114 每单 3 元，京医通为什么复制不了</p><h2>引入国资背景控股股东，也补不上这三道缺口。</h2></header>
        <div className="policy-gaps">
          <section className="policy-gap-card ownership-gap"><span>01 · 产权边界</span><strong>系统和数据到底属于谁？</strong><p>公众号认证在医管局，线上运营在怡合春天；医疗数据不能自由转作商业用途。</p></section>
          <section className="policy-gap-card contract-gap"><span>02 · 购买合同</span><strong>谁买、买什么、按什么价格？</strong><p>长期服务的价格、数量、验收、结算和退出责任没有形成清楚的购买关系。</p></section>
          <section className="policy-gap-card model-gap"><span>03 · 商业模式</span><strong>用户免费，其他收入也没有长出来</strong><p>挂号不能向患者收费，卡与支付的价值又在下降，平台缺少稳定的自我造血能力。</p></section>
        </div>
        <div className="policy-capital-strip"><div><span>2017 · “曲线救国”</span><strong>引入中青中联</strong></div><div className="policy-capital-flow"><b>1.02 亿增资</b><Arrow /><b>67.1% 控股权</b><Arrow /><b>经营资金争议</b></div><p>马骏一方称 5480 万元到账、5520 万元未付；2021 年中青中联退出。媒体称马骏随后自筹 1.02 亿元取回股份。</p></div>
        <p className="policy-evidence-note">国资身份能帮助协调融资，补不上产权、采购和收入三道缺口。</p>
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
    id: "migration-2023", section: "2023 → 今天", label: "挂号入口被接走",
    sources: [{ title: "京医通 2023 年 4 月 15 日下线公告：用户提供素材" }, { title: "2023 年京医通线上预约挂号下线说明", url: source.offline2023 }, { title: "升级后的北京 114 平台", url: source.platform114 }, { title: "京医通当前页面截图：用户提供素材" }],
    content: (
      <div className="paper-slide migration-slide">
        <header className="slide-head"><p className="eyebrow">2023.04.15 公告 → 04.24 执行</p><h2>下线的是预约挂号，入口交给 114 和医院。</h2></header>
        <div className="phone-flow">
          <figure className="phone-frame offline-announcement"><SlideImage src={asset("jingyitong-offline-announcement-2023.png")} alt="京医通公告自 2023 年 4 月 24 日零时下线预约挂号服务" /></figure>
          <div className="phone-arrow"><span>4 月 24 日<br />00:00</span><b>→</b></div>
          <figure className="phone-frame"><SlideImage src={asset("jingyitong-current-114-entry.png")} alt="京医通当前页面将预约入口引导至 114" /></figure>
          <div className="phone-result"><b>114</b><span>全市公共入口</span><b>医院 App / 小程序</b><span>本院服务入口</span></div>
        </div>
        <p className="slide-line">线上预约在一个明确时点停止；实体卡、院内终端和历史结算没有在同一天消失。</p>
      </div>
    ),
  },
  {
    id: "answer", section: "回到开场", label: "下线公告只关了一层",
    sources: [{ title: "医院现场照片：用户提供素材" }, { title: "2023 年京医通线上预约挂号下线公告", url: source.offline2023 }],
    content: (
      <div className="answer-slide">
        <SlideImage src={asset("kiosks-current.jpg")} alt="仍在医院工作的京医通自助终端" className="answer-photo" position="56% center" /><div className="answer-overlay" />
        <div className="answer-copy">
          <p className="eyebrow light">回到开场的那台机器</p><h2>下线公告关掉了线上预约，<br />没有关掉医院里的这一层。</h2>
          <ol className="exit-timeline">
            <li className="exit-done"><span className="exit-status">线上层 · 2015</span><b>预约挂号</b><p>2023 年转到 114 和医院渠道</p></li>
            <li className="exit-progress"><span className="exit-status">账户层 · 2012</span><b>卡与历史余额</b><p>仍要查询、退费和结算</p></li>
            <li className="exit-pending"><span className="exit-status">院内层 · 逐院部署</span><b>机器与医院接口</b><p>跟着各家医院的计划更换</p></li>
          </ol>
          <p className="final-line">同一个“京医通”，线上入口和院内基础设施走的是两条退出时间线。</p>
        </div>
      </div>
    ),
  },
  {
    id: "majun-epilogue", section: "人物余篇", label: "马骏的故事还没有讲完",
    sources: [
      { title: "豹变：京医通停运风波背后的商业困局", url: source.baobian2022 },
      { title: "界面新闻：怡合春天股权与运营资金纠纷", url: source.jiemian2022 },
      { title: "手绘图：根据公开资料生成" },
    ],
    content: (
      <div className="paper-slide majun-slide">
        <header className="slide-head"><p className="eyebrow">京医通讲完了，马骏的故事还没有</p><h2>产品一路增长，现金流却越收越紧。</h2></header>
        <figure className="majun-visual"><SlideImage src={asset("majun-product-vs-cashflow-handdrawn.png")} alt="马骏运营京医通期间产品增长与现金流收紧的两条时间线" /></figure>
      </div>
    ),
  },
  {
    id: "survival", section: "给技术同学的提醒", label: "产品之外还要关注生存",
    sources: [{ title: "豹变：怡合春天合伙人对七年创业经历的反思", url: source.baobian2022 }],
    content: (
      <div className="survival-slide">
        <div className="survival-copy">
          <p className="eyebrow light">最后留给技术同学</p>
          <h2>创业很艰难，<br />需要关注产品，<br />也需关注生存。</h2>
          <p>产品成功不会自动补上付款条款。</p>
        </div>
        <div className="survival-checks">
          <p>接下一个大项目前，先问清：</p>
          <ol>
            <li><span>01</span><strong>到底谁采购，谁付款？</strong></li>
            <li><span>02</span><strong>按什么标准验收？</strong></li>
            <li><span>03</span><strong>需求增加，谁承担成本？</strong></li>
            <li><span>04</span><strong>合作终止以后，谁来接手？</strong></li>
          </ol>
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
