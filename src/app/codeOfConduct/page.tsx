import NavbarHeader from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'

export default function Page() {
  return (
    <>
      <main className="min-h-screen bg-[#11112B]">
        <NavbarHeader />
        <h1 className="text-4xl md:text-6xl text-white font-medium flex-shrink-0 md:ml-10 md:mt-5">
          Code of Conduct
        </h1>
        <p className="text-gray-400 md:ml-10 mt-3 px-4 md:px-0 text-sm md:text-base">
          Business integrity, human rights and environmental commitments ·
          Atlanta, Georgia, USA
        </p>

        <div className="mx-auto px-4 py-8 md:p-10">
          <section className="mb-8">
            <h2 className="text-2xl font-medium mb-4 text-white">
              Purpose and scope
            </h2>
            <p className="text-gray-300 mb-4">
              This Code of Conduct sets out the standards Tikun Technologies LLC
              (&quot;Tikun&quot;, &quot;we&quot;) applies to its own operations
              and expects of anyone who works on our behalf, including
              employees, contractors, subcontractors and partners. It
              is built around 17 principles in three parts (integrity in how we
              work, respect for people, and care for the environment) and is
              aligned with the UN Guiding Principles on Business and Human
              Rights, the ILO Declaration on Fundamental Principles and Rights
              at Work, and the OECD Guidelines for Multinational Enterprises.
            </p>
            <p className="text-gray-300">
              Where local law and this Code differ, Tikun follows whichever sets
              the higher standard. We extend these expectations to our own
              suppliers and subcontractors and will take them into account when
              selecting and reviewing them.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-medium mb-6 text-[#92DEED]">
              PART ONE · INTEGRITY IN HOW WE WORK
            </h2>

            <h3 className="text-xl font-medium mb-3 text-white">
              1. Acting Lawfully and Honestly
            </h3>
            <p className="text-gray-300 mb-3">
              Tikun complies with all applicable laws and regulations and does
              not tolerate bribery or corruption of any kind.
            </p>
            <ul className="list-disc list-inside ml-6 text-gray-300 mb-6 space-y-2">
              <li>
                We never offer, pay, request or accept bribes, kickbacks or
                facilitation payments, directly or through third parties.
              </li>
              <li>
                Gifts and hospitality are modest, infrequent, never intended to
                influence a decision, and are recorded.
              </li>
              <li>
                We avoid conflicts of interest and disclose any actual or
                potential conflict promptly.
              </li>
              <li>
                We comply with anti-corruption laws including the U.S. Foreign
                Corrupt Practices Act and the UK Bribery Act where applicable,
                as well as sanctions, export control, competition and tax laws.
              </li>
              <li>
                Our books and records, including invoices, are accurate, complete
                and supported by documentation.
              </li>
            </ul>

            <h3 className="text-xl font-medium mb-3 text-white">
              2. Protecting Data and Assets
            </h3>
            <p className="text-gray-300 mb-3">
              Tikun protects confidential information, intellectual property and
              personal data entrusted to it.
            </p>
            <ul className="list-disc list-inside ml-6 text-gray-300 mb-6 space-y-2">
              <li>
                Customer and product information is used only for the agreed
                purpose and shared only with people who need it.
              </li>
              <li>
                Personal data (including user and product data) is collected
                lawfully, minimized, secured, and handled in line with
                applicable data-protection laws such as GDPR and U.S. state
                privacy laws.
              </li>
              <li>
                We use access controls, strong authentication, encryption where
                appropriate and secure disposal of data.
              </li>
              <li>
                Suspected data breaches are reported to affected parties without
                undue delay.
              </li>
              <li>
                We respect the intellectual property of customers and third
                parties and use only properly licensed software and materials.
              </li>
            </ul>

            <h3 className="text-xl font-medium mb-3 text-white">
              3. Quality in What We Deliver
            </h3>
            <p className="text-gray-300 mb-3">
              Tikun delivers products that meet agreed specifications, quality
              standards and applicable regulations.
            </p>
            <ul className="list-disc list-inside ml-6 text-gray-300 mb-6 space-y-2">
              <li>
                Product features, data and analyses are produced with integrity;
                results are never fabricated or misrepresented.
              </li>
              <li>
                We apply documented quality checks before products and releases
                are shipped.
              </li>
              <li>
                Subcontractors and data suppliers are selected with due care and
                are expected to meet the standards in this Code.
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-medium mb-6 text-[#92DEED]">
              PART TWO · RESPECT FOR PEOPLE
            </h2>

            <h3 className="text-xl font-medium mb-3 text-white">
              4. Clear and Fair Working Terms
            </h3>
            <p className="text-gray-300 mb-3">
              Everyone who works with Tikun does so on clear, written terms they
              have accepted and understand.
            </p>
            <ul className="list-disc list-inside ml-6 text-gray-300 mb-6 space-y-2">
              <li>
                Every employee and contractor receives written terms covering
                role, pay, hours and notice in a language they understand.
              </li>
              <li>
                We do not use arrangements designed to avoid legal obligations
                owed to workers.
              </li>
            </ul>

            <h3 className="text-xl font-medium mb-3 text-white">5. Equal Treatment</h3>
            <p className="text-gray-300 mb-3">
              We treat everyone fairly and with dignity.
            </p>
            <ul className="list-disc list-inside ml-6 text-gray-300 mb-6 space-y-2">
              <li>
                Decisions on hiring, pay, promotion, training and termination are
                based on ability and performance only.
              </li>
              <li>
                We do not discriminate on the basis of race, color, religion,
                sex, sexual orientation, gender identity, age, disability,
                national origin, marital status, pregnancy or any other legally
                protected characteristic.
              </li>
            </ul>

            <h3 className="text-xl font-medium mb-3 text-white">
              6. A Respectful Workplace
            </h3>
            <p className="text-gray-300 mb-3">
              Harassment and abuse have no place at Tikun.
            </p>
            <ul className="list-disc list-inside ml-6 text-gray-300 mb-6 space-y-2">
              <li>
                Physical, verbal, sexual or psychological harassment, bullying,
                intimidation and threats are prohibited.
              </li>
              <li>
                Disciplinary measures are fair, documented and never involve
                physical punishment or humiliation.
              </li>
            </ul>

            <h3 className="text-xl font-medium mb-3 text-white">7. Freely Chosen Work</h3>
            <p className="text-gray-300 mb-3">
              Everyone who works with Tikun chooses to do so. We never use
              forced, bonded, trafficked or prison labour.
            </p>
            <ul className="list-disc list-inside ml-6 text-gray-300 mb-6 space-y-2">
              <li>Workers are free to resign with reasonable notice.</li>
              <li>
                We never hold identity documents, require deposits or charge
                recruitment fees to workers.
              </li>
            </ul>

            <h3 className="text-xl font-medium mb-3 text-white">
              8. Minimum Age Standards
            </h3>
            <p className="text-gray-300 mb-3">
              Tikun does not use child labour.
            </p>
            <ul className="list-disc list-inside ml-6 text-gray-300 mb-6 space-y-2">
              <li>
                No person under 18 is employed or contracted by Tikun, and we
                comply with all applicable minimum-age laws.
              </li>
              <li>
                Where our products involve minors as users, we follow applicable
                law and industry codes, including parental consent where
                required.
              </li>
            </ul>

            <h3 className="text-xl font-medium mb-3 text-white">9. Fair Pay</h3>
            <p className="text-gray-300 mb-3">
              We pay people fairly, accurately and on time.
            </p>
            <ul className="list-disc list-inside ml-6 text-gray-300 mb-6 space-y-2">
              <li>
                Pay meets or exceeds legal minimum wages and is aligned with a
                living wage.
              </li>
              <li>
                Pay and deductions are transparent, and deductions are never used
                as a disciplinary measure.
              </li>
            </ul>

            <h3 className="text-xl font-medium mb-3 text-white">
              10. Sensible Working Hours
            </h3>
            <p className="text-gray-300 mb-3">
              We expect sustainable workloads and hours that comply with
              applicable law.
            </p>
            <ul className="list-disc list-inside ml-6 text-gray-300 mb-6 space-y-2">
              <li>
                Overtime is voluntary and compensated as required by law.
              </li>
              <li>Workers receive adequate rest periods and time off.</li>
            </ul>

            <h3 className="text-xl font-medium mb-3 text-white">11. Right to Organize</h3>
            <p className="text-gray-300 mb-3">
              Workers may join, or choose not to join, trade unions and to
              bargain collectively, without fear of retaliation.
            </p>
            <ul className="list-disc list-inside ml-6 text-gray-300 mb-6 space-y-2">
              <li>
                We respect workers&apos; rights to raise concerns collectively
                and engage in good faith with their representatives.
              </li>
            </ul>

            <h3 className="text-xl font-medium mb-3 text-white">
              12. Safe and Healthy Work
            </h3>
            <p className="text-gray-300 mb-3">
              Tikun provides a safe and healthy working environment, including
              for remote work.
            </p>
            <ul className="list-disc list-inside ml-6 text-gray-300 mb-6 space-y-2">
              <li>
                We identify and manage workplace risks, provide appropriate
                equipment and guidance, and comply with health and safety laws.
              </li>
              <li>Incidents and near misses are reported and addressed.</li>
            </ul>

            <h3 className="text-xl font-medium mb-3 text-white">13. Speaking Up</h3>
            <p className="text-gray-300 mb-3">
              Anyone affected by our work can raise a concern fairly and
              confidentially.
            </p>
            <ul className="list-disc list-inside ml-6 text-gray-300 mb-6 space-y-2">
              <li>
                Concerns can be raised directly with the CEO at{' '}
                <Link
                  href="mailto:jbrown@tikuntech.com"
                  className="text-[#92DEED] hover:underline"
                >
                  jbrown@tikuntech.com
                </Link>
                .
              </li>
              <li>
                Concerns are investigated promptly and fairly, and retaliation
                against anyone raising a concern in good faith is prohibited.
              </li>
            </ul>

            <h3 className="text-xl font-medium mb-3 text-white">
              14. Respect for Land and Property
            </h3>
            <p className="text-gray-300 mb-3">
              We respect the property and land rights of individuals, indigenous
              peoples and local communities.
            </p>
            <ul className="list-disc list-inside ml-6 text-gray-300 mb-6 space-y-2">
              <li>
                Where our work or suppliers affect land use, we expect free,
                prior and informed consent and fair compensation.
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-medium mb-6 text-[#92DEED]">
              PART THREE · CARE FOR THE ENVIRONMENT
            </h2>

            <h3 className="text-xl font-medium mb-3 text-white">15. Protecting Nature</h3>
            <p className="text-gray-300 mb-3">
              We aim to run our business in a way that protects natural
              ecosystems and biodiversity.
            </p>
            <ul className="list-disc list-inside ml-6 text-gray-300 mb-6 space-y-2">
              <li>
                We comply with all applicable environmental laws and permits.
              </li>
              <li>
                We prefer suppliers and materials that avoid deforestation and
                harm to natural ecosystems, and we use water responsibly.
              </li>
            </ul>

            <h3 className="text-xl font-medium mb-3 text-white">
              16. Reducing Our Climate Impact
            </h3>
            <p className="text-gray-300 mb-3">
              Tikun takes action to reduce greenhouse gas emissions across its
              operations.
            </p>
            <ul className="list-disc list-inside ml-6 text-gray-300 mb-6 space-y-2">
              <li>
                We favor remote collaboration and virtual meetings over travel
                where practical, and choose energy-efficient equipment and cloud
                services.
              </li>
              <li>
                We track our main sources of emissions and work to reduce them
                over time.
              </li>
            </ul>

            <h3 className="text-xl font-medium mb-3 text-white">17. Minimizing Waste</h3>
            <p className="text-gray-300 mb-3">
              We keep the waste we create to a minimum and aim to send nothing
              to landfill.
            </p>
            <ul className="list-disc list-inside ml-6 text-gray-300 mb-6 space-y-2">
              <li>
                We operate digitally by default, minimize printing and single-use
                materials, and reuse or recycle where possible.
              </li>
              <li>
                Electronic equipment is disposed of through certified e-waste
                recyclers, with data securely wiped.
              </li>
            </ul>
          </section>

          <section className="mb-6">
            <h2 className="text-2xl font-medium mb-4 text-white">
              Implementation and compliance
            </h2>
            <p className="text-gray-300">
              Tikun&apos;s CEO is responsible for this Code. It is communicated
              to all employees and contractors, reviewed at least annually, and
              updated as laws and requirements change. Tikun will cooperate with
              reasonable requests for information, self-assessments and audits
              to verify compliance, and will promptly report any breach of this
              Code together with a remediation plan. Breaches by employees or
              contractors may lead to disciplinary action, up to and including
              termination of the relationship.
            </p>
          </section>
        </div>

        <div className="p-5 md:p-0">
          <Footer />
        </div>
      </main>
    </>
  )
}
