"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type Source = {
  title: string;
  url?: string;
};

type Slide = {
  id: string;
  section: string;
  label: string;
  sources?: Source[];
  content: React.ReactNode;
};

const asset = (name: string) => `/assets/jingyitong/${name}`;

const officialLaunch =
  "https://wjw.beijing.gov.cn/xwzx_20031/wnxw/201912/t20191214_1173903.html";
const bankReport2019 =
  "https://file.finance.sina.com.cn/211.154.219.97%3A9494/MRGG/CNSESH_STOCK/2020/2020-4/2020-04-28/6156748.PDF";
const healthCommission2022 =
  "https://wjw.beijing.gov.cn/xwzx_20031/wnxw/202204/t20220419_2680571.html";
const medicalAccount2022 =
  "https://ybj.beijing.gov.cn/2020_zwfw/2020_cjwt/202208/t20220819_2796267.html";
const offline2023 =
  "https://www.bjmy.gov.cn/zwgk/ztbd/bmfw/bmxx/202304/t20230417_175336.html";
const platform114 =
  "https://www.beijing.gov.cn/fuwu/bmfw/sy/jrts/202304/t20230413_3031431.html";
const medicalFund2001 =
  "https://m.cpic.com.cn/c/2021-05-31/1813224.shtml";

function Arrow() {
  return <span className="flow-arrow" aria-hidden="true">→</span>;
}

function SlideImage({
  src,
  alt,
  className = "",
  position,
}: {
  src: string;
  alt: string;
  className?: string;
  position?: string;
}) {
  return (
    <img
      className={`slide-image ${className}`}
      src={src}
      alt={alt}
      draggable={false}
      style={position ? { objectPosition: position } : undefined}
    />
  );
}

const slides: Slide[] = [
  {
    id: "cover",
    section: "开场",
    label: "封面",
    sources: [{ title: "现场照片：用户提供素材" }],
    content: (
      <div className="cover-grid">
        <div className="cover-copy">
          <p className="eyebrow">团队内部周例分享</p>
          <p className="cover-prefix">你还记得曾经的</p>
          <h1>京医通</h1>
          <p className="cover-suffix">吗？</p>
          <div className="cover-rule" />
          <p className="cover-kicker">从医院里还在运行的机器说起</p>
        </div>
        <div className="cover-photo image-shell">
          <SlideImage
            src={asset("kiosks-current.jpg")}
            alt="医院自助服务区内排列的京医通终端"
            position="54% center"
          />
          <span className="photo-index">01</span>
        </div>
      </div>
    ),
  },
  {
    id: "still-here",
    section: "现场谜题",
    label: "机器为什么还在",
    sources: [{ title: "现场照片：用户提供素材" }],
    content: (
      <div className="full-photo-question">
        <SlideImage
          src={asset("kiosks-current.jpg")}
          alt="仍摆放在医院内的京医通自助终端"
          className="full-bleed"
        />
        <div className="photo-shade" />
        <div className="question-copy">
          <p className="eyebrow eyebrow-light">今天 · 北京某医院</p>
          <h2>京医通不是已经没了吗？</h2>
          <p>为什么这些机器还在？</p>
        </div>
      </div>
    ),
  },
  {
    id: "not-the-same-layer",
    section: "现场谜题",
    label: "下线的是哪一层",
    sources: [
      { title: "2023 年京医通线上预约挂号下线信息", url: offline2023 },
      { title: "设备照片：用户提供素材" },
    ],
    content: (
      <div className="slide-pad">
        <header className="slide-header">
          <p className="eyebrow">第一层答案</p>
          <h2>下线的是线上预约，不是整套京医通</h2>
        </header>
        <div className="evidence-split">
          <figure className="notice-card">
            <SlideImage
              src={asset("offline-notice-2023.png")}
              alt="2023年京医通线上预约挂号服务停止通知"
            />
            <figcaption>2023.04.24 · 线上预约挂号服务停止</figcaption>
          </figure>
          <div className="evidence-divider" aria-hidden="true">
            <span>但</span>
          </div>
          <figure className="kiosk-detail image-shell">
            <SlideImage
              src={asset("kiosk-card-selection.png")}
              alt="自助机仍提供社保卡与京医通卡选择"
              position="center 21%"
            />
            <figcaption>实体卡仍可继续在线下使用</figcaption>
          </figure>
        </div>
      </div>
    ),
  },
  {
    id: "layers",
    section: "认识系统",
    label: "京医通的四层结构",
    sources: [
      { title: "2012 年京医通启动资料", url: officialLaunch },
      { title: "原京医通平台架构图：用户提供素材" },
    ],
    content: (
      <div className="slide-pad layer-slide">
        <header className="slide-header compact-header">
          <p className="eyebrow">理解“为什么还在”</p>
          <h2>京医通从来都不只是一个 App</h2>
        </header>
        <div className="layer-stack" aria-label="京医通的四层结构">
          <div className="system-layer layer-online">
            <span className="layer-no">04</span>
            <strong>线上入口</strong>
            <span>公众号 · 预约挂号 · 报告查询</span>
          </div>
          <div className="system-layer layer-platform">
            <span className="layer-no">03</span>
            <strong>平台服务</strong>
            <span>账户 · 清算 · 客服 · 持续运营</span>
          </div>
          <div className="system-layer layer-hospital">
            <span className="layer-no">02</span>
            <strong>医院连接</strong>
            <span>HIS · 排班 · 收费 · 医保接口</span>
          </div>
          <div className="system-layer layer-physical">
            <span className="layer-no">01</span>
            <strong>物理设施</strong>
            <span>实体卡 · 自助机 · 读卡终端</span>
          </div>
        </div>
        <p className="layer-conclusion">
          App 可以一年内消失，装进医院的机器和接口可能再活十年。
        </p>
      </div>
    ),
  },
  {
    id: "problem-2012",
    section: "认识系统",
    label: "回到 2012",
    sources: [
      { title: "北京市医院管理局：启动京医通，优化医院服务流程", url: officialLaunch },
      { title: "历史排队照片：用户提供素材" },
    ],
    content: (
      <div className="history-grid">
        <figure className="history-photo image-shell">
          <SlideImage
            src={asset("hospital-queue.jpg")}
            alt="医院挂号收费窗口前排队的患者"
          />
          <figcaption>那时，看一次病往往意味着反复排队</figcaption>
        </figure>
        <div className="history-copy">
          <p className="eyebrow">回到 2012</p>
          <h2>它最先解决的，是反复排队</h2>
          <div className="journey-line" aria-label="传统就医流程">
            <span>建卡</span><Arrow /><span>挂号</span><Arrow /><span>缴费</span>
            <Arrow /><span>检查</span><Arrow /><span>再缴费</span>
          </div>
          <p className="body-large">
            面向非北京医保和外地患者，一张卡尝试解决跨院登记、就诊与支付。
          </p>
          <p className="fact-note">官方当时估算：约 40% 的门诊患者可能从中受益。</p>
        </div>
      </div>
    ),
  },
  {
    id: "success",
    section: "规模高点",
    label: "它曾成为主入口",
    sources: [
      { title: "北京银行 2019 年社会责任报告，第 25 页", url: bankReport2019 },
      { title: "西苑医院上线照片：用户提供素材" },
    ],
    content: (
      <div className="slide-pad success-slide">
        <header className="slide-header compact-header">
          <p className="eyebrow">2019 · 规模高点</p>
          <h2>它不是没人用，甚至一度成了主入口</h2>
        </header>
        <div className="metrics-layout">
          <div className="metrics">
            <div className="metric metric-primary">
              <strong>1,690<span>万</span></strong>
              <p>累计发卡</p>
            </div>
            <div className="metric">
              <strong>27<span>家</span></strong>
              <p>三甲医院</p>
            </div>
            <div className="metric">
              <strong>35<span>个</span></strong>
              <p>院部</p>
            </div>
          </div>
          <figure className="launch-photo image-shell">
            <SlideImage
              src={asset("launch-xiyuan-2013.jpg")}
              alt="西苑医院京医通项目上线仪式"
            />
            <figcaption>从一张卡，扩展为跨医院的统一入口</figcaption>
          </figure>
        </div>
        <p className="source-line">北京银行《2019 年社会责任报告》</p>
      </div>
    ),
  },
  {
    id: "who-pays",
    section: "第一次转折",
    label: "谁承担长期成本",
    content: (
      <div className="transition-slide">
        <div className="transition-orbit orbit-one" />
        <div className="transition-orbit orbit-two" />
        <p className="eyebrow eyebrow-light">用户规模解释不了它的退场</p>
        <h2>这么成功的系统，<br />为什么会没人继续买单？</h2>
        <p className="transition-answer">问题从“产品好不好用”，转向了“谁承担长期成本”。</p>
      </div>
    ),
  },
  {
    id: "actors",
    section: "谁在买单",
    label: "价值和成本的分布",
    sources: [
      { title: "2012 年京医通启动资料", url: officialLaunch },
      { title: "2022 年北京市卫健委回应", url: healthCommission2022 },
    ],
    content: (
      <div className="slide-pad actor-slide">
        <header className="slide-header compact-header">
          <p className="eyebrow">先看系统里的角色</p>
          <h2>它的价值和成本，被分散在不同主体手里</h2>
        </header>
        <div className="actor-map">
          <div className="actor-node actor-government">
            <span>公共部门 / 医院体系</span>
            <small>政策推动 · 医院入口 · 公共服务</small>
          </div>
          <div className="actor-node actor-bank">
            <span>北京银行</span>
            <small>出资建设 · 金融结算 · 医疗场景</small>
          </div>
          <div className="actor-center">
            <span className="actor-logo">京</span>
            <strong>京医通</strong>
          </div>
          <div className="actor-node actor-operator">
            <span>技术与运营方</span>
            <small>系统建设 · 医院接入 · 持续运维</small>
          </div>
          <div className="actor-node actor-patient">
            <span>患者</span>
            <small>使用服务 · 充值缴费 · 形成依赖</small>
          </div>
          <div className="actor-line line-one" />
          <div className="actor-line line-two" />
          <div className="actor-line line-three" />
          <div className="actor-line line-four" />
        </div>
        <p className="actor-footnote">
          技术角色也随阶段变化：2012 年早期 IT 服务商为首都信息；怡合春天后来负责线上系统运营。
        </p>
      </div>
    ),
  },
  {
    id: "bank-logic",
    section: "谁在买单",
    label: "北京银行的视角",
    sources: [
      { title: "2001 年医疗保险基金银行账户通知转载", url: medicalFund2001 },
      { title: "北京银行 2019 年社会责任报告", url: bankReport2019 },
      { title: "医保专用存折照片：用户提供素材" },
    ],
    content: (
      <div className="bank-grid">
        <div className="bank-copy">
          <p className="eyebrow">换到银行视角</p>
          <h2>北京银行买的，可能不只是软件</h2>
          <p className="body-large">
            基础设施投入可以换来医院结算、支付场景、对公关系，以及长期的客户触点。
          </p>
          <p className="inference-note">
            这是从公开合作结构得到的解释框架，不是北京银行公开披露的内部决策。
          </p>
        </div>
        <div className="bank-visual">
          <div className="value-ring ring-top">医院结算</div>
          <div className="value-ring ring-right">支付入口</div>
          <div className="value-ring ring-bottom">长期触点</div>
          <div className="value-ring ring-left">对公关系</div>
          <figure className="passbook image-shell">
            <SlideImage
              src={asset("medical-passbook.jpg")}
              alt="北京银行医保专用存折"
            />
          </figure>
        </div>
      </div>
    ),
  },
  {
    id: "timeline",
    section: "医疗金融主线",
    label: "一条更长的时间线",
    sources: [
      { title: "2001 年北京市基本医疗保险规定", url: "https://www.beijing.gov.cn/zhengce/zhengcefagui/qtwj/201912/t20191218_1266138.html" },
      { title: "2001 年医疗保险基金银行账户通知转载", url: medicalFund2001 },
      { title: "2012 年京医通启动资料", url: officialLaunch },
      { title: "北京银行 2019 年社会责任报告", url: bankReport2019 },
    ],
    content: (
      <div className="slide-pad timeline-slide">
        <header className="slide-header compact-header">
          <p className="eyebrow">一条更长的时间线</p>
          <h2>京医通不是一次突然的跨界赞助</h2>
        </header>
        <div className="timeline" aria-label="北京银行参与北京医疗金融服务时间线">
          <div className="timeline-track" />
          <article className="timeline-event event-2001">
            <time>2001</time>
            <strong>医保金融基础设施</strong>
            <p>北京市商业银行参与医保基金结算、存储与个人账户服务</p>
          </article>
          <article className="timeline-event event-2012">
            <time>2012</time>
            <strong>京医通实体卡启动</strong>
            <p>医院、银行与技术服务共同改造线下就医流程</p>
          </article>
          <article className="timeline-event event-2015">
            <time>2015</time>
            <strong>进入移动互联网</strong>
            <p>“互联网+京医通”把预约和支付带到微信端</p>
          </article>
          <article className="timeline-event event-2019">
            <time>2019</time>
            <strong>成为重要入口</strong>
            <p>覆盖 27 家三甲医院，累计发卡 1,690 万张</p>
          </article>
        </div>
        <p className="timeline-thesis">它更像北京医疗金融基础设施长期演化中的一环。</p>
      </div>
    ),
  },
  {
    id: "erosion",
    section: "闭环失效",
    label: "入口分流与成本留存",
    sources: [
      { title: "北京市医保局：2022 年个人账户热点问题", url: medicalAccount2022 },
      { title: "2023 年北京 114 预约挂号平台升级", url: platform114 },
    ],
    content: (
      <div className="slide-pad erosion-slide">
        <header className="slide-header compact-header">
          <p className="eyebrow">环境变了</p>
          <h2>入口价值下降，维护责任却没有变轻</h2>
        </header>
        <div className="worlds">
          <section className="old-world">
            <span className="world-label">早期路径</span>
            <div className="old-path">
              <span>患者</span><Arrow /><span>京医通</span><Arrow /><span>医院</span>
            </div>
            <p>入口集中，资金与服务链路相对清晰</p>
          </section>
          <section className="new-world">
            <span className="world-label">后来的路径</span>
            <div className="channel-cloud">
              <span>微信支付</span><span>支付宝</span><span>医保电子凭证</span>
              <span>114</span><span>京通</span><span>医院平台</span>
            </div>
            <p>入口被拆散，金融与战略价值被持续分流</p>
          </section>
        </div>
        <div className="cost-rail">
          <span>医院接口</span><span>安全</span><span>客服</span><span>政策适配</span><span>7×24 运维</span>
          <strong>这些成本没有消失</strong>
        </div>
      </div>
    ),
  },
  {
    id: "conflict-2022",
    section: "冲突公开化",
    label: "商业纠纷公开化",
    sources: [
      { title: "北京市卫健委：网传京医通将停运回应", url: healthCommission2022 },
      { title: "停运通知与新闻画面：用户提供素材" },
    ],
    content: (
      <div className="slide-pad conflict-slide">
        <header className="slide-header compact-header">
          <p className="eyebrow">2022 · 风险第一次暴露</p>
          <h2>商业纠纷，撞上了公共服务底线</h2>
        </header>
        <div className="conflict-layout">
          <div className="conflict-images">
            <figure className="notice-tall image-shell">
              <SlideImage
                src={asset("crisis-notice-2022.png")}
                alt="怡合春天2022年京医通停运通知"
              />
            </figure>
            <figure className="news-frame image-shell">
              <SlideImage
                src={asset("cctv-crisis-2022.jpg")}
                alt="央视报道京医通线上系统将保障正常运行"
              />
            </figure>
          </div>
          <div className="evidence-levels">
            <article className="evidence-level confirmed">
              <span>已确认</span>
              <p>线上运营方怡合春天与出资建设方北京银行存在纠纷。</p>
            </article>
            <article className="evidence-level claimed">
              <span>当事方主张</span>
              <p>“七年未获得资金支持、垫资数亿元”来自怡合春天一方。</p>
            </article>
            <article className="evidence-level unknown">
              <span>公开资料不足</span>
              <p>完整合同、具体金额与最终法律责任并未公开确认。</p>
            </article>
          </div>
        </div>
        <blockquote>先保证公众还能就医，再推动双方依法解决纠纷。</blockquote>
      </div>
    ),
  },
  {
    id: "migration-2023",
    section: "服务迁移",
    label: "新入口承接服务",
    sources: [
      { title: "2023 年京医通线上预约挂号下线信息", url: offline2023 },
      { title: "北京 114 预约挂号平台升级", url: platform114 },
      { title: "京通挂号指引截图：用户提供素材" },
    ],
    content: (
      <div className="slide-pad migration-slide">
        <header className="slide-header compact-header">
          <p className="eyebrow">2023 · 旧模式没有被继续修补</p>
          <h2>线上入口被迁移，院内资产继续留下</h2>
        </header>
        <div className="migration-flow">
          <figure className="migration-notice image-shell">
            <SlideImage
              src={asset("offline-notice-2023.png")}
              alt="京医通线上预约挂号停止通知"
            />
          </figure>
          <div className="migration-arrow" aria-hidden="true">
            <span>服务迁移</span>
            <b>→</b>
          </div>
          <div className="new-entry">
            <figure className="phone-shot image-shell">
              <SlideImage
                src={asset("mini-program-guide.png")}
                alt="京通小程序挂号指引"
              />
            </figure>
            <div className="entry-list">
              <span>北京 114</span>
              <span>京通</span>
              <span>医院公众号 / App / 小程序</span>
            </div>
          </div>
        </div>
        <div className="migration-footer">
          <span>线上统一预约退出</span>
          <span className="still">实体卡与部分院内设施仍继续使用</span>
        </div>
      </div>
    ),
  },
  {
    id: "ending",
    section: "回到技术团队",
    label: "基础设施问题",
    content: (
      <div className="ending-slide">
        <p className="eyebrow">最后留下的，不只是几台机器</p>
        <h2>越成功，越不像一个普通产品</h2>
        <div className="paradox-flow" aria-label="公共基础设施悖论">
          <span>用户变多</span><Arrow /><span>依赖变强</span><Arrow />
          <span>越来越不能停</span><Arrow /><span>维护成本上升</span>
        </div>
        <div className="ending-question">
          <strong>我们维护的哪些系统，已经悄悄变成了基础设施？</strong>
          <div className="question-list">
            <span>谁为长期维护买单？</span>
            <span>核心团队消失后怎么办？</span>
            <span>退出和迁移机制在哪里？</span>
          </div>
        </div>
      </div>
    ),
  },
];

export default function Home() {
  const [current, setCurrent] = useState(0);
  const [showSources, setShowSources] = useState(false);
  const [overview, setOverview] = useState(false);
  const touchStart = useRef<number | null>(null);

  const goTo = useCallback((index: number) => {
    setCurrent(Math.max(0, Math.min(slides.length - 1, index)));
    setShowSources(false);
  }, []);

  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const previous = useCallback(() => goTo(current - 1), [current, goTo]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight" || event.key === "PageDown" || event.key === " ") {
        event.preventDefault();
        next();
      } else if (event.key === "ArrowLeft" || event.key === "PageUp") {
        event.preventDefault();
        previous();
      } else if (event.key === "Home") {
        goTo(0);
      } else if (event.key === "End") {
        goTo(slides.length - 1);
      } else if (event.key.toLowerCase() === "o") {
        setOverview((value) => !value);
      } else if (event.key === "Escape") {
        setShowSources(false);
        setOverview(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goTo, next, previous]);

  const activeSlide = slides[current];
  const progress = useMemo(() => ((current + 1) / slides.length) * 100, [current]);

  const toggleFullscreen = async () => {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen?.();
    } else {
      await document.exitFullscreen?.();
    }
  };

  return (
    <main
      className="presentation-shell"
      onTouchStart={(event) => {
        touchStart.current = event.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(event) => {
        if (touchStart.current === null) return;
        const distance = (event.changedTouches[0]?.clientX ?? touchStart.current) - touchStart.current;
        if (Math.abs(distance) > 48) distance < 0 ? next() : previous();
        touchStart.current = null;
      }}
    >
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <section className="slide-canvas" aria-live="polite" aria-label={`第 ${current + 1} 页：${activeSlide.section}`}>
        <div key={activeSlide.id} className={`slide-content slide-${activeSlide.id}`}>
          {activeSlide.content}
        </div>

        <div className="slide-chrome">
          <span className="section-name">{activeSlide.section}</span>
          <span className="slide-number">{String(current + 1).padStart(2, "0")} / {slides.length}</span>
        </div>

        {showSources && activeSlide.sources && (
          <aside className="source-panel" aria-label="本页资料来源">
            <div className="source-panel-head">
              <strong>本页资料来源</strong>
              <button type="button" onClick={() => setShowSources(false)} aria-label="关闭资料来源">×</button>
            </div>
            <ol>
              {activeSlide.sources.map((source) => (
                <li key={source.title}>
                  {source.url ? (
                    <a href={source.url} target="_blank" rel="noreferrer">{source.title}</a>
                  ) : source.title}
                </li>
              ))}
            </ol>
          </aside>
        )}
      </section>

      <nav className="deck-controls" aria-label="演示控制">
        <button type="button" onClick={previous} disabled={current === 0} aria-label="上一页">←</button>
        <div className="progress-track" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>
        <button type="button" onClick={next} disabled={current === slides.length - 1} aria-label="下一页">→</button>
        <button type="button" className="text-control" onClick={() => setOverview(true)}>总览</button>
        {activeSlide.sources && (
          <button type="button" className="text-control" onClick={() => setShowSources((value) => !value)}>来源</button>
        )}
        <button type="button" className="text-control" onClick={toggleFullscreen}>全屏</button>
      </nav>

      {overview && (
        <div className="overview" role="dialog" aria-modal="true" aria-label="幻灯片总览">
          <div className="overview-head">
            <div><span>SLIDE MAP</span><strong>14 页叙事总览</strong></div>
            <button type="button" onClick={() => setOverview(false)} aria-label="关闭总览">×</button>
          </div>
          <div className="overview-grid">
            {slides.map((slide, index) => (
              <button
                type="button"
                key={slide.id}
                className={index === current ? "active" : ""}
                onClick={() => { goTo(index); setOverview(false); }}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{slide.section}</strong>
                <small>{slide.label}</small>
              </button>
            ))}
          </div>
          <p className="overview-tip">键盘 ← → 翻页 · O 打开总览 · Esc 关闭</p>
        </div>
      )}
    </main>
  );
}
