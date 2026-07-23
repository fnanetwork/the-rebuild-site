const AFFILIATE_URL = 'https://www.skool.com/affiliate-quick-start-setup'

const staff = [
  ['01 / AI Staff', 'The Sales Page Writer', 'Builds sales page copy around your offer, voice and audience.'],
  ['02 / AI Staff', 'The Facebook Engine', 'Finds strong content angles and turns them into original posts in your voice.'],
  ['03 / AI Staff', 'The Reel Scripter', 'Creates hooks and scripts that are ready to record.'],
  ['04 / AI Staff', 'The Video Editor', 'Helps turn raw ideas into polished videos, captions and graphics.'],
  ['05 / AI Staff', 'The DM Sales Co-pilot', 'Guides you through real sales conversations while they are happening.'],
  ['06 / AI Staff', 'The Launch Runner', 'Maps out your launch calendar and keeps the moving parts organized.'],
  ['07 / AI Staff', 'The Group Content Coach', 'Helps you know what to post inside your community each week.']
]

export default function Home() {
  return (
    <main>
      <section className="dark hero">
        <div className="wrap">
          <div className="pill">◆ GLEN MURRAY'S HONEST RECOMMENDATION</div>
          <h1>I have promoted a lot of programs.<br/><span>This one is different.</span></h1>
          <p className="heroLead">Zach Crawford rebuilt AI Systems Society from the ground up. It is not another course you watch and forget. It gives you an AI staff that helps build your business with you.</p>
          <div className="stats">
            <div className="stat"><b>AI</b><span>Your AI staff</span></div>
            <div className="stat"><b>20+</b><span>Modules at launch</span></div>
            <div className="stat"><b>+1</b><span>New drops monthly</span></div>
          </div>
          <a className="btn" href={AFFILIATE_URL}>See What Zach Built →</a>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="eyebrow">Why I am recommending it</div>
          <h2>I thought it might be another AI course.<br/><span>It is not.</span></h2>
          <p className="bodyText">I have bought courses. I have promoted courses. I have watched people get excited, log in, become overwhelmed and quietly disappear. That is why I looked at this one differently.</p>
          <div className="compare">
            <div className="cell muted">× Courses give you videos</div><div className="cell">✓ This gives you employees</div>
            <div className="cell muted">× Courses forget you exist</div><div className="cell">✓ This remembers your business</div>
            <div className="cell muted">× Courses teach</div><div className="cell">✓ This builds with you</div>
          </div>
        </div>
      </section>

      <section className="dark">
        <div className="wrap">
          <div className="eyebrow">The big idea</div>
          <h2>You are not buying more information.<br/><span>You are hiring leverage.</span></h2>
          <p className="lead">Information is everywhere now. What matters is having a system that applies it to your niche, your offer and your voice.</p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="eyebrow">What impressed me most</div>
          <h2>The AI does the heavy end.<br/><span>You stay in control.</span></h2>
          <div className="three">
            <article><small>// THE AI STAFF</small><h3>Does the heavy end</h3><strong>~90%</strong><p>Research, writing, building and analyzing.</p></article>
            <article><small>// YOUR ROLE</small><h3>Your 10%</h3><strong>10%</strong><p>Decide, approve and press publish.</p></article>
            <article><small>// THE COACH</small><h3>Never leaves the room</h3><strong>Every module</strong><p>Step-by-step help applied to your business.</p></article>
          </div>
        </div>
      </section>

      <section className="paper">
        <div className="wrap">
          <div className="eyebrow">Why ordinary courses fail</div>
          <h2>It was probably never your work ethic.<br/><span>The model was broken.</span></h2>
          <div className="listGrid">
            <div><b>01</b><span><strong>Video mountain</strong><em>Too much content and no personal sequence.</em></span></div>
            <div><b>02</b><span><strong>Generic advice</strong><em>The same answer for every niche.</em></span></div>
            <div><b>03</b><span><strong>No next move</strong><em>You finish a lesson and still do not know what to do.</em></span></div>
            <div><b>04</b><span><strong>Amnesia</strong><em>Every new AI chat starts from zero.</em></span></div>
          </div>
        </div>
      </section>

      <section className="dark">
        <div className="wrap">
          <div className="eyebrow">How Zach's system works</div>
          <h2>One brain. One file per module.<br/><span>A system that compounds.</span></h2>
          <div className="steps">
            <div><b>01</b><span><strong>The interview</strong><p>Your niche, offer, voice and story become one brain file.</p></span></div>
            <div><b>02</b><span><strong>One file per module</strong><p>Not a pile of random links. One guided file from start to finish.</p></span></div>
            <div><b>03</b><span><strong>Drop it into Claude</strong><p>It coaches you step by step using your own business context.</p></span></div>
            <div><b>04</b><span><strong>Your AI employees execute</strong><p>They research, write, build and analyze with you.</p></span></div>
            <div><b>05</b><span><strong>Everything writes back</strong><p>The system remembers and gets smarter as you keep building.</p></span></div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="eyebrow">What you can build</div>
          <h2>Three ways to create income.<br/><span>One AI-powered system.</span></h2>
          <div className="three lightCards">
            <article><small>MODEL 01</small><h3>Your own products</h3><p>Use AI to help turn your knowledge into an asset you own.</p></article>
            <article><small>MODEL 02</small><h3>Affiliate marketing</h3><p>Recommend strong offers, build the bridge and earn commissions.</p></article>
            <article><small>MODEL 03</small><h3>White label</h3><p>Start with something proven while skipping much of the creation process.</p></article>
          </div>
          <p className="centerNote">This is not about buying Zach's program just to resell Zach's program. It is about using AI to build your business, whichever model you choose.</p>
        </div>
      </section>

      <section className="paper">
        <div className="wrap">
          <div className="eyebrow">Meet the AI staff</div>
          <h2>These are not just prompts.<br/><span>They have jobs.</span></h2>
          <div className="staffGrid">
            {staff.map(([k,t,d]) => <article key={t}><small>{k}</small><h3>{t}</h3><p>{d}</p></article>)}
            <article className="darkCard"><small>+1 / MONTH</small><h3>The roster keeps growing</h3><p>New AI employees, apps and training are added over time.</p></article>
          </div>
        </div>
      </section>

      <section className="dark">
        <div className="wrap">
          <div className="eyebrow">Why I trust Zach</div>
          <h2>This is not theory.<br/><span>He uses these systems himself.</span></h2>
          <p className="lead">I have personally earned over six figures in commissions promoting Zach's products. I do not say that to promise your results. I say it because I have watched him build, test and improve real systems in the real world.</p>
          <div className="proof">
            <div><strong>$13M+</strong><span>Sold online by Zach</span></div>
            <div><strong>5M</strong><span>Views in 28 days using the systems inside</span></div>
            <div><strong>150+</strong><span>Lessons across 20+ launch modules</span></div>
            <div><strong>1/mo</strong><span>New drops planned</span></div>
          </div>
          <p className="disclaimer">Results are not guaranteed. Building an online business requires time, consistent effort and good decisions.</p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="eyebrow">Who I think this is for</div>
          <h2>For builders.<br/><span>Not button pushers.</span></h2>
          <div className="forGrid">
            <article><h3>✓ This may be for you</h3><p><b>Beginners</b><br/>You want structure and support while you learn.</p><p><b>Affiliate marketers and creators</b><br/>You want AI to help execute, not just brainstorm.</p><p><b>People short on time</b><br/>You are willing to do your part, but you need leverage.</p></article>
            <article className="not"><h3>× This is not for you</h3><p><b>You want instant money</b><br/>This is a build-your-business program.</p><p><b>You refuse to take action</b><br/>AI can carry the heavy end, but you still have to decide and publish.</p><p><b>You want guarantees</b><br/>No legitimate business can promise your outcome.</p></article>
          </div>
        </div>
      </section>

      <section className="paper">
        <div className="wrap centered">
          <div className="eyebrow centeredEye">The offer</div>
          <h2>One payment.<br/><span>Lifetime access.</span></h2>
          <p className="bodyText centerText">Zach designed it to grow like a membership without making you keep paying every month.</p>
          <div className="priceCard">
            <div className="price"><strong>$497</strong><span>ONE TIME · LOCKED FOR LIFE</span></div>
            <ul>
              <li>✓ One payment with lifetime access</li>
              <li>✓ New AI employees, apps and training added over time</li>
              <li>✓ Weekly live calls with Zach</li>
              <li>✓ Telegram community and direct support</li>
              <li>✓ Future additions included</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bonus">
        <div className="wrap">
          <div className="eyebrow">Join through me</div>
          <h2>You get Zach's system.<br/><span>Plus my help getting started.</span></h2>
          <div className="three lightCards">
            <article><small>GLEN BONUS 01</small><h3>Quickstart Setup Guide</h3><p>My simplified roadmap for getting your affiliate foundation online.</p></article>
            <article><small>GLEN BONUS 02</small><h3>Personal Setup Support</h3><p>A clear starting point so you know what to do first and what to ignore.</p></article>
            <article><small>GLEN BONUS 03</small><h3>Affiliate Perspective</h3><p>My practical guidance on turning the system into an affiliate business.</p></article>
          </div>
          <p className="centerNote">Edit these bonus cards in <code>app/page.js</code> so they match exactly what you are delivering.</p>
        </div>
      </section>

      <section className="dark final">
        <div className="wrap">
          <small>// MY HONEST TAKE</small>
          <h2>I believe this is where online education is heading.</h2>
          <p className="heroLead">Not more videos. Not more information. A system that remembers your business and helps you build it.</p>
          <a className="btn" href={AFFILIATE_URL}>Join AI Systems Society Through Glen →</a>
          <p className="fine">Replace the affiliate URL at the top of <code>app/page.js</code> before publishing.</p>
        </div>
      </section>
    </main>
  )
}
