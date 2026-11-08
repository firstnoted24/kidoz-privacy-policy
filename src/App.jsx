const EMAIL = "bhautikrank.a06@gmail.com";
const UPDATED = "November 7, 2026";

const contents = [
  ["short", "Short version"],
  ["on-device", "Information stored on the device"],
  ["not-collected", "Information Kidoz does not collect"],
  ["speech", "Speech and sound"],
  ["ads", "Advertising"],
  ["use", "How information is used"],
  ["sharing", "Sharing"],
  ["children", "Children’s privacy"],
  ["parents", "Parent choices"],
  ["retention", "How long information is kept"],
  ["security", "Security"],
  ["stores", "Stores and regions"],
  ["site", "This page"],
  ["changes", "Changes"],
  ["contact", "Contact"],
];

const rail = [
  "/assets/images/categories/cat_abc.png",
  "/assets/images/categories/cat_123.png",
  "/assets/images/categories/cat_colors.png",
  "/assets/images/categories/cat_shapes.png",
  "/assets/images/categories/cat_animals.png",
  "/assets/images/categories/cat_fruits.png",
  "/assets/images/categories/cat_birds.png",
  "/assets/images/categories/cat_planet.png",
];

const sectionIcons = {
  short: "/assets/images/kidoz/badge-super-star.png",
  "on-device": "/assets/images/profiles/profile-3.png",
  "not-collected": "/assets/images/fruits/Apple.png",
  speech: "/assets/images/sound.png",
  ads: "/assets/images/categories/cat_123.png",
  use: "/assets/images/categories/cat_colors.png",
  sharing: "/assets/images/animals/Kitten.png",
  children: "/assets/images/school-girl.png",
  parents: "/assets/images/school-boy.png",
  retention: "/assets/images/categories/cat_months.png",
  security: "/assets/images/categories/cat_shapes.png",
  stores: "/assets/images/planet/Earth.png",
  site: "/assets/images/categories/cat_planet.png",
  changes: "/assets/images/kidoz/badge-keep-going.png",
  contact: "/assets/images/kid-dog-char.png",
};

const highlights = [
  {
    tone: "mint",
    image: "/assets/images/categories/cat_abc.png",
    text: "Kidoz does not create an account and does not run its own server for child data.",
  },
  {
    tone: "sky-card",
    image: "/assets/images/profiles/profile-1.png",
    text: "A child’s name, avatar, stars, and lesson progress stay on the device.",
  },
  {
    tone: "sun",
    image: "/assets/images/categories/cat_flag.png",
    text: "Kidoz does not ask for location, contacts, photos, camera, or microphone.",
  },
  {
    tone: "pink",
    image: "/assets/images/animals/Puppy.png",
    text: "There is no chat and no social sharing.",
  },
  {
    tone: "grape",
    image: "/assets/images/kidoz/badge-great-job.png",
    text: "The iOS and Android apps include Google AdMob. Ads, when shown, are child-directed, G-rated, and not personalized.",
  },
  {
    tone: "coral",
    image: "/assets/images/home-btn.png",
    text: "Uninstalling the app, or clearing its storage, deletes the profile on that device.",
  },
];

const stored = [
  {
    item: "Child’s first name",
    why: "Shown on the home screen. Typed on the welcome screen or edited later by a parent.",
    image: "/assets/images/school-boy.png",
  },
  {
    item: "Chosen avatar",
    why: "A built-in picture chosen in the app. It is not a photo from the camera or camera roll.",
    images: [
      "/assets/images/profiles/profile-2.png",
      "/assets/images/profiles/profile-5.png",
      "/assets/images/profiles/profile-7.png",
    ],
  },
  {
    item: "Stars, finished lessons, and recent activity",
    why: "Shows learning progress. Recent activity keeps the lesson name and the time it was finished, and only the latest entries are kept.",
    image: "/assets/images/kidoz/badge-well-done.png",
  },
  {
    item: "Sound on or off",
    why: "Remembers whether lesson words are spoken.",
    image: "/assets/images/sound.png",
  },
  {
    item: "Setup flags",
    why: "Remembers that the name was entered and that the short tutorial was seen.",
    image: "/assets/images/kidoz/badge-super-star.png",
  },
];

const notCollected = [
  "An account, email address, or password for the child",
  "Precise or approximate location, contacts, photos, or files",
  "Camera or microphone recordings",
  "Payment card numbers",
  "A social profile, messages, or a friends list",
  "A Kidoz analytics or crash-reporting profile",
];

const adRules = [
  "Ads are requested as child-directed.",
  "The maximum content rating is G (general audiences).",
  "Ad requests are non-personalized. Kidoz does not ask Google to build an interest profile of the child.",
  "Ad measurement is delayed until this configuration is applied.",
];

function MailLink() {
  return <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;
}

function SectionTitle({ id, children }) {
  return (
    <div className="section-title">
      {/* <img src={sectionIcons[id]} alt="" /> */}
      <h2>{children}</h2>
    </div>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#policy">
        Skip to policy
      </a>
      <header className="sky">
        <div className="hero">
          <img
            className="hero-side"
            src="/assets/images/school-boy.png"
            alt="Kidoz boy character waving"
          />
          <div className="hero-card">
            <img
              className="logo"
              src="/assets/app-icon/main-logo.png"
              alt="Kidoz — Play, Learn, Grow"
            />
            <h1>Privacy Policy</h1>
            <ul className="meta">
              <li>App: Kidoz</li>
              <li>Package: com.kidozlearning.app</li>
              <li>Last updated: {UPDATED}</li>
            </ul>
          </div>
          <img
            className="hero-side"
            src="/assets/images/school-girl.png"
            alt="Kidoz girl character waving"
          />
        </div>
      </header>

      <main className="page" id="policy">
        <div className="learn-rail" aria-hidden="true">
          {rail.map((src) => (
            <img key={src} src={src} alt="" />
          ))}
        </div>
        <article className="panel">
          <div className="lead">
            <img
              src="/assets/images/kid-dog-char.png"
              alt="A boy and his puppy, the Kidoz mascots"
            />
            <div>
              <p>
                Kidoz is a child-directed learning app for young children. It
                helps them practice letters, numbers, colors, shapes, animals,
                stories, and simple games. This policy explains what information
                the app handles and who else may receive it.
              </p>
              <p>
                Contact: <MailLink />
              </p>
            </div>
          </div>

          <nav className="contents" aria-label="On this page">
            <h2>On this page</h2>
            <ol>
              {contents.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`}>{label}</a>
                </li>
              ))}
            </ol>
          </nav>

          <section id="short">
            <SectionTitle id="short">Short version</SectionTitle>
            <ul className="cards">
              {highlights.map((item) => (
                <li key={item.text} className={item.tone}>
                  <img src={item.image} alt="" />
                  <p>{item.text}</p>
                </li>
              ))}
            </ul>
          </section>

          <section id="on-device">
            <SectionTitle id="on-device">Information stored on the device</SectionTitle>
            <p>
              Kidoz saves a small set of settings in the app’s private local
              storage so it can remember the child between sessions. This
              information is not uploaded to Kidoz.
            </p>
            <table>
              <thead>
                <tr>
                  <th>Information</th>
                  <th>Why it is stored</th>
                </tr>
              </thead>
              <tbody>
                {stored.map((row) => (
                  <tr key={row.item}>
                    <td>
                      <div className="info-row">
                        {row.images ? (
                          <span className="avatars">
                            {row.images.map((src) => (
                              <img key={src} src={src} alt="" />
                            ))}
                          </span>
                        ) : (
                          <img src={row.image} alt="" />
                        )}
                        {row.item}
                      </div>
                    </td>
                    <td>{row.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>
              Drawings and tracing stay on the screen for that visit. They are
              not saved as files and are not added to the profile.
            </p>
          </section>

          <section id="not-collected">
            <SectionTitle id="not-collected">Information Kidoz does not collect</SectionTitle>
            <p>Kidoz does not collect:</p>
            <ul className="plain-list">
              {notCollected.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              Lessons, pictures, and sounds are part of the app. Kidoz does not
              upload them. The welcome screen asks only for a first name, and
              that name stays on the device.
            </p>
          </section>

          <section id="speech">
            <SectionTitle id="speech">Speech and sound</SectionTitle>
            <p>
              When sound is on, Kidoz speaks lesson words through the device’s
              text-to-speech feature. Kidoz does not record the child’s voice
              and does not store those spoken words. The speech engine is part
              of the device or is provided by the device maker. Kidoz does not
              operate that engine and does not receive a recording from it.
            </p>
            <p>
              Lesson sounds play through the device speaker. Kidoz does not ask
              for microphone access to do this.
            </p>
          </section>

          <section id="ads">
            <SectionTitle id="ads">Advertising</SectionTitle>
            <p>
              The iOS and Android apps include the Google Mobile Ads SDK
              (AdMob) so Kidoz can show ads. The web version does not load this
              SDK. The mobile apps are set up as follows:
            </p>
            <ul className="plain-list">
              {adRules.map((rule) => (
                <li key={rule}>{rule}</li>
              ))}
            </ul>
            <p>
              Kidoz does not send the child’s name, avatar, or lesson progress
              to Google for advertising.
            </p>
            <p>
              When the SDK runs, Google may process technical information
              needed to deliver, limit, and protect ads. That can include an
              IP address, device type, operating system, app version, an
              advertising identifier, and whether an ad was shown. On iOS,
              Apple’s SKAdNetwork may receive a limited signal about an ad.
              That signal is not the child’s name or lesson progress.
            </p>
            <p>
              Google’s use of information from its ads SDK is described in{" "}
              <a href="https://policies.google.com/privacy">
                Google’s Privacy Policy
              </a>{" "}
              and in{" "}
              <a href="https://policies.google.com/technologies/partner-sites">
                how Google uses information from sites or apps that use its
                services
              </a>.
            </p>
            <p>Kidoz does not sell personal information.</p>
          </section>

          <section id="use">
            <SectionTitle id="use">How information is used</SectionTitle>
            <p className="note">
              On-device information is used only to run the app: greet the
              child, save progress, and remember the sound setting. It is not
              used to build an advertising profile of the child, and it is not
              used for Kidoz analytics.
            </p>
          </section>

          <section id="sharing">
            <SectionTitle id="sharing">Sharing</SectionTitle>
            <p>
              Kidoz does not sell, rent, or trade child information. The only
              third-party service built into the mobile apps for ongoing
              operation is Google AdMob, described above.
            </p>
            <p>
              If a parent emails <MailLink />, that message is used to answer
              the request. Please do not send a child’s full profile or other
              sensitive documents unless we ask for something specific.
            </p>
            <p>
              Kidoz may disclose information if the law requires it. Because
              child profiles are stored on the device and not on a Kidoz
              server, Kidoz generally does not have a copy to disclose.
            </p>
          </section>

          <section id="children">
            <SectionTitle id="children">Children’s privacy</SectionTitle>
            <p>
              Kidoz is directed to children, including children under 13. A
              parent or guardian should help the child set up the app.
            </p>
            <ul className="plain-list">
              <li>There is no child account to register.</li>
              <li>The name and progress remain on the device.</li>
              <li>
                Ads in the mobile apps are child-directed and not personalized.
              </li>
            </ul>
            <p>
              Parents in the United States can learn about the Children’s
              Online Privacy Protection Act at the{" "}
              <a href="https://www.ftc.gov/legal-library/browse/rules/childrens-online-privacy-protection-rule-coppa">
                FTC’s COPPA page
              </a>. Kidoz does not knowingly collect personal information from
              children onto its own servers.
            </p>
          </section>

          <section id="parents">
            <SectionTitle id="parents">Parent choices</SectionTitle>
            <p>A parent can:</p>
            <ul className="plain-list">
              <li>Change the child’s name and avatar in the app</li>
              <li>Turn lesson speech off</li>
              <li>
                Uninstall the app, or clear its storage, which removes the
                local profile
              </li>
              <li>
                Email <MailLink /> with a privacy question
              </li>
            </ul>
            <p>
              Because Kidoz does not keep a server copy of the profile,
              deleting it on the device is the way to delete it. If a law
              where you live gives you a right to access or delete a child’s
              information, email us and we will explain what Kidoz holds. In
              ordinary use, that is nothing beyond the message you send.
            </p>
          </section>

          <section id="retention">
            <SectionTitle id="retention">How long information is kept</SectionTitle>
            <p>
              Local information stays on the device until Kidoz is uninstalled
              or its app storage is cleared. Kidoz does not keep a separate
              backup. Emails sent to the contact address are kept long enough
              to answer them and handle any follow-up.
            </p>
          </section>

          <section id="security">
            <SectionTitle id="security">Security</SectionTitle>
            <p>
              The profile is stored in the app’s private local storage on the
              device. Kidoz does not encrypt that profile itself, and the name
              is not a password for an online account. Keep the device locked
              with the device’s own passcode, Face ID, or fingerprint.
            </p>
          </section>

          <section id="stores">
            <SectionTitle id="stores">Stores and regions</SectionTitle>
            <p>
              This policy covers Kidoz on the Apple App Store, Google Play, and
              the web version of the app. The same on-device storage practices
              apply on each. Ads run in the iOS and Android apps.
            </p>
            <p>
              Kidoz does not process payments and does not receive payment card
              numbers. Apple and Google process their own store accounts under
              their policies when you download the app.
            </p>
          </section>

          <section id="site">
            <SectionTitle id="site">This page</SectionTitle>
            <p>
              This privacy policy page does not use analytics, advertising, or
              cookies, and it does not ask you to create an account. Opening
              it does not add the visit to a child’s Kidoz profile.
            </p>
          </section>

          <section id="changes">
            <SectionTitle id="changes">Changes</SectionTitle>
            <p>
              If this policy changes, the “Last updated” date at the top will
              change. The new policy will be posted at the same address used in
              the store listing.
            </p>
          </section>

          <section id="contact">
            <SectionTitle id="contact">Contact</SectionTitle>
            <p>
              Kidoz
              <br />
              Email: <MailLink />
            </p>
          </section>
        </article>
      </main>

      <footer>
        <img src="/assets/images/animals/Puppy.png" alt="" />
        <p>Kidoz · com.kidozlearning.app · Last updated {UPDATED}</p>
        <img src="/assets/images/fruits/Strawberry.png" alt="" />
      </footer>
    </>
  );
}
