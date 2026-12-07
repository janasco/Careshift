import { Link } from "react-router";

import { APP_NAME } from "@/lib/constants";

export default function Terms() {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:py-16">
        <Link to="/" className="text-sm font-semibold text-primary">
          ← Back to {APP_NAME}
        </Link>

        <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
          Terms of Service
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Effective date: December 7, 2026
        </p>

        <div className="prose prose-slate mt-8 max-w-none space-y-7 text-sm leading-relaxed text-muted-foreground">
          <section>
            <h2 className="text-lg font-bold text-foreground">
              1. Acceptance of these terms
            </h2>
            <p className="mt-2">
              These Terms of Service govern your use of the {APP_NAME} website,
              Android apps, and related services operated by APEXS INC
              (“{APP_NAME}”, “we”, “us”, or “our”). By creating an account or using
              the service, you agree to these terms. If you do not agree, do not use
              the service.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground">
              2. The service
            </h2>
            <p className="mt-2">
              {APP_NAME} is a care coordination tool for families and care teams. It
              lets an organizer manage a care recipient, medications, appointments,
              tasks, care notes, and related information, and lets authorized care
              team members view and update the shared care plan.
            </p>
            <p className="mt-2">
              {APP_NAME} is not a medical device, does not provide medical advice,
              diagnosis, or treatment, and is not an emergency service. Always follow
              the instructions of qualified health professionals and call local
              emergency services in an emergency.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground">
              3. Accounts and eligibility
            </h2>
            <ul className="mt-2 list-disc space-y-2 pl-5">
              <li>You must be at least 18 years old to use the service.</li>
              <li>
                You must provide accurate account information and keep your login
                credentials secure.
              </li>
              <li>
                A workspace organizer controls who is invited to the care team and
                what access they have. Organizers must invite only people who are
                authorized to see the care recipient’s information.
              </li>
              <li>
                You are responsible for activity under your account. Tell us promptly
                if you believe your account has been compromised.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground">
              4. Care information and responsibilities
            </h2>
            <ul className="mt-2 list-disc space-y-2 pl-5">
              <li>
                The organizer is responsible for obtaining any consent or authority
                needed to enter and share the care recipient’s information.
              </li>
              <li>
                Care team members are responsible for the accuracy and timeliness of
                the information they enter, including medication confirmations, care
                notes, visit records, and reported issues.
              </li>
              <li>
                {APP_NAME} records what users enter. It does not independently verify
                medication instructions, appointments, or care decisions. Confirm
                prescriptions and care instructions with the appropriate
                professionals.
              </li>
              <li>
                The caregiver app records location only when a caregiver explicitly
                clocks in or out of a visit, subject to device permission. See the
                Privacy Policy for details.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground">
              5. Acceptable use
            </h2>
            <p className="mt-2">You agree not to:</p>
            <ul className="mt-2 list-disc space-y-2 pl-5">
              <li>Use the service for unlawful, harmful, or fraudulent purposes.</li>
              <li>
                Access another person’s account or care workspace without
                authorization.
              </li>
              <li>
                Interfere with the service, attempt to bypass security controls, or
                introduce malicious code.
              </li>
              <li>
                Use the service to harass, abuse, or discriminate against another
                person.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground">
              6. Privacy
            </h2>
            <p className="mt-2">
              Our{" "}
              <Link to="/privacy" className="font-semibold text-primary">
                Privacy Policy
              </Link>{" "}
              explains how we collect, use, and protect information. The service uses
              Cloudflare for hosting and database infrastructure, Google Play for
              Android distribution, and Firebase Cloud Messaging for push
              notifications. Those providers process information under their own
              terms and privacy policies.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground">
              7. Intellectual property
            </h2>
            <p className="mt-2">
              The {APP_NAME} name, logo, software, and service content are owned by
              APEXS INC or its licensors. You may not copy, modify, distribute, or
              reverse engineer the service except as permitted by law or with our
              written permission. You retain ownership of the care information you
              enter, subject to the rights needed for us to operate the service.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground">
              8. Availability and changes
            </h2>
            <p className="mt-2">
              We work to keep the service available, but we do not guarantee
              uninterrupted or error-free operation. We may change, suspend, or
              discontinue features, and we may perform maintenance. We are not
              responsible for delays or failures caused by networks, devices, or
              third-party providers.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground">
              9. Fees
            </h2>
            <p className="mt-2">
              The service is currently provided without in-app purchases or
              subscription fees. If paid features are introduced, we will show the
              applicable prices and terms before you are charged.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground">
              10. Disclaimers
            </h2>
            <p className="mt-2">
              To the maximum extent permitted by law, the service is provided “as is”
              and “as available” without warranties of any kind, whether express or
              implied, including warranties of merchantability, fitness for a
              particular purpose, and non-infringement. We do not warrant that care
              information will be complete, accurate, or suitable for a particular
              medical or care decision.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground">
              11. Limitation of liability
            </h2>
            <p className="mt-2">
              To the maximum extent permitted by law, APEXS INC and its officers,
              employees, and service providers will not be liable for indirect,
              incidental, special, consequential, or punitive damages, or for loss of
              data, profits, or care opportunities, arising from or related to your
              use of the service. Nothing in these terms limits liability that cannot
              be limited by law.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground">
              12. Indemnity
            </h2>
            <p className="mt-2">
              You agree to indemnify and hold harmless APEXS INC from claims, losses,
              and expenses arising from your misuse of the service, your violation of
              these terms, or your unauthorized entry or disclosure of another
              person’s information.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground">
              13. Termination
            </h2>
            <p className="mt-2">
              We may suspend or terminate access for violations of these terms, security
              risks, or legal requirements. A workspace organizer may remove care team
              members or reset workspace data. You may stop using the service at any
              time and request deletion through the{" "}
              <Link to="/data-deletion" className="font-semibold text-primary">
                data deletion page
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground">
              14. Governing law
            </h2>
            <p className="mt-2">
              These terms are governed by the laws of the Republic of the Philippines,
              without regard to conflict-of-laws rules. Any dispute will be handled by
              the competent courts located in the Philippines, unless applicable law
              requires otherwise.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground">
              15. Changes to these terms
            </h2>
            <p className="mt-2">
              We may update these terms as the service changes. We will post the new
              effective date on this page and provide additional notice where
              required. Continued use after an update means you accept the revised
              terms.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground">
              16. Contact
            </h2>
            <p className="mt-2">
              Questions about these terms can be sent to{" "}
              <a
                href="mailto:contact@apexsinc.com?subject=CareShift%20terms"
                className="font-semibold text-primary"
              >
                contact@apexsinc.com
              </a>
              .
            </p>
          </section>
        </div>

        <div className="mt-10 flex flex-wrap gap-4 border-t border-border/60 pt-6 text-sm">
          <Link to="/" className="font-semibold text-primary">
            Home
          </Link>
          <Link to="/privacy" className="font-semibold text-primary">
            Privacy
          </Link>
          <Link to="/data-deletion" className="font-semibold text-primary">
            Data deletion
          </Link>
        </div>
      </div>
    </div>
  );
}
