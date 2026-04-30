import React from 'react';
import { m } from 'framer-motion';
import { ShieldCheck, ChevronRight } from 'lucide-react';

const PrivacyPolicy = () => {
  const lastUpdated = "January 2026";

  const sections = [
    { id: "1", label: "Definitions" },
    { id: "2", label: "Overview" },
    { id: "3", label: "User Information" },
    { id: "4", label: "Automatic Data" },
    { id: "5", label: "Collection Methods" },
    { id: "6", label: "Cookies" },
    { id: "7", label: "External Links" },
    { id: "8", label: "Data Usage" },
    { id: "9", label: "Confidentiality" },
    { id: "10", label: "Disclosure" },
    { id: "11", label: "Access & Review" },
    { id: "12", label: "Other Collectors" },
    { id: "13", label: "Security" },
    { id: "14", label: "Disclaimer" },
    { id: "15", label: "Disputes" },
    { id: "16", label: "Support" },
    { id: "17", label: "Amendments" },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(`section-${id}`);
    element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* --- HEADER --- */}
        <div className="mb-16 border-b border-slate-100 dark:border-slate-900 pb-12">
          <m.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.3em] mb-6">
            <ShieldCheck size={12} /> Privacy Standard v2.0
          </m.div>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 dark:text-white tracking-tighter mb-4 leading-none">
            Privacy <span className="text-primary">Policy.</span>
          </h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium uppercase text-[10px] tracking-[0.2em]">
            Last Updated: {lastUpdated} • GradLeap Legal Department
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* --- STICKY SIDEBAR NAV --- */}
          <aside className="lg:col-span-3 h-[70vh] sticky top-32 hidden lg:block overflow-y-auto pr-4 scrollbar-hide">
            <nav className="space-y-1">
              {sections.map((s) => (
                <button
                  key={s.id}
                  onClick={() => scrollToSection(s.id)}
                  className="w-full text-left px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 hover:text-primary transition-all flex justify-between items-center group"
                >
                  {s.id}. {s.label}
                  <ChevronRight size={12} className="opacity-0 group-hover:opacity-100" />
                </button>
              ))}
            </nav>
          </aside>

          {/* --- FULL CONTENT STREAM --- */}
          <main className="lg:col-span-9 space-y-16 text-sm leading-[1.8] text-slate-600 dark:text-slate-400 font-medium">
            
            <section id="section-1" className="scroll-mt-32">
              <h2 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-4">1. Definitions</h2>
              <p className="mb-2">-“We”, “Our”, and “Us” — Refers to GradLeap, the creators of this Privacy Policy.</p>
              <p className="mb-2">-“You”, “Your”, “Yourself”, and “User” — Refers to individuals or entities who use the Website, App, or Services.</p>
              <p className="mb-2">-“Website” — Refers to the official website of GradLeap (www.gradleap.org).</p>
              <p className="mb-2">-“App” — Refers to the GradLeap mobile application.</p>
              <p className="mb-2">-“Personal Information” — Refers to any personally identifiable information that We may collect from You.</p>
              <p className="mb-2">-“Third Parties” — Refers to any website, company, or individual other than You and Us.</p>
            </section>

            <section id="section-2" className="scroll-mt-32">
              <h2 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-4">2. Overview</h2>
              <p className="mb-2">-We are committed to respecting your privacy and handling your personally identifiable information ("Personal Information") responsibly. Personal Information includes, but is not limited to, your name, address, email address, phone number, date of birth, educational/professional background, career interests, payment details, and other contact or profile information.</p>
              <p className="mb-2">-To access certain features, purchase programs/courses, or use Services (e.g., test prep, counseling, admissions support, research guidance), you may need to provide information such as phone number, email, educational history, career goals, payment details, etc.</p>
              <p className="mb-2">-This Privacy Policy also applies to non-registered users, including browsing behavior, pages viewed, device information, etc. If you link your GradLeap account to a social media or third-party account (with your permission), we may collect information directly from that account.</p>
            </section>

            <section id="section-3" className="scroll-mt-32">
              <h2 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-4">3. User-Provided Information</h2>
              <p className="font-black">We collect information you provide when you: </p>
              <div className="ml-1 pb-2">
                <p> - Register or create an account;</p>
                <p> - Purchase a program, course, bundle, or subscription; </p>
                <p> - Submit inquiries, participate in discussions, counseling sessions, tests/quizzes, or submit applications/doubts; </p>
                <p> - Contact us for support. </p>
              </div>
              <div>
                <p className="mb-2">This may include: (a) name, age, email, phone, address, educational/professional details, interests; (b) transaction-related data; (c) support communications; (d) content you upload or input (e.g., profiles, responses, projects).</p>
                <p>We use this information to provide Services, send notifications, process payments, offer personalized recommendations, and for marketing (where consented). We may request additional Personal Information as needed.</p>
              </div>
            </section>

            <section id="section-4" className="scroll-mt-32">
              <h2 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-4">4. Automatically Collected Information</h2>
              <p className="mb-2">We automatically collect certain data, including: device type, unique device ID, IP address, browser type, operating system, usage patterns, location data (inferred from IP), and App interaction details.</p>
              <div className="p-4 bg-primary/5 border border-primary/10 rounded-2xl mb-2">
                <p className="text-[11px] font-bold text-primary uppercase tracking-widest mb-1">Meta Advanced Matching & CAPI</p>
                <p className="text-[12px] leading-relaxed">
                  We use <strong>Meta Conversions API (CAPI)</strong> and <strong>Advanced Matching</strong> to better understand our audience. This involves sending cryptographically hashed identifiers (such as email addresses and phone numbers) to Meta. This data is "hashed" locally on your device or our secure server before transmission, ensuring your actual PII is never shared in plain text. This process helps us measure ad performance and deliver more relevant learning content to you.
                </p>
              </div>
              <p>For payments, we use third-party payment gateways/processors who handle card/banking details; they do not retain or share your Personal Information with us beyond what's necessary for processing.</p>
            </section>

            <section id="section-5" className="scroll-mt-32">
              <h2 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-4">5. How Information is Collected</h2>
              <p>We collect Personal Information for specified, legitimate purposes (e.g., service delivery, improvement, compliance). We collect data lawfully and fairly, only as necessary, and keep it accurate, complete, and up-to-date where required. We retain it only as long as needed for the purposes outlined or as required by law.</p>
            </section>

            <section id="section-6" className="scroll-mt-32 p-8 bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800">
              <h2 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-4">6. Cookies & Tracking Technologies</h2>
              <p className="mb-4 text-slate-500 font-bold uppercase text-[10px] tracking-widest">Pixel, CAPI, and Analytics</p>
              <p className="mb-2">We use cookies and similar technologies (including Meta Pixel) on the Website and App to enhance functionality, provide personalized experiences, analyze usage, and deliver targeted content/ads. Cookies help remember preferences, track sessions, and improve security.</p>
              <p className="mb-4">Third-party providers (e.g., Meta, Google Analytics) may also place cookies for analytics or advertising. You can manage cookies via our <strong>Cookie Consent Banner</strong> or your browser settings.</p>
              <div className="ml-1 space-y-2">
                <p>- Google Analytics opt-out: <a href="https://tools.google.com/dlpage/gaoptout" target="_blank"
                rel="noopener noreferrer" className="text-primary underline">tools.google.com/dlpage/gaoptout</a>.</p>
                <p>- Meta Ad Preferences: <a href="https://www.facebook.com/adpreferences/ad_settings" target="_blank"
                rel="noopener noreferrer" className="text-primary underline">facebook.com/adpreferences</a>.</p>
                <p>- General opt-out resources: <a href="https://aboutads.info" target="_blank"
                rel="noopener noreferrer" className="text-primary underline">aboutads.info</a>.</p>
              </div>
            </section>

            <section id="section-7" className="scroll-mt-32">
              <h2 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-4">7. External Links</h2>
              <p>The Website/Services may contain links to third-party sites/resources. We do not control or endorse these, and are not responsible for their content, privacy practices, or any loss/damage from using them. Review their privacy policies before sharing information. Third-party advertisers on our platform follow their own policies.</p>
            </section>

            <section id="section-8" className="scroll-mt-32">
              <h2 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-4">8. Our Use of Your Information</h2>
              <p className="font-black">We use your information to:</p>
              <div className="ml-1 pb-2">
                <p>- Provide and improve Services;</p>
                <p>- Process transactions and send confirmations;</p>
                <p>- Communicate updates, promotions (with consent), and support;</p>
                <p>- Analyze usage and prevent fraud/security issues (e.g., via IP address);</p>
                <p>- Comply with legal obligations or protect rights.</p>
              </div>
              <p>In case of merger/acquisition, your information may be transferred (with notice where feasible). We may disclose data to comply with laws, court orders, prevent harm/fraud, or enforce our policies/terms.</p>
            </section>

            <section id="section-9" className="scroll-mt-32 border-l-4 border-primary pl-6">
              <h2 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-4">9. Confidentiality</h2>
              <p>We treat your information as confidential and do not sell, rent, or share it with third parties for their marketing without consent. We only disclose as required by law or as outlined herein. Emails/SMS we send relate to our Services/products.</p>
            </section>

            <section id="section-10" className="scroll-mt-32">
              <h2 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-4">10. Disclosure of Your Information</h2>
              <p className="font-black">We may share your Personal Information with:</p>
              <div className="ml-1 pb-2">
                <p>- Service providers (e.g., payment processors, cloud hosts) under strict agreements; </p>
                <p>- Affiliates/subsidiaries for service delivery;</p>
                <p>- In mergers/acquisitions (with notice);</p>
                <p>- Law enforcement/government for legal compliance, fraud prevention, IP enforcement, etc.</p>
              </div>
              <p>While we use industry-standard protections, we cannot guarantee absolute privacy due to potential external risks (e.g., unlawful interception). We do not sell your data.</p>
            </section>

            <section id="section-11" className="scroll-mt-32">
              <h2 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-4">11. Accessing and Reviewing Information</h2>
              <p>You can access, view, and update your account information via your profile. We retain certain data for legal/dispute purposes (e.g., backups). Complete deletion may not always be possible due to technical/legal reasons, but we will honor valid requests to the extent feasible.</p>
            </section>

            <section id="section-12" className="scroll-mt-32">
              <h2 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-4">12. Other Information Collectors</h2>
              <p>This Policy applies only to our collection/use. Third-party sites/services (including advertisers) have their own policies. We are not responsible for their practices.</p>
            </section>

            <section id="section-13" className="scroll-mt-32 p-8 bg-slate-900 text-white rounded-3xl">
              <h2 className="text-xl text-primary font-black uppercase tracking-tighter mb-4">13. Security</h2>
              <p className="opacity-80">We implement industry-standard security measures to protect your data from unauthorized access, loss, or breach (in transit and at rest). However, no online system is 100% secure. You should not share sensitive payment/banking details via public channels; use secure methods. You bear risks for any security incidents beyond our reasonable controls.</p>
            </section>

            <section id="section-14" className="scroll-mt-32">
              <h2 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-4">14. Disclaimer</h2>
              <p className="italic">While we strive to protect your privacy, we cannot guarantee absolute security or privacy of communications/Personal Information. Use of the Services is at your own risk.</p>
            </section>

            <section id="section-15" className="scroll-mt-32">
              <h2 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-4">15. Disputes and Jurisdiction</h2>
              <p className="font-black">Any disputes arising from this Privacy Policy shall follow a two-step alternative dispute resolution:</p>
              <div className="space-y-4">
                <p><strong>Stage 1: Mediation</strong> — Neutral mediator resolution attempt.</p>
                <p><strong>Stage 2: Arbitration</strong> — Binding arbitration in Dhaka, Bangladesh, in English. Final disputes settled in Dhaka courts.</p>
              </div>
            </section>

            <section id="section-16" className="scroll-mt-32 bg-primary/5 p-8 rounded-3xl text-center">
                <h2 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-2">16. Support & Complaints</h2>
                <p className="mb-4">Contact our team for suggestions or privacy concerns.</p>
                <a href="mailto:support@gradleap.org" className="text-primary font-black text-lg hover:underline underline-offset-4">support@gradleap.org</a>
            </section>

            <section id="section-17" className="scroll-mt-32 pb-20">
              <h2 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-4">17. Amendments and Changes</h2>
              <p>We may update this Privacy Policy from time to time without prior notice. Your continued use of the Website, App, or Services constitutes acceptance of any changes. We recommend reviewing this Policy periodically. If you disagree with updates, discontinue use immediately.</p>
            </section>

          </main>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;