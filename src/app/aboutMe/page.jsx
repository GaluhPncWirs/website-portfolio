import { Helmet } from "react-helmet-async";
import MainLayout from "../../layout/mainLayout/content";
import LayoutWhatCanIDo from "../../layout/whatCanIDo/content";

export default function AboutMe() {
  return (
    <>
      <Helmet>
        <title>About Me | Portfolio Galuh Panca Wirasa</title>
        <meta
          name="description"
          content="seorang web developer dengan keahlian dalam pengembangan front-end dan back-end. Jelajahi perjalanan karier, keterampilan teknis, serta portofolio proyek yang pernah saya kerjakan."
        />
        {/* open graph */}
        <meta
          property="og:title"
          content="Tentang Saya | Portfolio Galuh Panca Wirasa"
        />
        <meta
          property="og:description"
          content="Seorang pengembang web profesional yang berpengalaman dalam membangun website dan aplikasi menggunakan teknologi modern seperti React, Next.js, dan yang lainnya"
        />
        <meta property="og:image" content="" />
        <meta property="og:url" content="" />
        <meta property="og:type" content="profile" />
      </Helmet>
      <MainLayout propsTitle="About Me">
        <div className="flex flex-col items-center">
          <div className="pr-3 mt-10 ml-7 sm:pr-0 sm:ml-0">
            <section className="flex flex-col gap-3 text-justify text-slate-200">
              <p>
                I&apos;m a Web Developer who builds modern, responsive, and
                user-centered interfaces. I specialize in JavaScript and
                TypeScript, working with React.js, Next.js, and Tailwind CSS to
                create web applications that are fast, functional, and visually
                polished.
              </p>
              <p>
                My main focus is performance, accessibility, and intuitive
                design. I combine modern technologies with clean, efficient
                design principles to deliver digital solutions that meet both
                user needs and business goals.
              </p>
              <p>
                Beyond technical skills, I&apos;m comfortable working in
                cross-functional teams and communicate clearly to keep projects
                on track. I&apos;m always eager to learn new technologies and
                take on challenges that help me grow.
              </p>
              <p>
                I&apos;m open to collaboration opportunities and conversations
                about web development and technology. Feel free to reach out via
                the email below.
              </p>
            </section>
            <section className="mt-6">
              <h2 className="mb-3 text-2xl font-semibold text-slate-200">
                What Can I Do ?
              </h2>
              <div className="grid grid-cols-1 gap-5 p-5 overflow-y-auto max-h-96 scrollBarDesign">
                <LayoutWhatCanIDo
                  imgSrc="./images/icon-webDev.png"
                  imgAlt="Web Dev"
                >
                  <h3 className="mb-1 text-lg font-bold tracking-wide">
                    Web Development
                  </h3>
                  <p className="text-justify">
                    I build user-friendly and high-performance web applications
                    using React or Next.js, specializing in frontend
                    development, UI/UX implementation, and API integration.
                  </p>
                </LayoutWhatCanIDo>
                <LayoutWhatCanIDo
                  imgSrc="./images/webDesign.png"
                  imgAlt="Web Design"
                >
                  <h3 className="mb-1 text-lg font-bold tracking-wide">
                    Web Design
                  </h3>
                  <p className="text-justify">
                    I designed an attractive and functional website interface
                    with a focus on UI/UX, using Figma to create prototypes and
                    wireframes that fit user needs and brand identity.
                  </p>
                </LayoutWhatCanIDo>
                <LayoutWhatCanIDo
                  imgSrc="./images/aiChatting.png"
                  imgAlt="Promt AI"
                >
                  <h3 className="mb-1 text-lg font-bold tracking-wide">
                    Promt AI
                  </h3>
                  <p className="text-justify">
                    I&apos;m skilled in creating effective AI prompts to
                    optimize my workflow, boost productivity, and support
                    smarter development decisions.
                  </p>
                </LayoutWhatCanIDo>

                <LayoutWhatCanIDo
                  imgSrc="./images/cooking.png"
                  imgAlt="Cooking"
                >
                  <h3 className="mb-1 text-lg font-bold tracking-wide">
                    Cooking
                  </h3>
                  <p className="text-justify">
                    Cooking is one of my passions. This activity hones my time
                    management and creativity skills, while also fostering
                    discipline that impacts various aspects of my life.
                  </p>
                </LayoutWhatCanIDo>
              </div>
            </section>
            {/* <div className="mt-10 max-[640px]:mt-6">
            <Testimoni />
          </div> */}
            {/* <div className="mt-10">
            <Client />
          </div> */}
          </div>
        </div>
      </MainLayout>
    </>
  );
}
