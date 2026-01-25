import React from 'react';
import { motion } from 'framer-motion';
import { 
  Scale, 
  ShieldCheck, 
  RefreshCcw, 
  FileText, 
  ChevronRight, 
  AlertTriangle, 
  Gavel,
  ShieldAlert
} from 'lucide-react';

const TermsPage: React.FC = () => {
  const lastUpdated = "January 2026";

  const sections = [
    { id: 'intro', title: 'Acceptance', icon: <FileText size={16} /> },
    { id: 'terms-1-5', title: '1-5: Ownership & Usage', icon: <ShieldCheck size={16} /> },
    { id: 'terms-6-10', title: '6-10: Disclaimers & Contact', icon: <AlertTriangle size={16} /> },
    { id: 'terms-11-15', title: '11-15: Service & Liability', icon: <Scale size={16} /> },
    { id: 'terms-16-20', title: '16-20: Returns & Indemnity', icon: <RefreshCcw size={16} /> },
    { id: 'terms-21-29', title: '21-29: Legal Provisions', icon: <Gavel size={16} /> },
    { id: 'refund-policy', title: 'Refund Policy', icon: <ShieldAlert size={16} /> },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="mb-16 border-b border-slate-100 dark:border-slate-900 pb-12">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.3em] mb-6"
          >
            <ShieldCheck size={12} /> Compliance & Legal
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 dark:text-white tracking-tighter mb-4">
            Terms of <span className="text-primary italic">Service.</span>
          </h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium uppercase text-[10px] tracking-[0.2em]">
            Last Updated: {lastUpdated} • GradLeap Official Documentation
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-3 h-fit sticky top-32 hidden lg:block">
            <nav className="space-y-1">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-500 hover:text-primary transition-all group"
                >
                  <div className="flex items-center gap-3 font-bold text-[11px] uppercase tracking-wider">
                    {section.icon}
                    {section.title}
                  </div>
                  <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </nav>
          </aside>

          {/* Main Content Area */}
          <main className="lg:col-span-9 space-y-16 text-slate-600 dark:text-slate-400 font-medium leading-[1.8] text-sm">
            
            {/* Acceptance Section */}
            <section id="intro" className="scroll-mt-32">
              <h2 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tight mb-6">Terms and Conditions</h2>
              <div className="space-y-4">
                <p>These Terms & Conditions (“Terms”) govern your use of our website www.gradleap.org (“Website”), our applications (“Application”), or any products or services connected with the Application, Website, or products (“Services”) and are between GradLeap (the “Company/We/Us/Our”) and its users (“User/You/Your”).</p>
                <p>Please read these Terms and our Privacy Policy carefully before registering or using the Application, Website, or Services.</p>
                <p className="font-bold text-slate-900 dark:text-white">By accessing or using the Application, Website, or Services in any way, you accept and agree to be legally bound by these Terms.</p>
                <p>If you do not agree with these Terms or our Privacy Policy, please do not use the Application, Website, or Services. Access to our Application, Services, and products requires registration/subscription.</p>
              </div>
            </section>

            {/* Terms 1-5 */}
            <section id="terms-1-5" className="scroll-mt-32 pt-10 border-t border-slate-100 dark:border-slate-900">
              <div className="space-y-10">
                <div>
                  <h4 className="text-slate-900 dark:text-white font-black uppercase tracking-widest mb-4">1. Proprietary Information</h4>
                  <p>The software, text, images, graphics, videos, scripts, audio, and all other information, content, materials, trademarks, service marks, trade names, and trade secrets contained in the Application, Website, Services, and products are the proprietary property of the Company (“Proprietary Information”). No permission to reproduce, reuse, modify, or distribute Proprietary Information is granted without prior written permission from the Company. No User may claim any ownership in the Company’s intellectual property rights. You retain control of your own submitted content, but the Company retains ownership of all information, content, and intellectual property on the platform. While using the Website or Services, you may encounter materials belonging to others; such content has been used with prior consent where required, and all rights remain with the Company or rightful owners. You acknowledge that all intellectual property, including trademarks, copyrights, logos, and service marks, belongs to the Company, and you may not use it without permission.</p>
                </div>

                <div>
                  <h4 className="text-slate-900 dark:text-white font-black uppercase tracking-widest mb-4">2. Usage Policy & Prohibitions</h4>
                  <p>Use of our products, Services, Website, and Application is strictly limited to personal, non-commercial purposes. The following rules apply:</p>
                  <ul className="list-none p-0 space-y-2 mt-4 ml-4">
                    <li><strong>i)</strong> You may not copy, modify, translate, display, distribute, perform, or create derivative works from any information or software obtained from the Application, Website, Services, or products, or remove any copyright, trademark, or proprietary notices.</li>
                    <li><strong>ii)</strong> You are prohibited from using the Application, Website, Services, or products for commercial purposes, including selling, advertising, promoting, soliciting contributions/donations, or using forums/chats for commercial gain.</li>
                  </ul>
                  <p className="mt-4 font-bold">The following acts are strictly prohibited:</p>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 list-disc ml-6 mt-4 opacity-80">
                    <li>Making available deceptive, unlawful, harmful, abusive, tortious, defamatory, libelous, vulgar, obscene, hateful, racially/ethnically objectionable, or otherwise inappropriate content;</li>
                    <li>Threatening, stalking, harassing, or inciting violence against others;</li>
                    <li>ransmitting information that encourages illegal acts, creates civil liability, or violates laws/regulations;</li>
                    <li>Interfering with others' use or enjoyment of the Application/Website/Services;</li>
                    <li>Infringing intellectual property rights, including unauthorized copying, transmission, or distribution of copyrighted material;</li>
                    <li>Sharing information you have no right to disclose under law, contract, or fiduciary duty;</li>
                    <li>Impersonating any person/entity or misrepresenting affiliations;</li>
                    <li>Transmitting viruses, trojans, worms, spyware, or other harmful code;</li>
                    <li>Overloading, crashing, or harming servers/networks;</li>
                    <li>Violating laws, network rules, or these Terms;</li>
                    <li>Unauthorized access to accounts, servers, or networks;</li>
                    <li>Participating in denial-of-service attacks or similar disruptions;</li>
                    <li>Accessing or monitoring via unauthorized means (e.g., scraping, bots);</li>
                    <li>Modifying any part of the Services;</li>
                    <li>Using the Services contrary to these Terms or prohibited by law/regulation in your jurisdiction.</li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-slate-900 dark:text-white font-black uppercase tracking-widest mb-4">3. Content License</h4>
                  <p>You grant the Company a worldwide, non-exclusive, royalty-free license (with right to sublicense) to use, copy, reproduce, process, adapt, modify, publish, transmit, display, and distribute any content you submit to or through the Services, and to associate it with you (unless prohibited by law). This allows others to use your content as permitted on the platform. You retain access to your content unless your account is deactivated.</p>
                </div>

                <div>
                  <h4 className="text-slate-900 dark:text-white font-black uppercase tracking-widest mb-4">4. Accuracy & Currency</h4>
                  <p>While we strive for accuracy, currency, and clarity in the Application/Website/Services and content, unintentional errors may occur. The Company disclaims responsibility for the accuracy of information provided. We welcome user feedback to improve. We reserve the right to modify or revise content at any time without notice. No guarantees are made regarding accuracy, timeliness, completeness, or suitability for any purpose.</p>
                </div>

                <div>
                  <h4 className="text-slate-900 dark:text-white font-black uppercase tracking-widest mb-4">5. Third-Party Resources</h4>
                  <p>The Website and Services serve as a resource for collated educational, career, skills, and professional development content from various sources. Content is provided “as is.” We are not responsible for accuracy, completeness, updates, or third-party sourced information. Links to third-party websites are for convenience only; we do not endorse them and are not responsible for their content. Linking to our site requires prior written permission.</p>
                </div>
              </div>
            </section>

            {/* Terms 6-10 */}
            <section id="terms-6-10" className="scroll-mt-32 pt-10 border-t border-slate-100 dark:border-slate-900">
              <div className="space-y-10">
                <div className="bg-amber-50 dark:bg-amber-900/10 p-6 rounded-2xl border-l-4 border-amber-400">
                  <h4 className="text-slate-900 dark:text-white font-black uppercase tracking-widest mb-4 flex items-center gap-2">
                    <AlertTriangle size={16} /> 6. Professional Disclaimer
                  </h4>
                  <p>Materials are aligned with skills development, career preparation, higher education requirements, test prep (e.g., IELTS, GMAT), research/publication guidance, and professional training. The Services complement—not replace—formal education, mentoring, or professional advice. <strong>No guarantees are made regarding job placement, admissions, visa success, exam results, publications, or career outcomes.</strong></p>
                </div>

                <div>
                  <h4 className="text-slate-900 dark:text-white font-black uppercase tracking-widest mb-4">7. Opinions</h4>
                  <p>Some content (e.g., career advice, strategies) may include opinions. The Company is not responsible for such opinions and provides no guarantees on quality, completeness, or outcomes.</p>
                </div>

                <div>
                  <h4 className="text-slate-900 dark:text-white font-black uppercase tracking-widest mb-4">8. Interactive Features</h4>
                  <p>The Services may include interactive features allowing user-submitted content. Such content may be edited before publication. The Company is not liable for user-generated content, even if reviewed/approved. We reserve the right to remove, edit, or delete content at our discretion. We do not verify that user content does not infringe third-party rights.</p>
                </div>

                <div>
                  <h4 className="text-slate-900 dark:text-white font-black uppercase tracking-widest mb-4">9. Marketing Communications</h4>
                  <p>The Company (and affiliates) may contact you via SMS, email, phone, or other means for service updates, product information, or promotional purposes. By registering, you consent to such communications and hold the Company harmless for any issues (e.g., DNC registry penalties).</p>
                </div>

                <div>
                  <h4 className="text-slate-900 dark:text-white font-black uppercase tracking-widest mb-4">10. Demonstrations</h4>
                  <p>Upon your consent, the Company may assist with product/service demonstrations. You confirm you have not been misled and have relied on your own judgment.</p>
                </div>
              </div>
            </section>

            {/* Terms 11-15 */}
            <section id="terms-11-15" className="scroll-mt-32 pt-10 border-t border-slate-100 dark:border-slate-900">
              <div className="space-y-10">
                <p><strong>11. Service Provision:</strong> We may contact you using your registered details to provide/support Services. You agree to receive communications. We may monitor usage to improve Services.</p>
                <p><strong>12. Staff Performance:</strong> While we train staff for quality, we offer no warranties regarding their performance and are not liable for misconduct. We welcome feedback and reserve the right to act accordingly.</p>
                <p><strong>13. Fair Use & Access:</strong> Certain Services may have additional terms or fair use policies. Access is subject to Company discretion; registration does not guarantee all features. We may modify, suspend, or discontinue Services without notice.</p>
                <p><strong>14. Compatibility:</strong> Services are compatible only with specified devices/hardware. We are not obligated to support incompatible or third-party devices.</p>
                <p><strong>15. Liability Disclaimer:</strong> The Company is not liable for any loss/damage (including data loss or performance issues) from use of our products/Services.</p>
              </div>
            </section>

            {/* Terms 16-20 */}
            <section id="terms-16-20" className="scroll-mt-32 pt-10 border-t border-slate-100 dark:border-slate-900">
              <div className="space-y-10">
                <div>
                  <h4 className="text-slate-900 dark:text-white font-black uppercase tracking-widest mb-4">16. Delivery Logistics</h4>
                  <p>Delivery addresses must be specified at purchase and cannot be changed afterward without prior notice. Errors may prevent delivery.</p>
                </div>
                <div>
                  <h4 className="text-slate-900 dark:text-white font-black uppercase tracking-widest mb-4">17. Returns & Physical Goods</h4>
                  <p>For damaged/defective items at delivery, we cover return shipping. For other reasons, you bear return costs. Returns require original condition, no wear/damage, and must be requested within 15 days of delivery. Refunds beyond 15 days are not accepted. Do not accept tampered/damaged packages.</p>
                </div>
                <div>
                  <h4 className="text-slate-900 dark:text-white font-black uppercase tracking-widest mb-4">18. Account Registration</h4>
                  <p>Registration requires accurate information (name, mobile, email, etc.). You are responsible for accuracy, security, and all account activity. Report unauthorized access immediately. We may suspend accounts for suspected breaches without liability. Access depends on external factors (e.g., internet); we are not liable for interruptions.</p>
                </div>
                <div>
                  <h4 className="text-slate-900 dark:text-white font-black uppercase tracking-widest mb-4">19. Age Eligibility</h4>
                  <p>Users must be 18+ or have parental/guardian consent (for minors). Minors' use presumes consent. We may terminate access if requirements are not met. Parents/guardians must authorize minors' data submission.</p>
                </div>
                <div>
                  <h4 className="text-slate-900 dark:text-white font-black uppercase tracking-widest mb-4">20. Indemnity</h4>
                  <p>You agree to indemnify and hold harmless the Company, its officers, employees, etc., from claims, losses, liabilities (including legal fees) arising from your use, violations of Terms, third-party rights infringement, or harm to others.</p>
                </div>
              </div>
            </section>

            {/* Terms 21-29 */}
            <section id="terms-21-29" className="scroll-mt-32 pt-10 border-t border-slate-100 dark:border-slate-900">
              <div className="space-y-10">
                <p><strong>21. Consequential Damages:</strong> The Company disclaims liability for special, incidental, indirect, consequential, or punitive damages related to use of the Services.</p>
                <p><strong>22. Injunctive Relief:</strong> Breaches may cause irreparable harm; we may seek injunctions and other remedies.</p>
                <p><strong>23. Suspension & Termination:</strong> Violations may result in immediate suspension/termination and disclosure of information if required by law.</p>
                <p><strong>24. Governing Law:</strong> These Terms are governed by the laws of Bangladesh. Disputes shall be resolved exclusively in the courts of Dhaka, which you submit to.</p>
                <p><strong>25. Modification Rights:</strong> We may modify, suspend, or discontinue any part of the Services without notice. Terms may be updated without notice. No compensation is owed for changes/terminations. Prices may change.</p>
                
                <div className="bg-slate-900 text-white p-8 rounded-3xl">
                  <h4 className="font-black uppercase tracking-[0.2em] mb-4 text-primary text-xs">26. Disclaimer (General)</h4>
                  <p className="text-[10px] leading-relaxed uppercase opacity-80">THE WEBSITE, APPLICATION, AND SERVICES ARE PROVIDED “AS IS” WITH ALL FAULTS AND WITHOUT WARRANTY OF ANY KIND. WE DISCLAIM ALL WARRANTIES (EXPRESS/IMPLIED) INCLUDING MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, ACCURACY, TIMELINESS, COMPLETENESS, OR NON-INFRINGEMENT. YOUR USE IS AT YOUR OWN RISK; WE ARE NOT LIABLE FOR ANY DAMAGES ARISING FROM USE.</p>
                </div>

                <div>
                  <h4 className="text-slate-900 dark:text-white font-black uppercase tracking-widest mb-4">27. General Provisions</h4>
                  <ul className="list-disc ml-6 space-y-2 opacity-80">
                    <li>Notices to you via email/Application; to us at support@gradleap.org.</li>
                    <li>These Terms, Privacy Policy, and other rules form the entire agreement.</li>
                    <li>Non-assignable by you; assignable by us.</li>
                    <li>Severability: Invalid provisions do not affect others.</li>
                    <li>No waiver by non-enforcement.</li>
                    <li>No agency/partnership/employment created.</li>
                    <li>You confirm sufficient time to review these Terms.</li>
                  </ul>
                </div>

                <p><strong>28. Feedback:</strong> Feedback is non-confidential; we may use it freely without obligation.</p>
                <p><strong>29. Customer Service:</strong> Contact us at <strong>support@gradleap.org</strong> for issues.</p>
              </div>
            </section>

            {/* REFUND POLICY SECTION */}
            <section id="refund-policy" className="scroll-mt-32 pt-20 border-t-2 border-primary/20">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-sm">
                  <RefreshCcw size={24} />
                </div>
                <h2 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter uppercase italic">Cancellation & Refund Policy</h2>
              </div>

              <div className="space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="p-8 rounded-[2.5rem] bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800">
                    <h5 className="font-black text-slate-900 dark:text-white uppercase text-xs tracking-widest mb-4 underline decoration-primary underline-offset-8">What is a refund?</h5>
                    <p className="text-xs leading-relaxed opacity-80">Refunds may apply if you cannot access due to technical issues, resources are not provided as promised, or mistaken purchase (e.g., wrong program).</p>
                  </div>
                  <div className="p-8 rounded-[2.5rem] bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800">
                    <h5 className="font-black text-slate-900 dark:text-white uppercase text-xs tracking-widest mb-4 underline decoration-primary underline-offset-8">How to request:</h5>
                    <p className="text-xs leading-relaxed opacity-80 font-bold">Request within 48 hours of payment via our support channels (e.g., call/email support). Provide registration/purchase details.</p>
                  </div>
                </div>

                <div>
                  <h4 className="text-slate-900 dark:text-white font-black uppercase tracking-widest mb-6">Applicable Cases</h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 list-none p-0">
                    <li className="flex items-start gap-3 p-4 bg-emerald-50/50 dark:bg-emerald-900/10 rounded-xl border border-emerald-100 dark:border-emerald-900/30">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                        <span className="text-xs font-bold">Wrong purchase (may transfer/voucher)</span>
                    </li>
                    <li className="flex items-start gap-3 p-4 bg-emerald-50/50 dark:bg-emerald-900/10 rounded-xl border border-emerald-100 dark:border-emerald-900/30">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                        <span className="text-xs font-bold">Failure to deliver promised resources</span>
                    </li>
                    <li className="flex items-start gap-3 p-4 bg-emerald-50/50 dark:bg-emerald-900/10 rounded-xl border border-emerald-100 dark:border-emerald-900/30">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                        <span className="text-xs font-bold">Mistaken live vs. recorded purchase</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-slate-900 dark:text-white font-black uppercase tracking-widest mb-6">Refunds NOT Applicable For</h4>
                  <ul className="space-y-2 ml-4">
                    <li className="flex items-center gap-3 text-xs"><X size={14} className="text-red-500" /> e-books or digital downloads</li>
                    <li className="flex items-center gap-3 text-xs"><X size={14} className="text-red-500" /> after program start (subscriptions/live sessions)</li>
                    <li className="flex items-center gap-3 text-xs"><X size={14} className="text-red-500" /> certificate already earned</li>
                    <li className="flex items-center gap-3 text-xs"><X size={14} className="text-red-500" /> 5% premium videos accessed</li>
                    <li className="flex items-center gap-3 text-xs"><X size={14} className="text-red-500" /> activity completion recorded</li>
                    <li className="flex items-center gap-3 text-xs"><X size={14} className="text-red-500" /> requests after 48-hour window</li>
                  </ul>
                </div>

                <div className="p-8 rounded-[3rem] bg-primary/5 border border-primary/20 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
                        <RefreshCcw size={80} />
                    </div>
                    <h4 className="text-slate-900 dark:text-white font-black uppercase tracking-widest mb-4">Refund Process</h4>
                    <p className="text-xs leading-relaxed max-w-2xl relative z-10">
                        Course access will be <strong>locked</strong> during the review period. If approved, you will be unenrolled and your progress/data will be removed. Refunds are processed within <strong>7-14 working days</strong> to the original payment method or issued as a voucher. Confirmation will be sent via email/SMS.
                    </p>
                    <p className="mt-6 text-[10px] font-black uppercase tracking-widest opacity-60 italic">
                        GradLeap reserves the right to modify Terms, policies, or handle cases individually.
                    </p>
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
};

// Helper Icon
const X = ({ className, size }: { className?: string, size?: number }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

export default TermsPage;